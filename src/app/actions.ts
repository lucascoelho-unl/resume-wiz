'use server';

import { mastra } from '@/mastra';

export interface AnalyzeResumeState {
  recruiterAnalysis?: {
    matchScore: number;
    missingKeywords: string[];
    redFlags: string[];
  };
  hiringManagerAnalysis?: {
    skipZones: Array<{ section: string; reason: string }>;
    impactDeficits: Array<{ bulletPoint: string; issue: string }>;
    hookAssessment: { effective: boolean; reason: string };
  };
  atsAnalysis?: {
    parsingErrors: string[];
    autoRejectionTriggers: string[];
    contextualKeywordFailures: Array<{ keyword: string; issue: string }>;
    algorithmicRecommendations: Array<{ original: string; suggested: string }>;
  };
  rewrittenResume?: string;
  validation?: {
    passesReview: boolean;
    keywordCoverage: number;
    remainingIssues: string[];
    overallAssessment: string;
  };
  error?: string;
}

export async function analyzeResumeAction(formData: FormData): Promise<AnalyzeResumeState> {
  try {
    const file = formData.get('resume') as File | null;
    if (!file) {
      return { error: 'No file provided. Please select a resume PDF.' };
    }

    if (file.type !== 'application/pdf') {
      return { error: 'Invalid file format. Only PDF files are supported.' };
    }

    // Job description is optional
    const jobDescription = (formData.get('jobDescription') as string) || undefined;

    // Convert file to base64 for text extraction
    const buffer = Buffer.from(await file.arrayBuffer());
    const base64Data = buffer.toString('base64');

    // Use a lightweight agent to extract text from the PDF
    // We create a one-off extraction since the workflow works with text
    const extractionAgent = mastra.getAgent('seniorRecruiterAgent');
    const extractionResponse = await extractionAgent.generate([
      {
        role: 'user',
        content: [
          {
            type: 'file',
            data: base64Data,
            mimeType: 'application/pdf',
          },
          {
            type: 'text',
            text: 'Extract ALL text content from this PDF resume exactly as written. Preserve the structure (sections, bullet points, dates). Output ONLY the extracted text, nothing else — no commentary, no analysis.',
          },
        ],
      },
    ]);

    const resumeText = extractionResponse.text;
    if (!resumeText) {
      return { error: 'Failed to extract text from the PDF. Please ensure the file contains readable text.' };
    }

    // Get the workflow and run it
    const workflow = mastra.getWorkflow('resumeAnalysisWorkflow');
    const run = await workflow.createRun();

    const result = await run.start({
      inputData: {
        resumeText,
        jobDescription,
      },
    });

    if (result.status === 'success') {
      return {
        recruiterAnalysis: result.result.recruiterAnalysis,
        hiringManagerAnalysis: result.result.hiringManagerAnalysis,
        atsAnalysis: result.result.atsAnalysis,
        rewrittenResume: result.result.rewrittenResume,
        validation: result.result.validation,
      };
    }

    if (result.status === 'failed') {
      console.error('Workflow failed:', result.error);
      return { error: `Analysis workflow failed: ${result.error.message}` };
    }

    return { error: `Unexpected workflow status: ${result.status}` };
  } catch (error: any) {
    console.error('Error analyzing resume:', error);
    return { error: error.message || 'An unexpected error occurred while analyzing the resume.' };
  }
}
