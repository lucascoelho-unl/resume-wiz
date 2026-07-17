import { Agent } from '@mastra/core/agent';

export const placeholderAgent = new Agent({
  id: 'placeholder-agent',
  name: 'Placeholder Agent',
  instructions: 'You are a helpful assistant. Provide concise answers.',
  model: 'google/gemini-2.5-flash',
});
