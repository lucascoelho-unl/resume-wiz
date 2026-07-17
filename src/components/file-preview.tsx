import { FileText, X } from 'lucide-react';
import { formatFileSize } from '@/lib/utils';

interface FilePreviewProps {
  file: File;
  onRemove: () => void;
}

export function FilePreview({ file, onRemove }: FilePreviewProps) {
  return (
    <div className="flex items-center justify-between gap-3 bg-paper rounded-md border border-rule px-4 py-3">
      <div className="flex items-center gap-3 min-w-0">
        <div className="flex-shrink-0 h-9 w-9 rounded bg-red-ink-light flex items-center justify-center">
          <FileText className="h-4 w-4 text-red-ink" />
        </div>
        <div className="min-w-0">
          <p className="text-sm font-medium text-ink truncate">
            {file.name}
          </p>
          <p className="text-xs text-ink-muted font-mono">
            {formatFileSize(file.size)}
          </p>
        </div>
      </div>
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onRemove();
        }}
        className="flex-shrink-0 p-1.5 rounded hover:bg-surface text-ink-muted hover:text-ink transition-colors"
        aria-label="Remove file"
      >
        <X className="h-4 w-4" />
      </button>
    </div>
  );
}
