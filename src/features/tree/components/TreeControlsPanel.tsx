'use client';

import { useState } from 'react';
import { SlidersIcon, CloseIcon } from '@/components/icons';
import { Select } from '@/components/ui/Select';
import type { TreeControls } from '@/types/tree.types';
import type { PersonSummaryDto } from '@/types/person.types';

interface TreeControlsPanelProps {
  controls: TreeControls;
  onChange: (controls: TreeControls) => void;
  members?: PersonSummaryDto[];
  rootPersonId?: number;
  onRootPersonChange?: (personId: number) => void;
  isFullTree?: boolean;
  onToggleFullTree?: () => void;
}

export function TreeControlsPanel({
  controls,
  onChange,
  members,
  rootPersonId,
  onRootPersonChange,
  isFullTree = false,
  onToggleFullTree,
}: TreeControlsPanelProps) {
  const [isOpen, setIsOpen] = useState(true);

  function update(patch: Partial<TreeControls>) {
    onChange({ ...controls, ...patch });
  }

  const memberOptions = (members ?? []).map((m) => ({
    value: String(m.id),
    label: `${m.firstName}${m.lastName ? ` ${m.lastName}` : ''}`,
  }));

  return (
    <div className="absolute top-3 right-3 z-10 flex flex-col items-end gap-0">
      {isOpen && (
        <div className="mb-2 bg-card border border-border rounded-xl shadow-lg w-56 sm:w-64">
          <div className="flex items-center justify-between px-4 py-3 border-b border-border">
            <div className="flex items-center gap-2">
              <SlidersIcon className="w-3.5 h-3.5 text-primary" />
              <h3 className="font-semibold text-foreground text-xs tracking-wide uppercase">
                Podešavanja
              </h3>
            </div>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Zatvori podešavanja"
              className="cursor-pointer w-6 h-6 flex items-center justify-center rounded-lg text-muted hover:text-foreground hover:bg-background transition-colors"
            >
              <CloseIcon className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="p-4 space-y-4">
            {onToggleFullTree && (
              <div className="flex rounded-lg border border-border overflow-hidden text-xs font-medium">
                <button
                  type="button"
                  onClick={() => isFullTree && onToggleFullTree()}
                  className={`cursor-pointer flex-1 py-1.5 transition-colors ${
                    !isFullTree
                      ? 'bg-primary text-white'
                      : 'bg-card text-muted hover:text-foreground'
                  }`}
                >
                  Od korena
                </button>
                <button
                  type="button"
                  onClick={() => !isFullTree && onToggleFullTree()}
                  className={`cursor-pointer flex-1 py-1.5 transition-colors ${
                    isFullTree
                      ? 'bg-primary text-white'
                      : 'bg-card text-muted hover:text-foreground'
                  }`}
                >
                  Celo stablo
                </button>
              </div>
            )}

            {!isFullTree && memberOptions.length > 0 && onRootPersonChange && (
              <Select
                label="Korenova osoba"
                options={memberOptions}
                value={
                  rootPersonId !== undefined ? String(rootPersonId) : undefined
                }
                onChange={(v) => onRootPersonChange(Number(v))}
                placeholder="Izaberite osobu..."
              />
            )}

            {!isFullTree && (
              <>
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-xs text-muted font-medium">
                      Generacije gore
                    </span>
                    <span className="text-xs font-bold text-foreground tabular-nums">
                      {controls.up}
                    </span>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={10}
                    value={controls.up}
                    onChange={(e) => update({ up: Number(e.target.value) })}
                    className="cursor-pointer w-full accent-primary h-1.5 rounded-full"
                  />
                </div>

                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-xs text-muted font-medium">
                      Generacije dole
                    </span>
                    <span className="text-xs font-bold text-foreground tabular-nums">
                      {controls.down}
                    </span>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={10}
                    value={controls.down}
                    onChange={(e) => update({ down: Number(e.target.value) })}
                    className="cursor-pointer w-full accent-primary h-1.5 rounded-full"
                  />
                </div>

                <div className="space-y-0 pt-0.5 border-t border-border/60">
                  <Toggle
                    label="Prikaži partnere"
                    checked={controls.includePartners}
                    onChange={(v) => update({ includePartners: v })}
                  />
                  <Toggle
                    label="Prikaži braću/sestre"
                    checked={controls.includeSiblings}
                    onChange={(v) => update({ includeSiblings: v })}
                  />
                </div>
              </>
            )}
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={() => setIsOpen((v) => !v)}
        aria-label={
          isOpen ? 'Zatvori podešavanja' : 'Otvori podešavanja stabla'
        }
        title="Podešavanja stabla"
        className={`cursor-pointer flex items-center justify-center w-9 h-9 rounded-xl shadow-md border transition-all duration-200 ${
          isOpen
            ? 'bg-primary text-white border-primary hover:bg-primary-dark'
            : 'bg-card text-muted border-border hover:text-primary hover:border-primary/40'
        }`}
      >
        <SlidersIcon className="w-4 h-4" />
      </button>
    </div>
  );
}

function Toggle({
  label,
  checked,
  onChange,
}: {
  label: string;
  checked: boolean;
  onChange: (v: boolean) => void;
}) {
  return (
    <label className="flex items-center justify-between gap-3 cursor-pointer group py-2.5">
      <span className="text-xs text-muted group-hover:text-foreground transition-colors">
        {label}
      </span>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={`cursor-pointer relative w-9 h-5 rounded-full transition-colors duration-200 shrink-0 ${checked ? 'bg-primary' : 'bg-border'}`}
      >
        <span
          className={`absolute top-0.5 left-0.5 w-4 h-4 bg-white rounded-full shadow-sm transition-transform duration-200 ${checked ? 'translate-x-4' : ''}`}
        />
      </button>
    </label>
  );
}
