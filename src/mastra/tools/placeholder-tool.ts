import { createTool } from '@mastra/core/tools';
import { z } from 'zod';

export const placeholderTool = createTool({
  id: 'placeholder-tool',
  description: 'A simple placeholder tool that returns a greeting.',
  inputSchema: z.object({
    name: z.string().describe('The name of the user'),
  }),
  outputSchema: z.object({
    greeting: z.string(),
  }),
  execute: async ({ name }) => {
    return {
      greeting: `Hello, ${name}! This is a placeholder tool.`,
    };
  },
});
