import { PINYIN_AUDIO_MAP } from '../data/pinyinAudioMap';

export type VoiceId = 'xiaoxiao' | 'yunxi' | 'xiaoyi';

export interface VoiceOption {
  id: VoiceId;
  label: string;
  shortLabel: string;
  desc: string;
}

export const VOICE_OPTIONS: VoiceOption[] = [
  { id: 'xiaoxiao', label: 'Xiaoxiao (Nữ Bắc Kinh chuẩn)', shortLabel: '👩 Nữ Bắc Kinh', desc: 'Giọng Neural tự nhiên, ấm áp' },
  { id: 'yunxi', label: 'Yunxi (Nam Bắc Kinh trầm)', shortLabel: '👨 Nam Bắc Kinh', desc: 'Giọng nam chuẩn phát thanh viên' },
  { id: 'xiaoyi', label: 'Xiaoyi (Nữ dịu dàng rõ âm)', shortLabel: '👧 Nữ rõ âm', desc: 'Phát âm tròn vành rõ chữ cho người mới' },
];

const VOICE_PREF_KEY = 'hanzi-studio-voice-v1';

export function getVoicePreference(): VoiceId {
  try {
    const v = localStorage.getItem(VOICE_PREF_KEY);
    if (v === 'xiaoxiao' || v === 'yunxi' || v === 'xiaoyi') return v;
  } catch {
    // ignore
  }
  return 'xiaoxiao';
}

export function setVoicePreference(v: VoiceId) {
  try {
    localStorage.setItem(VOICE_PREF_KEY, v);
  } catch {
    // ignore
  }
}

let audioCtx: AudioContext | null = null;

function getAudioCtx(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (Ctx) audioCtx = new Ctx();
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

export function playSfx(type: 'correct' | 'wrong' | 'complete' | 'flip' | 'click', enabled = true) {
  if (!enabled) return;
  const ctx = getAudioCtx();
  if (!ctx) return;
  const now = ctx.currentTime;

  const tone = (freq: number, start: number, duration: number, gainVal: number, wave: OscillatorType = 'sine') => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = wave;
    osc.frequency.setValueAtTime(freq, start);
    gain.gain.setValueAtTime(0.001, start);
    gain.gain.exponentialRampToValueAtTime(gainVal, start + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.001, start + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(start);
    osc.stop(start + duration + 0.02);
  };

  if (type === 'correct') {
    tone(523.25, now, 0.14, 0.12, 'triangle');
    tone(783.99, now + 0.07, 0.22, 0.14, 'triangle');
  } else if (type === 'complete') {
    [523.25, 587.33, 659.25, 783.99, 1046.5].forEach((f, i) => {
      tone(f, now + i * 0.065, 0.26, 0.11, 'triangle');
    });
  } else if (type === 'wrong') {
    tone(220, now, 0.16, 0.11, 'sawtooth');
    tone(185, now + 0.08, 0.2, 0.1, 'sawtooth');
  } else if (type === 'flip') {
    tone(420, now, 0.07, 0.05, 'sine');
  } else if (type === 'click') {
    tone(660, now, 0.045, 0.04, 'sine');
  }
}

// ==================== NEURAL MANDARIN AUDIO ENGINE ====================
let currentAudio: HTMLAudioElement | null = null;
let activePlayToken = 0;

function fallbackWebSpeech(text: string, rate = 0.88, pitch = 1.0, onEnd?: () => void) {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    onEnd?.();
    return;
  }
  try {
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = 'zh-CN';
    utter.rate = rate;
    utter.pitch = pitch;
    const voices = window.speechSynthesis.getVoices();
    const zh =
      voices.find((v) => v.lang.toLowerCase() === 'zh-cn') ||
      voices.find((v) => v.lang.toLowerCase().startsWith('zh'));
    if (zh) utter.voice = zh;
    if (onEnd) {
      utter.onend = onEnd;
      utter.onerror = onEnd;
    }
    window.speechSynthesis.speak(utter);
  } catch {
    onEnd?.();
  }
}

export function stopSpeaking() {
  activePlayToken++;
  if (currentAudio) {
    try {
      currentAudio.pause();
      currentAudio.currentTime = 0;
    } catch {
      // ignore
    }
    currentAudio = null;
  }
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    try {
      window.speechSynthesis.cancel();
    } catch {
      // ignore
    }
  }
}

function buildAudioSrc(text: string, rate: number, voice: VoiceId): string {
  const clean = text.trim();
  // Use pre-generated instant offline MP3 for Pinyin sounds when using default female voice at normal speed
  if (voice === 'xiaoxiao' && rate >= 0.7 && rate <= 0.96 && PINYIN_AUDIO_MAP[clean]) {
    return PINYIN_AUDIO_MAP[clean];
  }
  const params = new URLSearchParams({
    text: clean,
    voice,
    rate: rate.toFixed(2),
  });
  return `/api/tts?${params.toString()}`;
}

export function speakChinese(text: string, rate = 0.88, pitchOrVoice?: number | VoiceId): boolean {
  if (typeof window === 'undefined' || !text.trim()) return false;
  stopSpeaking();
  const token = ++activePlayToken;

  let voice: VoiceId = getVoicePreference();
  let fallbackPitch = 1.0;
  if (typeof pitchOrVoice === 'string') {
    voice = pitchOrVoice;
  } else if (typeof pitchOrVoice === 'number') {
    fallbackPitch = pitchOrVoice;
    // Slight pitch hints from legacy callers: lower pitch -> male voice Yunxi
    if (pitchOrVoice < 0.96) voice = 'yunxi';
  }

  const src = buildAudioSrc(text, rate, voice);
  const audio = new Audio(src);
  currentAudio = audio;

  audio.onerror = () => {
    if (token !== activePlayToken) return;
    currentAudio = null;
    fallbackWebSpeech(text, rate, fallbackPitch);
  };

  audio.play().catch(() => {
    if (token !== activePlayToken) return;
    currentAudio = null;
    fallbackWebSpeech(text, rate, fallbackPitch);
  });

  return true;
}

export function speakChineseSequence(
  items: { text: string; pitch?: number; voice?: VoiceId }[],
  rate = 0.85,
  onIndexChange?: (idx: number) => void,
  onDone?: () => void
): () => void {
  stopSpeaking();
  const myToken = ++activePlayToken;

  const playAt = (i: number) => {
    if (myToken !== activePlayToken) return;
    if (i >= items.length) {
      onIndexChange?.(-1);
      onDone?.();
      return;
    }
    onIndexChange?.(i);
    const item = items[i];
    const voice: VoiceId =
      item.voice || (item.pitch !== undefined && item.pitch < 0.96 ? 'yunxi' : getVoicePreference());

    const src = buildAudioSrc(item.text, rate, voice);
    const audio = new Audio(src);
    currentAudio = audio;

    const advance = () => {
      if (myToken !== activePlayToken) return;
      setTimeout(() => playAt(i + 1), 280);
    };

    audio.onended = advance;
    audio.onerror = () => {
      if (myToken !== activePlayToken) return;
      fallbackWebSpeech(item.text, rate, item.pitch ?? 1.0, advance);
    };
    audio.play().catch(() => {
      if (myToken !== activePlayToken) return;
      fallbackWebSpeech(item.text, rate, item.pitch ?? 1.0, advance);
    });
  };

  playAt(0);
  return () => {
    if (myToken === activePlayToken) {
      stopSpeaking();
      onIndexChange?.(-1);
    }
  };
}
