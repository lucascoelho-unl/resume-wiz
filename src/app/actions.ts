'use server';

import { mastra } from '@/mastra';

export interface VerifyResumeState {
  feedback?: string;
  error?: string;
}

export async function verifyResumeAction(formData: FormData): Promise<VerifyResumeState> {
  try {
    const file = formData.get('resume') as File | null;
    if (!file) {
      return { error: 'No file provided. Please select a resume PDF.' };
    }

    if (file.type !== 'application/pdf') {
      return { error: 'Invalid file format. Only PDF files are supported.' };
    }

    // Convert file to base64
    const buffer = Buffer.from(await file.arrayBuffer());
    const base64Data = buffer.toString('base64');

    // Get the agent from the registered Mastra instance
    const agent = mastra.getAgentById('resume-verifier');
    if (!agent) {
      return { error: 'Resume verifier agent could not be found.' };
    }

    // Call generate with the base64-encoded PDF and instructions
    const response = await agent.generate([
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
            text: 'Verify this resume and provide detailed feedback following the instructions.',
          },
        ],
      },
    ]);

    if (!response.text) {
      return { error: 'The agent did not return any feedback. Please try again.' };
    }

    return { feedback: response.text };
  } catch (error: any) {
    console.error('Error verifying resume:', error);
    return { error: error.message || 'An unexpected error occurred while reviewing the resume.' };
  }
}
