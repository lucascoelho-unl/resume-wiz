import React from 'react';

export default function Home() {
  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 flex flex-col justify-between selection:bg-teal-500 selection:text-black">
      {/* Decorative top gradient */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[400px] bg-gradient-to-b from-teal-500/10 via-transparent to-transparent pointer-events-none blur-3xl" />

      {/* Header */}
      <header className="border-b border-zinc-900 bg-zinc-950/50 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-xl font-bold bg-gradient-to-r from-teal-400 to-emerald-400 bg-clip-text text-transparent">
              Resume Wiz
            </span>
            <span className="text-xs px-2 py-0.5 rounded-full bg-zinc-900 text-zinc-400 border border-zinc-800">
              Skeleton
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span className="text-xs text-zinc-400 font-medium">Ready</span>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-6 py-20 flex-1 flex flex-col justify-center relative z-10">
        <div className="space-y-6 text-center mb-16">
          <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight text-white">
            Clean Slate.{" "}
            <span className="bg-gradient-to-r from-teal-400 via-emerald-400 to-cyan-400 bg-clip-text text-transparent">
              Unlimited Potential.
            </span>
          </h1>
          <p className="text-lg md:text-xl text-zinc-400 max-w-2xl mx-auto leading-relaxed">
            Welcome to the skeleton template of <strong>Resume Wiz</strong>. The weather examples and template files have been cleaned up. You now have a clean foundation powered by <strong>Mastra</strong> and <strong>Next.js</strong>.
          </p>
        </div>

        {/* Primitive Modules Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Agent Card */}
          <div className="group relative rounded-2xl border border-zinc-900 bg-zinc-900/20 p-6 backdrop-blur-sm transition-all hover:border-teal-500/30 hover:bg-zinc-900/40">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 rounded-lg bg-teal-500/10 text-teal-400">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 8V4H8"/><rect width="16" height="12" x="4" y="8" rx="2"/><path d="M2 14h2"/><path d="M20 14h2"/><path d="M15 13v2"/><path d="M9 13v2"/></svg>
              </div>
              <h2 className="text-lg font-semibold text-white">Agent</h2>
            </div>
            <p className="text-sm text-zinc-400 mb-4 leading-relaxed">
              A placeholder agent configured with Google Gemini 2.5 Flash to act as your AI core.
            </p>
            <div className="text-xs font-mono text-zinc-500 bg-zinc-950 p-2.5 rounded border border-zinc-900 overflow-x-auto">
              src/mastra/agents/placeholder-agent.ts
            </div>
          </div>

          {/* Tool Card */}
          <div className="group relative rounded-2xl border border-zinc-900 bg-zinc-900/20 p-6 backdrop-blur-sm transition-all hover:border-teal-500/30 hover:bg-zinc-900/40">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-400">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>
              </div>
              <h2 className="text-lg font-semibold text-white">Tool</h2>
            </div>
            <p className="text-sm text-zinc-400 mb-4 leading-relaxed">
              A standard tool interface to let your agent interact with external systems and custom APIs.
            </p>
            <div className="text-xs font-mono text-zinc-500 bg-zinc-950 p-2.5 rounded border border-zinc-900 overflow-x-auto">
              src/mastra/tools/placeholder-tool.ts
            </div>
          </div>

          {/* Workflow Card */}
          <div className="group relative rounded-2xl border border-zinc-900 bg-zinc-900/20 p-6 backdrop-blur-sm transition-all hover:border-teal-500/30 hover:bg-zinc-900/40">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 rounded-lg bg-cyan-500/10 text-cyan-400">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 12a10 10 0 1 1-10-10H20v8h-8"/><path d="M20 2v6"/></svg>
              </div>
              <h2 className="text-lg font-semibold text-white">Workflow</h2>
            </div>
            <p className="text-sm text-zinc-400 mb-4 leading-relaxed">
              A simple single-step workflow ready to orchestrate multi-step LLM operations.
            </p>
            <div className="text-xs font-mono text-zinc-500 bg-zinc-950 p-2.5 rounded border border-zinc-900 overflow-x-auto">
              src/mastra/workflows/placeholder-workflow.ts
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-zinc-900 bg-zinc-950/30 py-8">
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-zinc-500">
            &copy; {new Date().getFullYear()} Resume Wiz. Built with Mastra and Next.js.
          </p>
          <div className="flex gap-6">
            <a href="https://mastra.ai/docs" target="_blank" rel="noreferrer" className="text-xs text-zinc-500 hover:text-zinc-300 transition-colors">
              Mastra Docs
            </a>
            <a href="https://nextjs.org/docs" target="_blank" rel="noreferrer" className="text-xs text-zinc-500 hover:text-zinc-300 transition-colors">
              Next.js Docs
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
