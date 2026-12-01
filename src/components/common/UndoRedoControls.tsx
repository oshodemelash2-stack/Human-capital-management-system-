import React, { useState, useRef, useEffect } from 'react';
import {
  Undo2,
  Redo2,
  History,
  RotateCcw,
  CheckCircle2,
  Clock,
  Sparkles,
  ChevronDown,
  X,
  SlidersHorizontal,
  ChevronUp,
  MousePointer
} from 'lucide-react';

export interface HistoryItemSummary {
  id: string;
  description: string;
  category: string;
  timestamp: string;
  isCurrent?: boolean;
}

export interface UndoRedoControlsProps {
  canUndo: boolean;
  canRedo: boolean;
  onUndo: () => void;
  onRedo: () => void;
  undoCount: number;
  redoCount: number;
  nextUndoDescription?: string;
  nextRedoDescription?: string;
  historySteps?: HistoryItemSummary[];
  currentCursorIndex?: number;
  onJumpToStep?: (index: number) => void;
  variant?: 'header' | 'floating';
}

export const UndoRedoControls: React.FC<UndoRedoControlsProps> = ({
  canUndo,
  canRedo,
  onUndo,
  onRedo,
  undoCount,
  redoCount,
  nextUndoDescription,
  nextRedoDescription,
  historySteps = [],
  currentCursorIndex = 0,
  onJumpToStep,
  variant = 'header'
}) => {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown on click outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setDropdownOpen(false);
      }
    };
    if (dropdownOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [dropdownOpen]);

  // Header Bar Variant
  if (variant === 'header') {
    return (
      <div ref={dropdownRef} className="relative flex items-center gap-1.5">
        {/* Segmented Undo and Do / Redo Control Cluster */}
        <div className="flex items-center bg-slate-100 p-0.5 rounded-xl border border-slate-200/90 shadow-2xs">
          {/* Undo Button */}
          <button
            type="button"
            onClick={onUndo}
            disabled={!canUndo}
            title={
              canUndo
                ? `Undo: ${nextUndoDescription || 'Revert last change'} (⌘Z / Ctrl+Z)`
                : 'Nothing to undo'
            }
            className={`flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
              canUndo
                ? 'bg-white hover:bg-slate-50 text-slate-800 shadow-2xs border border-slate-200 hover:border-slate-300 hover:text-blue-700'
                : 'text-slate-400 opacity-50 cursor-not-allowed border border-transparent'
            }`}
            aria-label="Undo last action"
          >
            <Undo2 className="w-3.5 h-3.5 shrink-0" />
            <span className="hidden lg:inline text-[11px]">Undo</span>
            {undoCount > 0 && (
              <span className="text-[10px] font-mono px-1 py-0.2 rounded bg-slate-100 text-slate-700 font-bold border border-slate-200">
                {undoCount}
              </span>
            )}
          </button>

          {/* Do / Redo Button */}
          <button
            type="button"
            onClick={onRedo}
            disabled={!canRedo}
            title={
              canRedo
                ? `Do / Redo: ${nextRedoDescription || 'Reapply action'} (⌘Y / Ctrl+Y)`
                : 'Nothing to redo'
            }
            className={`flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
              canRedo
                ? 'bg-white hover:bg-slate-50 text-slate-800 shadow-2xs border border-slate-200 hover:border-slate-300 hover:text-emerald-700'
                : 'text-slate-400 opacity-50 cursor-not-allowed border border-transparent'
            }`}
            aria-label="Do / Redo action"
          >
            <Redo2 className="w-3.5 h-3.5 shrink-0" />
            <span className="hidden lg:inline text-[11px]">Do</span>
            {redoCount > 0 && (
              <span className="text-[10px] font-mono px-1 py-0.2 rounded bg-slate-100 text-slate-700 font-bold border border-slate-200">
                {redoCount}
              </span>
            )}
          </button>

          {/* History Cursor Drawer Trigger */}
          <button
            type="button"
            onClick={() => setDropdownOpen(!dropdownOpen)}
            title="Inspect Action History Cursor"
            className="p-1.5 hover:bg-white text-slate-500 hover:text-slate-800 rounded-lg transition-colors cursor-pointer"
            aria-label="Action History Menu"
          >
            <History className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Action History Cursor Dropdown Drawer */}
        {dropdownOpen && (
          <div className="absolute right-0 top-full mt-2 w-80 sm:w-96 bg-white rounded-2xl shadow-2xl border border-slate-200 py-3 z-50 animate-in fade-in zoom-in-95 duration-150">
            <div className="px-4 pb-2.5 border-b border-slate-100 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 rounded-lg bg-blue-50 text-blue-700 flex items-center justify-center font-bold">
                  <History className="w-3.5 h-3.5" />
                </div>
                <div>
                  <h4 className="font-bold text-xs text-slate-900">Action History &amp; Cursor</h4>
                  <p className="text-[10px] text-slate-500">
                    Cursor Position: Step {currentCursorIndex + 1} of {historySteps.length}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setDropdownOpen(false)}
                className="p-1 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Quick Summary Pill Bar */}
            <div className="px-4 py-2 bg-slate-50 border-b border-slate-100 flex items-center justify-between text-[11px]">
              <span className="text-slate-600">
                Undo available: <strong className="text-slate-900">{undoCount}</strong>
              </span>
              <span className="text-slate-600">
                Do / Redo available: <strong className="text-slate-900">{redoCount}</strong>
              </span>
            </div>

            {/* Steps Timeline with interactive cursor indicator */}
            <div className="max-h-72 overflow-y-auto divide-y divide-slate-100 text-xs">
              {historySteps.length === 0 ? (
                <div className="p-4 text-center text-slate-400 text-xs">
                  No actions performed yet in this session.
                </div>
              ) : (
                historySteps.map((step, idx) => {
                  const isCurrent = idx === currentCursorIndex;
                  const isPast = idx < currentCursorIndex;
                  const isFuture = idx > currentCursorIndex;

                  return (
                    <div
                      key={step.id || idx}
                      onClick={() => {
                        if (onJumpToStep) {
                          onJumpToStep(idx);
                          setDropdownOpen(false);
                        }
                      }}
                      className={`p-2.5 px-4 flex items-start gap-2.5 hover:bg-slate-50 transition-colors cursor-pointer ${
                        isCurrent
                          ? 'bg-blue-50/70 border-l-4 border-blue-600 font-semibold'
                          : isPast
                          ? 'opacity-90'
                          : 'opacity-60 bg-slate-50/40'
                      }`}
                    >
                      {/* Step Indicator Dot / Cursor Pin */}
                      <div className="mt-0.5 shrink-0">
                        {isCurrent ? (
                          <span className="w-4 h-4 rounded-full bg-blue-600 text-white flex items-center justify-center text-[9px] font-bold shadow-xs animate-pulse">
                            ●
                          </span>
                        ) : isPast ? (
                          <span className="w-3.5 h-3.5 rounded-full bg-slate-300 text-slate-700 flex items-center justify-center text-[9px]">
                            ✓
                          </span>
                        ) : (
                          <span className="w-3.5 h-3.5 rounded-full border border-dashed border-slate-400 flex items-center justify-center text-[9px] text-slate-400">
                            ○
                          </span>
                        )}
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between gap-1">
                          <span
                            className={`text-xs truncate ${
                              isCurrent ? 'text-blue-950 font-bold' : 'text-slate-800'
                            }`}
                          >
                            {step.description}
                          </span>
                          <span className="text-[9px] font-mono text-slate-400 shrink-0">
                            {step.timestamp}
                          </span>
                        </div>
                        <div className="flex items-center gap-2 mt-0.5">
                          <span className="text-[9px] font-mono px-1.5 py-0.2 rounded bg-slate-100 text-slate-600 uppercase font-semibold">
                            {step.category}
                          </span>
                          {isCurrent && (
                            <span className="text-[9px] font-bold text-blue-700 font-mono">
                              📍 ACTIVE CURSOR POSITION
                            </span>
                          )}
                          {isPast && (
                            <span className="text-[9px] text-slate-400 hover:text-blue-600">
                              Click to Undo to here
                            </span>
                          )}
                          {isFuture && (
                            <span className="text-[9px] text-slate-400 hover:text-emerald-600">
                              Click to Do / Redo to here
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })
              )}
            </div>

            {/* Dropdown Footer with Shortcut Guide */}
            <div className="p-3 bg-slate-50 border-t border-slate-100 rounded-b-2xl flex items-center justify-between text-[10px] text-slate-500 font-mono">
              <span className="flex items-center gap-1">
                <kbd className="px-1.5 py-0.5 bg-white border border-slate-300 rounded shadow-2xs font-bold text-slate-700">⌘Z</kbd> Undo
              </span>
              <span className="flex items-center gap-1">
                <kbd className="px-1.5 py-0.5 bg-white border border-slate-300 rounded shadow-2xs font-bold text-slate-700">⌘Y</kbd> Do / Redo
              </span>
            </div>
          </div>
        )}
      </div>
    );
  }

  // Floating Action Cursor Pill (Bottom-Right of viewport)
  return (
    <div className="fixed bottom-5 right-5 z-40 select-none">
      {isMinimized ? (
        <button
          type="button"
          onClick={() => setIsMinimized(false)}
          title="Open Do & Undo History Cursor"
          className="p-3 bg-slate-900 hover:bg-slate-800 text-white rounded-full shadow-2xl border border-slate-700 flex items-center justify-center gap-1.5 cursor-pointer transition-transform hover:scale-105"
        >
          <Undo2 className="w-4 h-4 text-amber-400" />
          {undoCount > 0 && (
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          )}
        </button>
      ) : (
        <div className="bg-white/95 backdrop-blur-md rounded-2xl shadow-2xl border border-slate-200/90 p-2 sm:p-2.5 flex items-center gap-2 text-xs font-sans animate-in fade-in slide-in-from-bottom-2">
          {/* Header Title / Tag */}
          <div className="hidden sm:flex items-center gap-1.5 px-2 py-1 bg-slate-100 rounded-lg text-slate-700 font-semibold text-[11px] font-mono">
            <MousePointer className="w-3 h-3 text-blue-600" />
            <span>Action Cursor</span>
          </div>

          {/* Undo Action */}
          <button
            type="button"
            onClick={onUndo}
            disabled={!canUndo}
            title={
              canUndo
                ? `Undo: ${nextUndoDescription || 'Revert last change'} (⌘Z)`
                : 'Nothing to undo'
            }
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl font-bold transition-all cursor-pointer ${
              canUndo
                ? 'bg-blue-50 hover:bg-blue-100 text-blue-900 border border-blue-200 shadow-2xs active:scale-95'
                : 'bg-slate-100 text-slate-400 opacity-50 cursor-not-allowed border border-transparent'
            }`}
          >
            <Undo2 className="w-3.5 h-3.5" />
            <span>Undo</span>
            {undoCount > 0 && (
              <span className="text-[10px] font-mono px-1.5 py-0.2 rounded bg-blue-200 text-blue-900 font-bold">
                {undoCount}
              </span>
            )}
          </button>

          {/* Cursor Step Indicator */}
          <div className="px-2 py-1 text-center font-mono text-[10px] text-slate-500">
            <span className="font-bold text-slate-800">
              {currentCursorIndex + 1}/{Math.max(1, historySteps.length)}
            </span>
          </div>

          {/* Do / Redo Action */}
          <button
            type="button"
            onClick={onRedo}
            disabled={!canRedo}
            title={
              canRedo
                ? `Do / Redo: ${nextRedoDescription || 'Reapply action'} (⌘Y)`
                : 'Nothing to redo'
            }
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl font-bold transition-all cursor-pointer ${
              canRedo
                ? 'bg-emerald-50 hover:bg-emerald-100 text-emerald-900 border border-emerald-200 shadow-2xs active:scale-95'
                : 'bg-slate-100 text-slate-400 opacity-50 cursor-not-allowed border border-transparent'
            }`}
          >
            <Redo2 className="w-3.5 h-3.5" />
            <span>Do</span>
            {redoCount > 0 && (
              <span className="text-[10px] font-mono px-1.5 py-0.2 rounded bg-emerald-200 text-emerald-900 font-bold">
                {redoCount}
              </span>
            )}
          </button>

          {/* Minimize Button */}
          <button
            type="button"
            onClick={() => setIsMinimized(true)}
            title="Minimize Action Cursor Bar"
            className="p-1 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-100 cursor-pointer ml-1"
          >
            <ChevronDown className="w-3.5 h-3.5" />
          </button>
        </div>
      )}
    </div>
  );
};
