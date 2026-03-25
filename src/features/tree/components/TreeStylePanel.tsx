'use client';

import { useState } from 'react';
import { BackgroundVariant } from '@xyflow/react';
import {
  PaletteIcon,
  CloseIcon,
  DownloadIcon,
  PrintIcon,
} from '@/components/icons';
import { TREE_THEMES } from '@/types/tree.types';
import type { TreeStyle, TreeBgPattern } from '@/types/tree.types';

interface TreeStylePanelProps {
  style: TreeStyle;
  onChange: (style: TreeStyle) => void;
  onExportPng: () => Promise<void>;
  onExportPdf: () => Promise<void>;
}

const PATTERNS: { id: TreeBgPattern; label: string; preview: string }[] = [
  { id: 'dots', label: 'Točkice', preview: '· · ·\n· · ·' },
  { id: 'lines', label: 'Linije', preview: '───\n───' },
  { id: 'cross', label: 'Mreža', preview: '┼ ┼\n┼ ┼' },
  { id: 'none', label: 'Bez', preview: '' },
];

export function TreeStylePanel({
  style,
  onChange,
  onExportPng,
  onExportPdf,
}: TreeStylePanelProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [exporting, setExporting] = useState<'png' | 'pdf' | null>(null);

  const activeTheme =
    TREE_THEMES.find((t) => t.id === style.themeId) ?? TREE_THEMES[0];

  function setTheme(themeId: string) {
    onChange({ ...style, themeId });
  }

  function setPattern(pattern: TreeBgPattern) {
    onChange({ ...style, pattern });
  }

  async function handleExportPng() {
    setExporting('png');
    try {
      await onExportPng();
    } finally {
      setExporting(null);
    }
  }

  async function handleExportPdf() {
    setExporting('pdf');
    try {
      await onExportPdf();
    } finally {
      setExporting(null);
    }
  }

  return (
    <div className="absolute top-3 left-3 z-10 flex flex-col items-start gap-0">
      {isOpen && (
        <div className="mb-2 bg-card border border-border rounded-xl shadow-lg w-56 sm:w-64">
          <div className="flex items-center justify-between px-4 py-3 border-b border-border">
            <div className="flex items-center gap-2">
              <PaletteIcon className="w-3.5 h-3.5 text-primary" />
              <h3 className="font-semibold text-foreground text-xs tracking-wide uppercase">
                Izgled
              </h3>
            </div>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Zatvori"
              className="cursor-pointer w-6 h-6 flex items-center justify-center rounded-lg text-muted hover:text-foreground hover:bg-background transition-colors"
            >
              <CloseIcon className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="p-4 space-y-4">
            <div>
              <p className="text-xs text-muted font-medium mb-2">
                Boja pozadine
              </p>
              <div className="grid grid-cols-6 gap-1.5">
                {TREE_THEMES.map((theme) => (
                  <button
                    key={theme.id}
                    type="button"
                    title={theme.name}
                    onClick={() => setTheme(theme.id)}
                    className="cursor-pointer relative w-8 h-8 rounded-lg border-2 transition-all"
                    style={{
                      background: theme.bg,
                      borderColor:
                        style.themeId === theme.id ? '#2D4739' : '#E5DDD4',
                      boxShadow:
                        style.themeId === theme.id
                          ? '0 0 0 2px #2D4739'
                          : undefined,
                    }}
                  >
                    <span
                      className="absolute bottom-1 right-1 w-1.5 h-1.5 rounded-full"
                      style={{ background: theme.patternColor }}
                    />
                  </button>
                ))}
              </div>
              <p className="text-xs text-muted mt-1.5 text-center">
                {activeTheme.name}
              </p>
            </div>

            <div>
              <p className="text-xs text-muted font-medium mb-2">Uzorak</p>
              <div className="grid grid-cols-4 gap-1.5">
                {PATTERNS.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    title={p.label}
                    onClick={() => setPattern(p.id)}
                    className="cursor-pointer h-10 rounded-lg border-2 flex items-center justify-center text-[9px] leading-tight whitespace-pre-line transition-all"
                    style={{
                      background: activeTheme.bg,
                      borderColor:
                        style.pattern === p.id ? '#2D4739' : '#E5DDD4',
                      color: activeTheme.patternColor,
                      boxShadow:
                        style.pattern === p.id
                          ? '0 0 0 2px #2D4739'
                          : undefined,
                      fontFamily: 'monospace',
                    }}
                  >
                    {p.preview || (
                      <span
                        style={{
                          color: '#9CA3AF',
                          fontFamily: 'sans-serif',
                          fontSize: 10,
                        }}
                      >
                        —
                      </span>
                    )}
                  </button>
                ))}
              </div>
            </div>

            <div className="pt-0.5 border-t border-border/60 space-y-2">
              <button
                type="button"
                onClick={handleExportPng}
                disabled={exporting !== null}
                className="cursor-pointer w-full flex items-center justify-center gap-2 px-3 py-2 rounded-lg border border-border bg-background hover:bg-card text-xs font-medium text-foreground transition-colors disabled:opacity-50"
              >
                <DownloadIcon className="w-3.5 h-3.5" />
                {exporting === 'png' ? 'Izvozim...' : 'Izvezi PNG'}
              </button>
              <button
                type="button"
                onClick={handleExportPdf}
                disabled={exporting !== null}
                className="cursor-pointer w-full flex items-center justify-center gap-2 px-3 py-2 rounded-lg border border-primary/30 bg-primary/5 hover:bg-primary/10 text-xs font-medium text-primary transition-colors disabled:opacity-50"
              >
                <PrintIcon className="w-3.5 h-3.5" />
                {exporting === 'pdf' ? 'Izvozim...' : 'Izvezi PDF'}
              </button>
            </div>
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={() => setIsOpen((v) => !v)}
        aria-label={isOpen ? 'Zatvori izgled' : 'Promijeni izgled stabla'}
        title="Izgled stabla"
        className={`cursor-pointer flex items-center justify-center w-9 h-9 rounded-xl shadow-md border transition-all duration-200 ${
          isOpen
            ? 'bg-primary text-white border-primary hover:bg-primary-dark'
            : 'bg-card text-muted border-border hover:text-primary hover:border-primary/40'
        }`}
      >
        <PaletteIcon className="w-4 h-4" />
      </button>
    </div>
  );
}

export function patternToVariant(
  pattern: TreeBgPattern,
): BackgroundVariant | null {
  if (pattern === 'dots') return BackgroundVariant.Dots;
  if (pattern === 'lines') return BackgroundVariant.Lines;
  if (pattern === 'cross') return BackgroundVariant.Cross;
  return null;
}
