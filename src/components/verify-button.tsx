import { PenLine, Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils';

interface VerifyButtonProps {
  isPending: boolean;
  disabled?: boolean;
}

export function VerifyButton({ isPending, disabled }: VerifyButtonProps) {
  return (
    <button
      type="submit"
      disabled={isPending || disabled}
      className={cn(
        'w-full h-12 rounded-lg font-medium text-sm transition-all duration-200',
        'flex items-center justify-center gap-2',
        'bg-red-ink text-white',
        'hover:bg-red-ink-hover',
        'active:scale-[0.99]',
        'disabled:opacity-50 disabled:cursor-not-allowed disabled:active:scale-100',
        'shadow-sm hover:shadow-md'
      )}
    >
      {isPending ? (
        <>
          <Loader2 className="h-4 w-4 animate-spin" />
          Reading through it…
        </>
      ) : (
        <>
          <PenLine className="h-4 w-4" />
          Review my resume
        </>
      )}
    </button>
  );
}
