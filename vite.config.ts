import { defineConfig, type Plugin, type Connect } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { MsEdgeTTS, OUTPUT_FORMAT } from 'msedge-tts';

const VOICE_MAP: Record<string, string> = {
  xiaoxiao: 'zh-CN-XiaoxiaoNeural', // Nữ Bắc Kinh chuẩn
  yunxi: 'zh-CN-YunxiNeural',       // Nam Bắc Kinh trầm ấm
  xiaoyi: 'zh-CN-XiaoyiNeural',     // Nữ trẻ trung rõ âm
};

function neuralTtsMiddleware(): Connect.NextHandleFunction {
  const cacheDir = path.resolve(process.cwd(), 'public', 'audio', 'cache');
  fs.mkdirSync(cacheDir, { recursive: true });
  const inFlight = new Map<string, Promise<Buffer>>();

  return async (req, res, next) => {
    if (!req.url || !req.url.startsWith('/api/tts')) return next();

    try {
      const urlObj = new URL(req.url, 'http://localhost');
      const text = (urlObj.searchParams.get('text') || '').trim().slice(0, 300);
      const voiceKey = urlObj.searchParams.get('voice') || 'xiaoxiao';
      const rateRaw = Number(urlObj.searchParams.get('rate') || '0.88');
      if (!text) {
        res.statusCode = 400;
        res.end('Missing text');
        return;
      }

      const voice = VOICE_MAP[voiceKey] || VOICE_MAP.xiaoxiao;
      // Convert playback rate (0.5..1.15) into Edge TTS percentage (-45%..+15%)
      const clampedRate = Math.max(0.5, Math.min(1.2, Number.isFinite(rateRaw) ? rateRaw : 0.88));
      const pct = Math.round((clampedRate - 1) * 100);
      const rateStr = `${pct >= 0 ? '+' : ''}${pct}%`;

      const key = crypto.createHash('sha1').update(`${voice}|${rateStr}|${text}`).digest('hex').slice(0, 16);
      const filePath = path.join(cacheDir, `${key}.mp3`);

      let audioBuf: Buffer;
      if (fs.existsSync(filePath) && fs.statSync(filePath).size > 256) {
        audioBuf = fs.readFileSync(filePath);
      } else {
        let p = inFlight.get(key);
        if (!p) {
          p = (async () => {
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
              // ignore close error
            }
            const buf = Buffer.concat(chunks);
            if (buf.length > 256) {
              fs.writeFile(filePath, buf, () => {});
            }
            return buf;
          })().finally(() => {
            inFlight.delete(key);
          });
          inFlight.set(key, p);
        }
        audioBuf = await p;
      }

      res.statusCode = 200;
      res.setHeader('Content-Type', 'audio/mpeg');
      res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
      res.setHeader('Content-Length', String(audioBuf.length));
      res.end(audioBuf);
    } catch (err) {
      console.error('[Neural TTS Error]', err);
      res.statusCode = 502;
      res.end('TTS unavailable');
    }
  };
}

function neuralTtsPlugin(): Plugin {
  const mw = neuralTtsMiddleware();
  return {
    name: 'hanngu-neural-tts',
    configureServer(server) {
      server.middlewares.use(mw);
    },
    configurePreviewServer(server) {
      server.middlewares.use(mw);
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), neuralTtsPlugin()],
  server: {
    port: 5173,
    host: true,
  },
});
