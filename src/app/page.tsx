'use client';

import React, { useState, useTransition, useRef } from 'react';
import ReactMarkdown from 'react-markdown';
import { 
  Upload, 
  FileText, 
  X, 
  AlertCircle, 
  Sparkles, 
  CheckCircle, 
  RefreshCw, 
  Eye,
  FileCheck
} from 'lucide-react';
import { verifyResumeAction } from './actions';

export default function Home() {
  const [file, setFile] = useState<File | null>(null);
  const [isDragOver, setIsDragOver] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = () => {
    setIsDragOver(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    
    const files = e.dataTransfer.files;
    if (files && files.length > 0) {
      const selectedFile = files[0];
      if (selectedFile.type === 'application/pdf') {
        setFile(selectedFile);
        setError(null);
        setFeedback(null);
      } else {
        setError('Only PDF files are supported.');
      }
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      const selectedFile = files[0];
      if (selectedFile.type === 'application/pdf') {
        setFile(selectedFile);
        setError(null);
        setFeedback(null);
      } else {
        setError('Only PDF files are supported.');
      }
    }
  };

  const handleRemoveFile = () => {
    setFile(null);
    setFeedback(null);
    setError(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleVerify = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!file) return;

    setError(null);
    setFeedback(null);

    const formData = new FormData();
    formData.append('resume', file);

    startTransition(async () => {
      const res = await verifyResumeAction(formData);
      if (res.error) {
        setError(res.error);
      } else if (res.feedback) {
        setFeedback(res.feedback);
      }
    });
  };

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 flex flex-col justify-between selection:bg-teal-500 selection:text-black relative overflow-x-hidden">
      {/* Background radial gradients for ambient glow */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-teal-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/3 right-1/4 w-[600px] h-[600px] bg-emerald-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 left-1/3 w-[450px] h-[450px] bg-cyan-500/5 rounded-full blur-3xl pointer-events-none" />

      {/* Header */}
      <header className="border-b border-zinc-900 bg-zinc-950/60 backdrop-blur-xl sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="h-9 w-9 rounded-xl bg-gradient-to-tr from-teal-500 to-emerald-500 flex items-center justify-center text-zinc-950 font-bold shadow-lg shadow-teal-500/20">
              <Sparkles className="h-5 w-5 text-zinc-950" />
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-teal-400 via-emerald-400 to-cyan-400 bg-clip-text text-transparent tracking-tight">
              Resume Wiz
            </span>
            <span className="text-[10px] px-2 py-0.5 rounded-full bg-zinc-900 text-teal-400 font-semibold border border-teal-500/20 uppercase tracking-wider">
              Agentic v1.0
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span className="text-xs text-zinc-400 font-medium">Agent Active</span>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-5xl mx-auto w-full px-6 py-12 flex-1 flex flex-col items-center relative z-10">
        <div className="space-y-4 text-center mb-12 max-w-3xl">
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-white leading-tight">
            Optimize Your Resume with{" "}
            <span className="bg-gradient-to-r from-teal-400 via-emerald-400 to-cyan-400 bg-clip-text text-transparent">
              AI Recruiter Intelligence
            </span>
          </h1>
          <p className="text-base md:text-lg text-zinc-400 leading-relaxed">
            Upload your resume in PDF format. Our agent will analyze both the layout and wording, providing constructive suggestions to help you stand out.
          </p>
        </div>

        {/* Action Panel */}
        <div className="w-full grid grid-cols-1 gap-8 items-start">
          {/* Form Side */}
          <div className="w-full max-w-2xl mx-auto">
            <form onSubmit={handleVerify} className="space-y-6">
              {/* Drag and Drop Zone */}
              <div
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
                onClick={() => !file && fileInputRef.current?.click()}
                className={`relative group rounded-2xl border-2 border-dashed p-10 text-center cursor-pointer transition-all duration-300 backdrop-blur-sm ${
                  file 
                    ? 'border-emerald-500/30 bg-emerald-500/[0.02]' 
                    : isDragOver
                      ? 'border-teal-400 bg-teal-500/10 scale-[0.99] shadow-lg shadow-teal-500/5'
                      : 'border-zinc-800 bg-zinc-900/20 hover:border-zinc-700 hover:bg-zinc-900/30'
                }`}
              >
                {/* PDF Scanning Laser Effect */}
                {isPending && (
                  <div className="absolute left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-teal-400 to-transparent animate-pulse" 
                       style={{
                         animation: 'scan 2s linear infinite',
                         top: '0%'
                       }} 
                  />
                )}

                <input
                  type="file"
                  name="resume"
                  ref={fileInputRef}
                  onChange={handleFileChange}
                  accept="application/pdf"
                  className="hidden"
                />

                {!file ? (
                  <div className="flex flex-col items-center space-y-4 py-4">
                    <div className="p-4 rounded-full bg-zinc-900 border border-zinc-800 group-hover:border-teal-500/30 group-hover:text-teal-400 transition-all duration-300">
                      <Upload className="h-8 w-8 text-zinc-400 group-hover:text-teal-400 group-hover:scale-110 transition-all" />
                    </div>
                    <div className="space-y-1">
                      <p className="text-base font-semibold text-zinc-200">
                        Drag and drop your resume PDF here
                      </p>
                      <p className="text-sm text-zinc-500">
                        or click to browse from your device
                      </p>
                    </div>
                    <span className="text-[10px] px-2.5 py-1 rounded bg-zinc-900 border border-zinc-800 text-zinc-400 font-medium uppercase tracking-wider">
                      PDF Limit: 4.5 MB
                    </span>
                  </div>
                ) : (
                  <div className="flex items-center justify-between p-4 bg-zinc-900/60 rounded-xl border border-zinc-800">
                    <div className="flex items-center gap-3.5 min-w-0">
                      <div className="p-3 rounded-lg bg-emerald-500/10 text-emerald-400 flex-shrink-0">
                        <FileCheck className="h-6 w-6" />
                      </div>
                      <div className="text-left min-w-0">
                        <p className="text-sm font-semibold text-zinc-100 truncate pr-4">
                          {file.name}
                        </p>
                        <p className="text-xs text-zinc-400 font-medium">
                          {formatFileSize(file.size)}
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleRemoveFile();
                      }}
                      className="p-1.5 rounded-lg hover:bg-zinc-800 text-zinc-400 hover:text-zinc-200 transition-colors"
                      title="Remove file"
                    >
                      <X className="h-5 w-5" />
                    </button>
                  </div>
                )}
              </div>

              {/* Error Alert */}
              {error && (
                <div className="flex items-start gap-3 p-4 bg-rose-500/10 border border-rose-500/20 text-rose-300 rounded-xl text-sm animate-in fade-in slide-in-from-top-1 duration-200">
                  <AlertCircle className="h-5 w-5 text-rose-400 flex-shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold">Review Failed:</span> {error}
                  </div>
                </div>
              )}

              {/* Submit Button */}
              {file && !feedback && (
                <button
                  type="submit"
                  disabled={isPending}
                  className="w-full h-12 rounded-xl bg-gradient-to-r from-teal-500 to-emerald-500 hover:from-teal-400 hover:to-emerald-400 text-zinc-950 font-bold transition-all duration-300 shadow-lg shadow-teal-500/10 disabled:opacity-50 disabled:cursor-not-allowed hover:shadow-teal-500/20 flex items-center justify-center gap-2"
                >
                  {isPending ? (
                    <>
                      <RefreshCw className="h-5 w-5 animate-spin" />
                      Analyzing Layout & Content...
                    </>
                  ) : (
                    <>
                      <Sparkles className="h-5 w-5" />
                      Verify Resume
                    </>
                  )}
                </button>
              )}
            </form>
          </div>

          {/* Feedback Display Side */}
          {(isPending || feedback) && (
            <div className="w-full max-w-4xl mx-auto mt-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <div className="rounded-2xl border border-zinc-800/80 bg-zinc-900/30 backdrop-blur-md overflow-hidden shadow-2xl">
                <div className="px-6 py-4 bg-zinc-900/60 border-b border-zinc-800 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <FileText className="h-5 w-5 text-teal-400" />
                    <span className="font-semibold text-zinc-200">Agent Feedback & Report</span>
                  </div>
                  {feedback && (
                    <button
                      onClick={handleRemoveFile}
                      className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-300 hover:text-zinc-100 transition-colors"
                    >
                      <RefreshCw className="h-3.5 w-3.5" />
                      Scan Another
                    </button>
                  )}
                </div>

                <div className="p-6 md:p-8">
                  {isPending ? (
                    <div className="space-y-6 py-4">
                      {/* Loading skeleton */}
                      <div className="flex items-center gap-3">
                        <div className="h-5 w-5 rounded-full bg-zinc-800 animate-pulse" />
                        <div className="h-4 w-40 bg-zinc-800 rounded animate-pulse" />
                      </div>
                      <div className="space-y-3">
                        <div className="h-3 w-full bg-zinc-800/60 rounded animate-pulse" />
                        <div className="h-3 w-[92%] bg-zinc-800/60 rounded animate-pulse" />
                        <div className="h-3 w-[95%] bg-zinc-800/60 rounded animate-pulse" />
                        <div className="h-3 w-[88%] bg-zinc-800/60 rounded animate-pulse" />
                      </div>
                      <div className="h-px bg-zinc-800" />
                      <div className="space-y-3">
                        <div className="h-3 w-[45%] bg-zinc-800 rounded animate-pulse" />
                        <div className="h-3 w-[90%] bg-zinc-800/60 rounded animate-pulse" />
                        <div className="h-3 w-[85%] bg-zinc-800/60 rounded animate-pulse" />
                      </div>
                    </div>
                  ) : (
                    <div className="prose prose-invert max-w-none prose-headings:text-zinc-100 prose-headings:font-bold prose-p:text-zinc-300 prose-p:leading-relaxed prose-li:text-zinc-300 prose-strong:text-zinc-100 prose-code:text-teal-400 prose-code:bg-zinc-950 prose-code:px-1.5 prose-code:py-0.5 prose-code:rounded prose-code:before:content-none prose-code:after:content-none border-zinc-800 text-sm md:text-base">
                      <ReactMarkdown
                        components={{
                          h3: ({ node, ...props }) => (
                            <h3 className="text-lg md:text-xl font-bold mt-8 mb-4 border-b border-zinc-800 pb-2 text-zinc-100 flex items-center gap-2 first:mt-0" {...props} />
                          ),
                          ul: ({ node, ...props }) => (
                            <ul className="list-disc pl-5 space-y-2 mb-6" {...props} />
                          ),
                          ol: ({ node, ...props }) => (
                            <ol className="list-decimal pl-5 space-y-2 mb-6" {...props} />
                          ),
                          li: ({ node, ...props }) => (
                            <li className="text-zinc-300" {...props} />
                          ),
                          p: ({ node, ...props }) => (
                            <p className="mb-4 leading-relaxed text-zinc-300" {...props} />
                          ),
                          strong: ({ node, ...props }) => (
                            <strong className="font-semibold text-white" {...props} />
                          ),
                        }}
                      >
                        {feedback}
                      </ReactMarkdown>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </main>

      {/* CSS Animation injection */}
      <style jsx global>{`
        @keyframes scan {
          0% {
            top: 0%;
            opacity: 0;
          }
          10% {
            opacity: 1;
          }
          90% {
            opacity: 1;
          }
          100% {
            top: 100%;
            opacity: 0;
          }
        }
      `}</style>

      {/* Footer */}
      <footer className="border-t border-zinc-900 bg-zinc-950/30 py-8 relative z-10 mt-16">
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-zinc-500">
            &copy; {new Date().getFullYear()} Resume Wiz. Powered by Mastra & Gemini.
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
