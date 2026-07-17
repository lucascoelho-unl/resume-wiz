import ReactMarkdown from 'react-markdown';
import { RotateCcw } from 'lucide-react';
import { FeedbackSkeleton } from './feedback-skeleton';

interface FeedbackPanelProps {
  feedback: string | null;
  isPending: boolean;
  onReset: () => void;
}

export function FeedbackPanel({ feedback, isPending, onReset }: FeedbackPanelProps) {
  if (!isPending && !feedback) return null;

  return (
    <div className="animate-fade-in-up">
      <div className="rounded-lg border border-rule overflow-hidden shadow-sm bg-paper">
        {/* Panel header */}
        <div className="px-5 py-3 bg-surface/60 border-b border-rule flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <span className="h-2 w-2 rounded-full bg-red-ink" />
            <span className="font-serif text-base text-ink">
              Editor&rsquo;s Notes
            </span>
          </div>
          {feedback && (
            <button
              onClick={onReset}
              className="flex items-center gap-1.5 px-3 py-1 text-xs font-medium rounded bg-paper border border-rule hover:bg-surface-hover text-ink-soft hover:text-ink transition-colors"
            >
              <RotateCcw className="h-3 w-3" />
              Review another
            </button>
          )}
        </div>

        {/* Content area with ruled paper */}
        <div className="ruled-paper-with-margin">
          <div className="px-6 py-6 pl-12 md:px-8 md:pl-14">
            {isPending ? (
              <FeedbackSkeleton />
            ) : (
              <div className="editor-prose text-sm md:text-[15px]">
                <ReactMarkdown
                  components={{
                    h3: ({ children, ...props }) => (
                      <h3 {...props}>{children}</h3>
                    ),
                    ul: ({ children, ...props }) => (
                      <ul {...props}>{children}</ul>
                    ),
                    ol: ({ children, ...props }) => (
                      <ol {...props}>{children}</ol>
                    ),
                    li: ({ children, ...props }) => (
                      <li {...props}>{children}</li>
                    ),
                    p: ({ children, ...props }) => (
                      <p {...props}>{children}</p>
                    ),
                    strong: ({ children, ...props }) => (
                      <strong {...props}>{children}</strong>
                    ),
                  }}
                >
                  {feedback ?? ''}
                </ReactMarkdown>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
