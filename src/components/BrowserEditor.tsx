import React, { useRef, useState } from 'react';
import { FFmpeg } from '@ffmpeg/ffmpeg';
import { fetchFile, toBlobURL } from '@ffmpeg/util';
import { Upload, Play, Download, Loader2, Scissors, Palette, CheckCircle2, AlertCircle, Eye, Volume2 } from 'lucide-react';

type Preset = 'reels' | 'square' | 'horizontal';
type Fit = 'crop' | 'pad';
type BannerStyle = 'none' | 'gradient' | 'dark' | 'outline';

const PRESETS: Record<Preset, { w: number; h: number; label: string }> = {
  reels: { w: 1080, h: 1920, label: 'Reels / Stories 9:16' },
  square: { w: 1080, h: 1080, label: 'Feed quadrado 1:1' },
  horizontal: { w: 1920, h: 1080, label: 'Horizontal 16:9' }
};

const BANNER_STYLES: Record<BannerStyle, string> = {
  none: 'Sem banner',
  gradient: 'Degradê colorido',
  dark: 'Fundo preto',
  outline: 'Contorno'
};

const GRADES: Record<string, string> = {
  natural: '',
  cinematic: 'eq=contrast=1.12:saturation=0.88',
  vibrant: 'eq=contrast=1.08:saturation=1.35',
  vintage: 'eq=contrast=0.92:saturation=0.75,colorbalance=rs=0.05:bs=-0.05',
  bw: 'hue=s=0:eq=contrast=1.1'
};

type Subtitle = { start: number; end: number; text: string };

function parseSrt(raw: string): Subtitle[] {
  const blocks = raw.replace(/\r/g, '').trim().split(/\n\s*\n/);
  const out: Subtitle[] = [];
  for (const block of blocks) {
    const lines = block.split('\n').filter(Boolean);
    const time = lines.find(l => l.includes('-->'));
    if (!time) continue;
    const [a, b] = time.split('-->').map(s => s.trim());
    const toSec = (v: string) => {
      const [h, m, rest] = v.split(':');
      const [sec, ms] = rest.split(',');
      return Number(h) * 3600 + Number(m) * 60 + Number(sec) + Number(ms) / 1000;
    };
    const text = lines.filter(l => l !== time && !/^\d+$/.test(l)).join(' ');
    if (text.trim()) out.push({ start: toSec(a), end: toSec(b), text: text.trim() });
  }
  return out;
}

function makeBanner(title: string, subtitle: string, width: number, style: BannerStyle): string | null {
  if (style === 'none' || (!title && !subtitle)) return null;
  const height = 220;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;
  if (style === 'gradient') {
    const g = ctx.createLinearGradient(0, 0, width, height);
    g.addColorStop(0, '#7c3aed');
    g.addColorStop(0.5, '#e11d48');
    g.addColorStop(1, '#f59e0b');
    ctx.fillStyle = g;
  } else {
    ctx.fillStyle = '#000000';
  }
  ctx.fillRect(0, 0, width, height);
  ctx.textAlign = 'center';
  if (title) {
    ctx.font = '900 78px Arial, sans-serif';
    if (style === 'outline') {
      ctx.lineWidth = 10;
      ctx.strokeStyle = '#000000';
      ctx.strokeText(title.toUpperCase(), width / 2, subtitle ? 100 : 130, width - 80);
    }
    ctx.fillStyle = '#ffffff';
    ctx.fillText(title.toUpperCase(), width / 2, subtitle ? 100 : 130, width - 80);
  }
  if (subtitle) {
    ctx.fillStyle = style === 'gradient' ? '#fef08a' : '#22d3ee';
    ctx.font = '700 46px Arial, sans-serif';
    ctx.fillText(subtitle, width / 2, 180, width - 80);
  }
  return canvas.toDataURL('image/png');
}

export const BrowserEditor: React.FC = () => {
  const ffmpegRef = useRef<FFmpeg | null>(null);
  const [file, setFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [duration, setDuration] = useState(0);
  const [srtFile, setSrtFile] = useState<File | null>(null);
  const [loaded, setLoaded] = useState(false);
  const [busy, setBusy] = useState(false);
  const [progress, setProgress] = useState(0);
  const [output, setOutput] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [preset, setPreset] = useState<Preset>('reels');
  const [fit, setFit] = useState<Fit>('crop');
  const [grade, setGrade] = useState('cinematic');
  const [start, setStart] = useState(0);
  const [end, setEnd] = useState(0);
  const [title, setTitle] = useState('');
  const [subtitle, setSubtitle] = useState('');
  const [bannerStyle, setBannerStyle] = useState<BannerStyle>('gradient');
  const [mute, setMute] = useState(false);

  const load = async () => {
    if (loaded) return true;
    setBusy(true);
    setMessage('Carregando motor de edição (≈32 MB, só na primeira vez)...');
    try {
      const ffmpeg = new FFmpeg();
      ffmpeg.on('progress', ({ progress: p }) => setProgress(Math.round(p * 100)));
      const coreURL = await toBlobURL('https://unpkg.com/@ffmpeg/core@0.12.10/dist/esm/ffmpeg-core.js', 'text/javascript');
      const wasmURL = await toBlobURL('https://unpkg.com/@ffmpeg/core@0.12.10/dist/esm/ffmpeg-core.wasm', 'application/wasm');
      await ffmpeg.load({ coreURL, wasmURL });
      ffmpegRef.current = ffmpeg;
      setLoaded(true);
      setMessage(null);
      return true;
    } catch (err: any) {
      setMessage('Não foi possível carregar o motor: ' + (err?.message || err));
      return false;
    } finally {
      setBusy(false);
    }
  };

  const chooseFile = (f: File | undefined) => {
    if (!f) return;
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    const url = URL.createObjectURL(f);
    setFile(f);
    setPreviewUrl(url);
    setOutput(null);
    setStart(0);
    setEnd(0);
    const video = document.createElement('video');
    video.preload = 'metadata';
    video.onloadedmetadata = () => setDuration(Number.isFinite(video.duration) ? video.duration : 0);
    video.src = url;
  };

  const render = async () => {
    if (!file) return;
    if (!(await load())) return;
    const ffmpeg = ffmpegRef.current!;
    setBusy(true);
    setProgress(0);
    setOutput(null);
    setMessage('Renderizando...');
    try {
      const ext = (file.name.split('.').pop() || 'mp4').toLowerCase();
      await ffmpeg.writeFile(`input.${ext}`, await fetchFile(file));

      const { w, h } = PRESETS[preset];
      const filters: string[] = [];
      if (fit === 'crop') {
        filters.push(`scale=${w}:${h}:force_original_aspect_ratio=increase,crop=${w}:${h}`);
      } else {
        filters.push(`scale=${w}:${h}:force_original_aspect_ratio=decrease,pad=${w}:${h}:(ow-iw)/2:(oh-ih)/2:black`);
      }
      if (GRADES[grade]) filters.push(GRADES[grade]);
      if (srtFile) {
        const raw = await srtFile.text();
        const subs = parseSrt(raw);
        if (subs.length) {
          await ffmpeg.writeFile('legendas.srt', new Uint8Array(new TextEncoder().encode(raw)));
          const from = start > 0 ? start : 0;
          const to = end > from ? end : null;
          const usable = subs.filter(s => (!to || s.start < to) && s.end > from);
          if (usable.length) {
            const fontsize = preset === 'horizontal' ? 42 : 36;
            filters.push(`subtitles=legendas.srt:force_style='Fontname=Arial,Fontsize=${fontsize},PrimaryColour=&H00FFFFFF,OutlineColour=&H00000000,BorderStyle=1,Outline=3,Shadow=1,Alignment=2,MarginV=140'`);
          } else {
            setMessage('Atenção: o SRT não tem legendas dentro do trecho escolhido.');
          }
        }
      }

      const banner = makeBanner(title, subtitle, w, bannerStyle);
      if (banner) {
        await ffmpeg.writeFile('banner.png', await fetchFile(banner));
        filters.push('overlay=(W-w)/2:40');
      }
      filters.push('fps=30');

      const args: string[] = [];
      if (start > 0) args.push('-ss', String(start));
      args.push('-i', `input.${ext}`);
      if (end > start) args.push('-t', String(end - start));
      args.push('-vf', filters.join(','));
      args.push('-c:v', 'libx264', '-preset', 'ultrafast', '-pix_fmt', 'yuv420p');
      if (mute) {
        args.push('-an');
      } else {
        args.push('-c:a', 'aac', '-b:a', '128k');
      }
      args.push('-movflags', '+faststart', 'output.mp4');

      try { await ffmpeg.deleteFile('output.mp4'); } catch { /* primeira renderizacao */ }
      await ffmpeg.exec(args);
      const data = await ffmpeg.readFile('output.mp4');
      const blob = new Blob([data as any], { type: 'video/mp4' });
      setOutput(URL.createObjectURL(blob));
      setMessage('Vídeo pronto!');
    } catch (err: any) {
      setMessage('Falha na renderização: ' + (err?.message || err));
    } finally {
      setBusy(false);
    }
  };

  const field = 'w-full px-3 py-2 rounded-lg bg-slate-900 border border-white/10 text-white text-xs focus:outline-none focus:border-cyan-400';
  const label = 'block text-[10px] font-mono text-slate-400 uppercase mb-1';

  return (
    <div className="p-5 rounded-2xl border border-cyan-400/20 bg-[#0c1117] space-y-5">
      <div className="flex items-center gap-2">
        <Scissors className="w-4 h-4 text-cyan-400" />
        <span className="text-xs font-bold text-white uppercase tracking-wider">Editor rápido no navegador</span>
        <span className="ml-auto text-[9px] font-mono text-slate-500">sem servidor · arquivos ficam no seu aparelho</span>
      </div>

      <div className="border-2 border-dashed border-white/15 rounded-xl p-5 text-center">
        <input type="file" accept="video/*" id="be-file" className="hidden" onChange={e => chooseFile(e.target.files?.[0])} />
        <label htmlFor="be-file" className="cursor-pointer inline-flex items-center gap-2 text-xs font-mono text-cyan-300">
          <Upload className="w-4 h-4" /> {file ? file.name : 'Escolher vídeo (mp4, mov, webm)'}
        </label>
      </div>

      {previewUrl && (
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-[10px] font-mono text-slate-400 uppercase"><Eye className="w-3 h-3" /> Prévia do arquivo original</div>
          <video src={previewUrl} controls className="w-full max-h-[300px] rounded-xl bg-black" />
          {duration > 0 && <p className="text-[10px] font-mono text-slate-500">Duração: {duration.toFixed(1)} s</p>}
        </div>
      )}

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div><label className={label}>Formato</label><select className={field} value={preset} onChange={e => setPreset(e.target.value as Preset)}>{Object.entries(PRESETS).map(([k, v]) => <option key={k} value={k}>{v.label}</option>)}</select></div>
        <div><label className={label}>Enquadramento</label><select className={field} value={fit} onChange={e => setFit(e.target.value as Fit)}><option value="crop">Preencher (crop)</option><option value="pad">Barras pretas</option></select></div>
        <div><label className={label}>Cor</label><select className={field} value={grade} onChange={e => setGrade(e.target.value)}>{Object.keys(GRADES).map(k => <option key={k} value={k}>{k}</option>)}</select></div>
        <div><label className={label}>Início (s)</label><input className={field} type="number" min="0" step="0.5" value={start} onChange={e => setStart(Number(e.target.value) || 0)} /></div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div><label className={label}>Fim (s · 0 = até o fim)</label><input className={field} type="number" min="0" step="0.5" value={end} onChange={e => setEnd(Number(e.target.value) || 0)} /></div>
        <div><label className={label}>Estilo do banner</label><select className={field} value={bannerStyle} onChange={e => setBannerStyle(e.target.value as BannerStyle)}>{Object.entries(BANNER_STYLES).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</select></div>
        <div><label className={label}>Legendas (arquivo .srt)</label><input className={field} type="file" accept=".srt,text/plain" onChange={e => setSrtFile(e.target.files?.[0] || null)} /></div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div><label className={label}>Título do banner</label><input className={field} value={title} onChange={e => setTitle(e.target.value)} placeholder="SEU TÍTULO" /></div>
        <div><label className={label}>Subtítulo</label><input className={field} value={subtitle} onChange={e => setSubtitle(e.target.value)} placeholder="Assista até o final" /></div>
      </div>

      <label className="flex items-center gap-2 text-[11px] font-mono text-slate-300 cursor-pointer">
        <input type="checkbox" checked={mute} onChange={e => setMute(e.target.checked)} className="accent-cyan-400" />
        <Volume2 className="w-3 h-3" /> Remover áudio do vídeo final
      </label>

      <button onClick={render} disabled={!file || busy} className="w-full py-3 rounded-xl bg-cyan-400 hover:bg-cyan-300 text-slate-950 font-extrabold text-xs font-mono uppercase cursor-pointer disabled:opacity-50 flex items-center justify-center gap-2">
        {busy ? <><Loader2 className="w-4 h-4 animate-spin" /> {progress ? `${progress}%` : 'Carregando...'}</> : <><Play className="w-4 h-4" /> Gerar vídeo</>}
      </button>

      {message && <div className={`flex items-center gap-2 text-[11px] font-mono ${output ? 'text-emerald-300' : 'text-amber-300'}`}>{output ? <CheckCircle2 className="w-4 h-4" /> : <AlertCircle className="w-4 h-4" />} {message}</div>}

      {output && (
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-[10px] font-mono text-slate-400 uppercase"><CheckCircle2 className="w-3 h-3" /> Prévia do vídeo renderizado</div>
          <video src={output} controls className="w-full max-h-[420px] rounded-xl bg-black" />
          <a href={output} download="video-editado.mp4" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-white font-bold text-xs cursor-pointer"><Download className="w-4 h-4" /> Baixar MP4</a>
        </div>
      )}
      <p className="text-[9px] text-slate-500 font-mono">Dica: vídeos curtos (até ~30 s) renderizam mais rápido. Nada é enviado para a internet.</p>
    </div>
  );
};
