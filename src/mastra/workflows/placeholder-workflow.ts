import { createStep, createWorkflow } from '@mastra/core/workflows';
import { z } from 'zod';

const placeholderStep = createStep({
  id: 'placeholder-step',
  inputSchema: z.object({
    text: z.string(),
  }),
  outputSchema: z.object({
    result: z.string(),
  }),
  execute: async ({ inputData }) => {
    return { result: `Processed: ${inputData.text}` };
  },
});

export const placeholderWorkflow = createWorkflow({
  id: 'placeholder-workflow',
  inputSchema: z.object({
    text: z.string(),
  }),
  outputSchema: z.object({
    result: z.string(),
  }),
})
  .then(placeholderStep);

placeholderWorkflow.commit();
