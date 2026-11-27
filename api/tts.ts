import { MsEdgeTTS, OUTPUT_FORMAT } from 'msedge-tts';

const VOICE_MAP: Record<string, string> = {
  xiaoxiao: 'zh-CN-XiaoxiaoNeural',
  yunxi: 'zh-CN-YunxiNeural',
  xiaoyi: 'zh-CN-XiaoyiNeural',
};

export async function GET(request: Request): Promise<Response> {
  try {
    const url = new URL(request.url);
    const text = (url.searchParams.get('text') || '').trim().slice(0, 300);
    const voiceKey = url.searchParams.get('voice') || 'xiaoxiao';
    const rateRaw = Number(url.searchParams.get('rate') || '0.88');

    if (!text) {
      return new Response('Missing text parameter', { status: 400 });
    }

    const voice = VOICE_MAP[voiceKey] || VOICE_MAP.xiaoxiao;
    const clampedRate = Math.max(0.5, Math.min(1.2, Number.isFinite(rateRaw) ? rateRaw : 0.88));
    const pct = Math.round((clampedRate - 1) * 100);
    const rateStr = `${pct >= 0 ? '+' : ''}${pct}%`;

    const tts = new MsEdgeTTS();
    await tts.setMetadata(voice, OUTPUT_FORMAT.AUDIO_24KHZ_48KBITRATE_MONO_MP3);
    const { audioStream } = tts.toStream(text, { rate: rateStr });

    const chunks: Buffer[] = [];
    await new Promise<void>((resolve, reject) => {
      audioStream.on('data', (chunk: Buffer) => chunks.push(chunk));
      audioStream.on('end', () => resolve());
      audioStream.on('error', (err: Error) => reject(err));
    });

    try {
      tts.close();
    } catch {
      // ignore close errors
    }

    const audioBuf = Buffer.concat(chunks);
    if (audioBuf.length < 256) {
      console.error('[api/tts] Empty audio returned for text:', text);
      return new Response('Empty TTS audio', { status: 502 });
    }

    return new Response(new Uint8Array(audioBuf), {
      status: 200,
      headers: {
        'Content-Type': 'audio/mpeg',
        'Cache-Control': 'public, max-age=31536000, s-maxage=31536000, immutable',
        'Content-Length': String(audioBuf.length),
      },
    });
  } catch (err) {
    console.error('[api/tts] Synthesis failed:', err);
    return new Response('TTS synthesis unavailable', { status: 502 });
  }
}
