import React from 'react';
import { PenLine } from 'lucide-react';
import { cn } from '@/lib/utils';

interface UploadZoneProps {
  isDragOver: boolean;
  hasFile: boolean;
  isAnalyzing: boolean;
  onDragOver: (e: React.DragEvent) => void;
  onDragLeave: () => void;
  onDrop: (e: React.DragEvent) => void;
  onClick: () => void;
  children?: React.ReactNode;
}

export function UploadZone({
  isDragOver,
  hasFile,
  isAnalyzing,
  onDragOver,
  onDragLeave,
  onDrop,
  onClick,
  children,
}: UploadZoneProps) {
  return (
    <div
      onDragOver={onDragOver}
      onDragLeave={onDragLeave}
      onDrop={onDrop}
      onClick={onClick}
      className={cn(
        'relative rounded-lg border-2 border-dashed transition-all duration-200 cursor-pointer',
        hasFile
          ? 'border-rule bg-surface/50 cursor-default'
          : isDragOver
            ? 'border-red-ink bg-red-ink-light scale-[0.995]'
            : 'border-rule hover:border-ink-muted hover:bg-surface/40'
      )}
    >
      {/* Scan line during analysis */}
      {isAnalyzing && (
        <div
          className="absolute left-0 right-0 h-px bg-red-ink/60 animate-scan-line pointer-events-none z-10"
        />
      )}

      {hasFile ? (
        <div className="p-4">
          {children}
        </div>
      ) : (
        <div className="flex flex-col items-center gap-4 py-14 px-6">
          <div
            className={cn(
              'h-12 w-12 rounded-full flex items-center justify-center transition-colors duration-200',
              isDragOver
                ? 'bg-red-ink text-white'
                : 'bg-surface text-ink-muted'
            )}
          >
            <PenLine className="h-5 w-5" />
          </div>
          <div className="text-center space-y-1">
            <p className="text-sm font-medium text-ink">
              Drop your resume PDF here
            </p>
            <p className="text-sm text-ink-muted">
              or click to choose a file
            </p>
          </div>
          <span className="text-[10px] font-mono uppercase tracking-wider text-ink-muted px-2 py-0.5 rounded bg-surface">
            PDF · max 4.5 MB
          </span>
        </div>
      )}
    </div>
  );
}
