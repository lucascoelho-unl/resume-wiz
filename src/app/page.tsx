'use client';

import React, { useState, useTransition, useRef } from 'react';
import { Header } from '@/components/header';
import { Hero } from '@/components/hero';
import { UploadZone } from '@/components/upload-zone';
import { FilePreview } from '@/components/file-preview';
import { VerifyButton } from '@/components/verify-button';
import { ErrorAlert } from '@/components/error-alert';
import { FeedbackPanel } from '@/components/feedback-panel';
import { Footer } from '@/components/footer';
import { analyzeResumeAction, type AnalyzeResumeState } from './actions';

export default function Home() {
  const [file, setFile] = useState<File | null>(null);
  const [jobDescription, setJobDescription] = useState('');
  const [isDragOver, setIsDragOver] = useState(false);
  const [result, setResult] = useState<AnalyzeResumeState | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = () => setIsDragOver(false);

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    const dropped = e.dataTransfer.files?.[0];
    if (dropped?.type === 'application/pdf') {
      setFile(dropped);
      setError(null);
      setResult(null);
    } else {
      setError('Only PDF files are supported.');
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = e.target.files?.[0];
    if (selected?.type === 'application/pdf') {
      setFile(selected);
      setError(null);
      setResult(null);
    } else {
      setError('Only PDF files are supported.');
    }
  };

  const handleReset = () => {
    setFile(null);
    setJobDescription('');
    setResult(null);
    setError(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleVerify = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!file) return;
    setError(null);
    setResult(null);

    const formData = new FormData();
    formData.append('resume', file);
    if (jobDescription.trim()) {
      formData.append('jobDescription', jobDescription.trim());
    }

    startTransition(async () => {
      const res = await analyzeResumeAction(formData);
      if (res.error) setError(res.error);
      else setResult(res);
    });
  };

  const hasResult = !!(result?.rewrittenResume);

  return (
    <div className="min-h-screen flex flex-col bg-paper">
      <Header />

      <main className="flex-1 w-full max-w-2xl mx-auto px-6 pb-16">
        <Hero />

        <form onSubmit={handleVerify} className="space-y-4">
          {/* Hidden file input */}
          <input
            type="file"
            name="resume"
            ref={fileInputRef}
            onChange={handleFileChange}
            accept="application/pdf"
            className="hidden"
          />

          {/* Upload zone */}
          <UploadZone
            isDragOver={isDragOver}
            hasFile={!!file}
            isAnalyzing={isPending}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            onClick={() => !file && fileInputRef.current?.click()}
          >
            {file && (
              <FilePreview file={file} onRemove={handleReset} />
            )}
          </UploadZone>

          {/* Job Description textarea (optional) */}
          {file && !hasResult && (
            <div className="animate-fade-in space-y-1.5">
              <label
                htmlFor="jd-input"
                className="block text-xs font-medium text-ink-soft tracking-wide uppercase"
              >
                Job Description <span className="text-ink-muted font-normal normal-case tracking-normal">(optional — paste for tailored analysis)</span>
              </label>
              <textarea
                id="jd-input"
                name="jobDescription"
                value={jobDescription}
                onChange={(e) => setJobDescription(e.target.value)}
                placeholder="Paste the job description here for targeted analysis…"
                rows={4}
                disabled={isPending}
                className="w-full rounded-lg border border-rule bg-paper px-4 py-3 text-sm text-ink placeholder:text-ink-muted resize-y focus:outline-none focus:ring-2 focus:ring-red-ink/20 focus:border-red-ink/40 transition-all disabled:opacity-50"
              />
            </div>
          )}

          {/* Error */}
          {error && <ErrorAlert message={error} />}

          {/* Submit button */}
          {file && !hasResult && (
            <VerifyButton isPending={isPending} />
          )}
        </form>

        {/* Feedback results */}
        <div className="mt-8">
          <FeedbackPanel
            result={result}
            isPending={isPending}
            onReset={handleReset}
          />
        </div>
      </main>

      <Footer />
    </div>
  );
}
