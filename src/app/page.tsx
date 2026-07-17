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

  const handleDragLeave = () => setIsDragOver(false);

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    const dropped = e.dataTransfer.files?.[0];
    if (dropped?.type === 'application/pdf') {
      setFile(dropped);
      setError(null);
      setFeedback(null);
    } else {
      setError('Only PDF files are supported.');
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = e.target.files?.[0];
    if (selected?.type === 'application/pdf') {
      setFile(selected);
      setError(null);
      setFeedback(null);
    } else {
      setError('Only PDF files are supported.');
    }
  };

  const handleReset = () => {
    setFile(null);
    setFeedback(null);
    setError(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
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
      if (res.error) setError(res.error);
      else if (res.feedback) setFeedback(res.feedback);
    });
  };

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

          {/* Error */}
          {error && <ErrorAlert message={error} />}

          {/* Submit button */}
          {file && !feedback && (
            <VerifyButton isPending={isPending} />
          )}
        </form>

        {/* Feedback results */}
        <div className="mt-8">
          <FeedbackPanel
            feedback={feedback}
            isPending={isPending}
            onReset={handleReset}
          />
        </div>
      </main>

      <Footer />
    </div>
  );
}
