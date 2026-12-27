import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Code2, Image as ImageIcon, Minimize2, Calculator, Download, Upload } from 'lucide-react';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import { cn } from '@/utils/cn';

const TOOLS_TABS = [
  { id: 'editor', label: 'Live Code Editor', icon: Code2 },
  { id: 'converter', label: 'Image Converter', icon: ImageIcon },
  { id: 'resizer', label: 'Image Resizer', icon: Minimize2 },
  { id: 'complexity', label: 'Complexity Estimator', icon: Calculator },
] as const;

type ToolTab = (typeof TOOLS_TABS)[number]['id'];

export const ToolsPage: React.FC = () => {
  useDocumentMeta({
    title: 'Developer Web Tools — Aryan Acharya',
    description:
      'Browser-based developer utilities built by Aryan Acharya: Live HTML/CSS/JS editor, Image Converter, Image Resizer, and Complexity Estimator.',
    canonical: 'https://aryanacharya.netlify.app/tools',
  });

  const initialHash =
    typeof window !== 'undefined' ? (window.location.hash.replace('#', '') as ToolTab) : 'editor';
  const validTab = TOOLS_TABS.some((t) => t.id === initialHash) ? initialHash : 'editor';
  const [active, setActive] = useState<ToolTab>(validTab);

  return (
    <main className="min-h-screen pt-28 pb-24">
      <div className="section-container space-y-10">
        <div className="space-y-4">
          <Link
            to="/"
            className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-fg-muted hover:text-fg"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Portfolio
          </Link>
          <h1 className="font-display text-section font-bold text-fg">Developer Web Tools</h1>
          <p className="max-w-2xl text-sm leading-relaxed text-fg-muted sm:text-base">
            Client-side utilities originally built on my portfolio — rebuilt inside React so they
            run fast, cleanly, and privately right inside your browser without uploading files to a
            server.
          </p>
        </div>

        {/* Tab strip */}
        <div className="flex flex-wrap gap-2 border-b border-line pb-4">
          {TOOLS_TABS.map((t) => {
            const Icon = t.icon;
            const isActive = t.id === active;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setActive(t.id)}
                className={cn(
                  'inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-medium transition-colors',
                  isActive
                    ? 'border-accent bg-accent/15 text-fg'
                    : 'border-line bg-bg-surface text-fg-muted hover:border-line-strong hover:text-fg'
                )}
              >
                <Icon className="h-4 w-4 text-accent-secondary" />
                {t.label}
              </button>
            );
          })}
        </div>

        <div className="rounded-3xl border border-line-strong bg-bg-secondary p-5 sm:p-8">
          {active === 'editor' && <LiveCodeEditorTool />}
          {active === 'converter' && <ImageConverterTool />}
          {active === 'resizer' && <ImageResizerTool />}
          {active === 'complexity' && <ComplexityTool />}
        </div>
      </div>
    </main>
  );
};

const LiveCodeEditorTool: React.FC = () => {
  const [html, setHtml] = useState('<div class="card">\n  <h2>Hello World</h2>\n  <p>Edit HTML, CSS, or JS above.</p>\n</div>');
  const [css, setCss] = useState(
    'body { font-family: system-ui; padding: 24px; background: #0f172a; color: #f8fafc; }\n.card { padding: 20px; border-radius: 12px; border: 1px solid #334155; background: #1e293b; }\nh2 { color: #22d3ee; margin: 0 0 8px; }'
  );
  const [js, setJs] = useState('console.log("Preview updated");');

  const srcDoc = `<!doctype html><html><head><style>${css}</style></head><body>${html}<script>${js}<\/script></body></html>`;

  return (
    <div className="space-y-6">
      <div className="grid gap-4 lg:grid-cols-3">
        {[
          { label: 'HTML', value: html, setter: setHtml },
          { label: 'CSS', value: css, setter: setCss },
          { label: 'JavaScript', value: js, setter: setJs },
        ].map((pane) => (
          <div key={pane.label} className="space-y-2">
            <label className="block font-mono text-[11px] uppercase tracking-wider text-fg-subtle">
              {pane.label}
            </label>
            <textarea
              value={pane.value}
              onChange={(e) => pane.setter(e.target.value)}
              rows={8}
              spellCheck={false}
              className="w-full rounded-xl border border-line bg-bg p-3.5 font-mono text-xs leading-relaxed text-fg focus:border-accent-secondary focus:outline-none"
            />
          </div>
        ))}
      </div>

      <div className="space-y-2">
        <span className="block font-mono text-[11px] uppercase tracking-wider text-fg-subtle">
          Sandboxed Live Preview
        </span>
        <iframe
          title="Live Code Preview"
          sandbox="allow-scripts"
          srcDoc={srcDoc}
          className="h-72 w-full rounded-2xl border border-line bg-white"
        />
      </div>
    </div>
  );
};

const ImageConverterTool: React.FC = () => {
  const inputRef = useRef<HTMLInputElement>(null);
  const [preview, setPreview] = useState<string>('');
  const [fileName, setFileName] = useState<string>('image');
  const [format, setFormat] = useState<'image/png' | 'image/jpeg' | 'image/webp'>('image/webp');
  const [outputUrl, setOutputUrl] = useState<string>('');

  const handleFile = (file?: File) => {
    if (!file) return;
    setFileName(file.name.replace(/\.[^/.]+$/, ''));
    const reader = new FileReader();
    reader.onload = () => {
      setPreview(String(reader.result));
      setOutputUrl('');
    };
    reader.readAsDataURL(file);
  };

  const convert = () => {
    if (!preview) return;
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = img.width;
      canvas.height = img.height;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;
      if (format === 'image/jpeg') {
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
      }
      ctx.drawImage(img, 0, 0);
      setOutputUrl(canvas.toDataURL(format, 0.92));
    };
    img.src = preview;
  };

  const ext = format.split('/')[1];

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <div className="space-y-4">
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          className="flex h-48 w-full flex-col items-center justify-center gap-3 rounded-2xl border border-dashed border-line-strong bg-bg text-fg-muted transition-colors hover:border-accent-secondary hover:text-fg"
        >
          <Upload className="h-6 w-6 text-accent-secondary" />
          <span className="text-sm font-medium">Choose PNG, JPG, or WebP image</span>
          <span className="text-xs text-fg-subtle">Processed 100% locally in your browser</span>
        </button>
        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={(e) => handleFile(e.target.files?.[0])}
        />

        <div className="flex flex-wrap items-center gap-3">
          <select
            value={format}
            onChange={(e) => setFormat(e.target.value as typeof format)}
            aria-label="Output format"
            className="rounded-xl border border-line bg-bg px-4 py-2.5 text-sm text-fg"
          >
            <option value="image/webp">WebP</option>
            <option value="image/png">PNG</option>
            <option value="image/jpeg">JPEG</option>
          </select>
          <button
            type="button"
            onClick={convert}
            disabled={!preview}
            className="rounded-xl bg-accent px-5 py-2.5 text-sm font-semibold text-white disabled:opacity-40"
          >
            Convert to {ext.toUpperCase()}
          </button>
          {outputUrl && (
            <a
              href={outputUrl}
              download={`${fileName}.${ext}`}
              className="inline-flex items-center gap-2 rounded-xl border border-accent-secondary/50 px-4 py-2.5 text-sm font-medium text-accent-secondary"
            >
              <Download className="h-4 w-4" />
              Download
            </a>
          )}
        </div>
      </div>

      <div className="flex min-h-[240px] items-center justify-center rounded-2xl border border-line bg-bg p-4">
        {preview ? (
          <img src={outputUrl || preview} alt="Converted preview" className="max-h-72 rounded-xl object-contain" />
        ) : (
          <p className="text-sm text-fg-subtle">Image preview will appear here.</p>
        )}
      </div>
    </div>
  );
};

const ImageResizerTool: React.FC = () => {
  const inputRef = useRef<HTMLInputElement>(null);
  const [src, setSrc] = useState('');
  const [width, setWidth] = useState(800);
  const [quality, setQuality] = useState(0.8);
  const [resultUrl, setResultUrl] = useState('');
  const [origSize, setOrigSize] = useState(0);
  const [newSize, setNewSize] = useState(0);

  const handleFile = (file?: File) => {
    if (!file) return;
    setOrigSize(file.size);
    const reader = new FileReader();
    reader.onload = () => {
      const data = String(reader.result);
      setSrc(data);
      const img = new Image();
      img.onload = () => setWidth(Math.min(img.width, 1200));
      img.src = data;
      setResultUrl('');
    };
    reader.readAsDataURL(file);
  };

  const resize = () => {
    if (!src) return;
    const img = new Image();
    img.onload = () => {
      const ratio = img.height / img.width;
      const canvas = document.createElement('canvas');
      canvas.width = width;
      canvas.height = Math.round(width * ratio);
      const ctx = canvas.getContext('2d');
      if (!ctx) return;
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      canvas.toBlob(
        (blob) => {
          if (!blob) return;
          setNewSize(blob.size);
          setResultUrl(URL.createObjectURL(blob));
        },
        'image/webp',
        quality
      );
    };
    img.src = src;
  };

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <div className="space-y-4">
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          className="flex h-40 w-full flex-col items-center justify-center gap-2 rounded-2xl border border-dashed border-line-strong bg-bg text-fg-muted hover:border-accent-secondary"
        >
          <Upload className="h-5 w-5 text-accent-secondary" />
          <span className="text-sm font-medium">Upload an image to resize</span>
        </button>
        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={(e) => handleFile(e.target.files?.[0])}
        />

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="block font-mono text-[11px] uppercase text-fg-subtle">
              Target Width ({width}px)
            </label>
            <input
              type="range"
              min={160}
              max={2400}
              step={20}
              value={width}
              onChange={(e) => setWidth(Number(e.target.value))}
              className="mt-2 w-full accent-accent-secondary"
            />
          </div>
          <div>
            <label className="block font-mono text-[11px] uppercase text-fg-subtle">
              WebP Quality ({Math.round(quality * 100)}%)
            </label>
            <input
              type="range"
              min={0.2}
              max={1}
              step={0.05}
              value={quality}
              onChange={(e) => setQuality(Number(e.target.value))}
              className="mt-2 w-full accent-accent"
            />
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={resize}
            disabled={!src}
            className="rounded-xl bg-accent px-5 py-2.5 text-sm font-semibold text-white disabled:opacity-40"
          >
            Resize & Compress
          </button>
          {resultUrl && (
            <a
              href={resultUrl}
              download={`resized-${width}px.webp`}
              className="inline-flex items-center gap-2 rounded-xl border border-accent-secondary/50 px-4 py-2.5 text-sm text-accent-secondary"
            >
              <Download className="h-4 w-4" />
              Download WebP
            </a>
          )}
        </div>

        {origSize > 0 && newSize > 0 && (
          <p className="font-mono text-xs text-fg-muted">
            Original: {(origSize / 1024).toFixed(1)} KB → Output: {(newSize / 1024).toFixed(1)} KB
          </p>
        )}
      </div>

      <div className="flex min-h-[240px] items-center justify-center rounded-2xl border border-line bg-bg p-4">
        {src ? (
          <img src={resultUrl || src} alt="Resized preview" className="max-h-72 rounded-xl object-contain" />
        ) : (
          <p className="text-sm text-fg-subtle">Upload an image to compare dimensions and output.</p>
        )}
      </div>
    </div>
  );
};

const ComplexityTool: React.FC = () => {
  const [code, setCode] = useState(
    'function findPair(arr, target) {\n  for (let i = 0; i < arr.length; i++) {\n    for (let j = i + 1; j < arr.length; j++) {\n      if (arr[i] + arr[j] === target) return [i, j];\n    }\n  }\n  return null;\n}'
  );
  const [result, setResult] = useState<{ time: string; space: string; note: string } | null>(null);

  const analyze = () => {
    const lines = code.split('\n');
    let depth = 0;
    let maxLoopDepth = 0;
    let hasSort = /\.sort\s*\(/.test(code);
    let hasAlloc = /\b(new\s+(Array|Map|Set)|\[\]|\{\})/.test(code);

    for (const line of lines) {
      if (/\b(for|while)\s*\(/.test(line)) {
        depth += 1;
        maxLoopDepth = Math.max(maxLoopDepth, depth);
      }
      if (line.includes('}') && depth > 0) {
        depth -= 1;
      }
    }

    let time = 'O(1)';
    let note = 'No explicit loops detected. Execution appears constant relative to input size.';
    if (maxLoopDepth === 1) {
      time = hasSort ? 'O(n log n)' : 'O(n)';
      note = hasSort
        ? 'Single loop combined with Array.sort() suggests log-linear complexity.'
        : 'Single loop detected — scales linearly with input size.';
    } else if (maxLoopDepth === 2) {
      time = 'O(n²)';
      note = 'Nested loops detected — runtime grows quadratically with input length.';
    } else if (maxLoopDepth >= 3) {
      time = `O(n^${maxLoopDepth})`;
      note = 'Deeply nested loops detected — consider refactoring or indexing.';
    } else if (hasSort) {
      time = 'O(n log n)';
      note = 'Built-in sorting detected.';
    }

    const space = hasAlloc ? 'O(n) (heuristic)' : 'O(1) (heuristic)';
    setResult({ time, space, note });
  };

  return (
    <div className="space-y-5">
      <textarea
        value={code}
        onChange={(e) => setCode(e.target.value)}
        rows={10}
        spellCheck={false}
        aria-label="JavaScript snippet input"
        className="w-full rounded-2xl border border-line bg-bg p-4 font-mono text-xs leading-relaxed text-fg focus:border-accent-secondary focus:outline-none"
      />
      <div className="flex flex-wrap items-center gap-4">
        <button
          type="button"
          onClick={analyze}
          className="rounded-xl bg-accent px-5 py-2.5 text-sm font-semibold text-white hover:bg-accent/90"
        >
          Estimate Complexity
        </button>
        <span className="text-xs text-fg-subtle">
          Static heuristic estimate (not a full AST profiler).
        </span>
      </div>

      {result && (
        <div className="grid gap-4 rounded-2xl border border-line bg-bg p-5 sm:grid-cols-2">
          <div>
            <p className="font-mono text-[11px] uppercase text-fg-subtle">Estimated Time</p>
            <p className="mt-1 font-display text-2xl font-bold text-accent-secondary">
              {result.time}
            </p>
          </div>
          <div>
            <p className="font-mono text-[11px] uppercase text-fg-subtle">Estimated Space</p>
            <p className="mt-1 font-display text-2xl font-bold text-accent">{result.space}</p>
          </div>
          <p className="text-sm text-fg-muted sm:col-span-2">{result.note}</p>
        </div>
      )}
    </div>
  );
};
