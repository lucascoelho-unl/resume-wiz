import { PenLine } from 'lucide-react';

export function Header() {
  return (
    <header className="border-b border-rule bg-paper/80 backdrop-blur-md sticky top-0 z-50">
      <div className="max-w-3xl mx-auto px-6 h-14 flex items-center justify-between">
        {/* Logo mark */}
        <div className="flex items-center gap-3">
          <div className="h-8 w-8 rounded bg-red-ink flex items-center justify-center">
            <span className="text-white font-serif text-lg leading-none select-none">
              R
            </span>
          </div>
          <span className="font-serif text-xl text-ink tracking-tight">
            Resume Wiz
          </span>
        </div>

        {/* Right side label */}
        <div className="flex items-center gap-1.5 text-ink-muted">
          <PenLine className="h-3.5 w-3.5" />
          <span className="text-[11px] font-mono tracking-wide uppercase">
            AI Review
          </span>
        </div>
      </div>
    </header>
  );
}
