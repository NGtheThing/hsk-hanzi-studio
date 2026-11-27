# -*- coding: utf-8 -*-
"""Pre-generate studio-quality Microsoft Neural Mandarin MP3 files for all Pinyin lessons."""
import asyncio
import hashlib
import json
import os
import re
import edge_tts

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PINYIN_TS = os.path.join(ROOT, "src", "data", "pinyin.ts")
OUT_DIR = os.path.join(ROOT, "public", "audio", "pinyin")
MANIFEST_TS = os.path.join(ROOT, "src", "data", "pinyinAudioMap.ts")

VOICE = "zh-CN-XiaoxiaoNeural"

def extract_texts():
    with open(PINYIN_TS, "r", encoding="utf-8") as f:
        src = f.read()
    texts = set()
    for m in re.finditer(r"speakChar:\s*'([^']+)'", src):
        texts.add(m.group(1))
    for m in re.finditer(r"zh:\s*'([^']+)'", src):
        texts.add(m.group(1))
    for m in re.finditer(r"chars:\s*\[([^\]]+)\]", src):
        for ch in re.findall(r"'([^']+)'", m.group(1)):
            texts.add(ch)
    return sorted(texts)

async def gen_one(sem, text, fname):
    path = os.path.join(OUT_DIR, fname)
    if os.path.exists(path) and os.path.getsize(path) > 500:
        return True
    async with sem:
        for attempt in range(3):
            try:
                comm = edge_tts.Communicate(text, VOICE, rate="-12%")
                await comm.save(path)
                return True
            except Exception as e:
                if attempt == 2:
                    print(f"Failed {text}: {e}")
                    return False
                await asyncio.sleep(0.8 * (attempt + 1))

async def main():
    os.makedirs(OUT_DIR, exist_ok=True)
    texts = extract_texts()
    print(f"Pre-generating {len(texts)} Neural Mandarin MP3 clips for Pinyin...")
    sem = asyncio.Semaphore(8)
    mapping = {}
    tasks = []
    for t in texts:
        h = hashlib.sha1(t.encode("utf-8")).hexdigest()[:12]
        fname = f"py_{h}.mp3"
        mapping[t] = f"/audio/pinyin/{fname}"
        tasks.append(gen_one(sem, t, fname))
    results = await asyncio.gather(*tasks)
    ok = sum(1 for r in results if r)
    print(f"Generated {ok}/{len(texts)} MP3 files in {OUT_DIR}")

    with open(MANIFEST_TS, "w", encoding="utf-8") as f:
        f.write("// Auto-generated map of static studio Neural Mandarin MP3s for Pinyin\n")
        f.write("export const PINYIN_AUDIO_MAP: Record<string, string> = ")
        f.write(json.dumps(mapping, ensure_ascii=False, separators=(',', ':')))
        f.write(";\n")
    print(f"Wrote {MANIFEST_TS}")

if __name__ == "__main__":
    asyncio.run(main())
