import { AlertCircle } from 'lucide-react';

interface ErrorAlertProps {
  message: string;
}

export function ErrorAlert({ message }: ErrorAlertProps) {
  return (
    <div className="flex items-start gap-3 p-4 bg-red-ink-light border border-red-ink/15 rounded-lg animate-fade-in">
      <AlertCircle className="h-5 w-5 text-red-ink flex-shrink-0 mt-0.5" />
      <p className="text-sm text-red-ink leading-relaxed">
        {message}
      </p>
    </div>
  );
}
