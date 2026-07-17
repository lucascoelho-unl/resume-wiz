export function Footer() {
  return (
    <footer className="border-t border-rule py-8 mt-auto">
      <div className="max-w-3xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-3">
        <p className="text-xs text-ink-muted">
          &copy; {new Date().getFullYear()} Resume Wiz · Powered by Mastra &amp; Gemini
        </p>
        <div className="flex gap-5">
          <a
            href="https://mastra.ai/docs"
            target="_blank"
            rel="noreferrer"
            className="text-xs text-ink-muted hover:text-ink transition-colors"
          >
            Mastra Docs
          </a>
          <a
            href="https://nextjs.org/docs"
            target="_blank"
            rel="noreferrer"
            className="text-xs text-ink-muted hover:text-ink transition-colors"
          >
            Next.js Docs
          </a>
        </div>
      </div>
    </footer>
  );
}
