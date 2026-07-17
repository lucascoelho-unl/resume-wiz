import { createWorkflow, createStep } from '@mastra/core/workflows';
import { z } from 'zod';

// ---------------------------------------------------------------------------
// Zod Schemas
// ---------------------------------------------------------------------------

const recruiterOutputSchema = z.object({
  matchScore: z.number(),
  missingKeywords: z.array(z.string()),
  redFlags: z.array(z.string()),
});

const hiringManagerOutputSchema = z.object({
  skipZones: z.array(z.object({ section: z.string(), reason: z.string() })),
  impactDeficits: z.array(z.object({ bulletPoint: z.string(), issue: z.string() })),
  hookAssessment: z.object({ effective: z.boolean(), reason: z.string() }),
});

const atsOutputSchema = z.object({
  parsingErrors: z.array(z.string()),
  autoRejectionTriggers: z.array(z.string()),
  contextualKeywordFailures: z.array(z.object({ keyword: z.string(), issue: z.string() })),
  algorithmicRecommendations: z.array(z.object({ original: z.string(), suggested: z.string() })),
});

const validatorOutputSchema = z.object({
  passesReview: z.boolean(),
  keywordCoverage: z.number(),
  remainingIssues: z.array(z.string()),
  overallAssessment: z.string(),
});

// The shared input that every parallel critic step receives
const workflowInputSchema = z.object({
  resumeText: z.string(),
  jobDescription: z.string().optional(),
});

// Final workflow output
const workflowOutputSchema = z.object({
  recruiterAnalysis: recruiterOutputSchema,
  hiringManagerAnalysis: hiringManagerOutputSchema,
  atsAnalysis: atsOutputSchema,
  rewrittenResume: z.string(),
  validation: validatorOutputSchema,
});

// ---------------------------------------------------------------------------
// Helper: build the prompt for each critic agent
// ---------------------------------------------------------------------------

function buildCriticPrompt(resumeText: string, jobDescription?: string): string {
  const jdSection = jobDescription
    ? `\n\n## Job Description:\n${jobDescription}`
    : '\n\n(No job description provided — evaluate generically for the candidate\'s apparent target role.)';

  const today = new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });

  return `**Today's date: ${today}** — use this to correctly interpret all dates on the resume (e.g., "Present", ongoing roles, recent positions).\n\n## Resume:\n${resumeText}${jdSection}`;
}

// ---------------------------------------------------------------------------
// Step 1a: Senior Recruiter (parallel)
// ---------------------------------------------------------------------------

const recruiterStep = createStep({
  id: 'senior-recruiter-step',
  inputSchema: workflowInputSchema,
  outputSchema: recruiterOutputSchema,
  execute: async ({ inputData, mastra }) => {
    const agent = mastra.getAgent('seniorRecruiterAgent');
    const prompt = buildCriticPrompt(inputData.resumeText, inputData.jobDescription);

    const response = await agent.generate(prompt, {
      structuredOutput: {
        schema: recruiterOutputSchema,
      },
    });

    return response.object;
  },
});

// ---------------------------------------------------------------------------
// Step 1b: Hiring Manager (parallel)
// ---------------------------------------------------------------------------

const hiringManagerStep = createStep({
  id: 'hiring-manager-step',
  inputSchema: workflowInputSchema,
  outputSchema: hiringManagerOutputSchema,
  execute: async ({ inputData, mastra }) => {
    const agent = mastra.getAgent('hiringManagerAgent');
    const prompt = buildCriticPrompt(inputData.resumeText, inputData.jobDescription);

    const response = await agent.generate(prompt, {
      structuredOutput: {
        schema: hiringManagerOutputSchema,
      },
    });

    return response.object;
  },
});

// ---------------------------------------------------------------------------
// Step 1c: ATS Screener (parallel)
// ---------------------------------------------------------------------------

const atsScreenerStep = createStep({
  id: 'ats-screener-step',
  inputSchema: workflowInputSchema,
  outputSchema: atsOutputSchema,
  execute: async ({ inputData, mastra }) => {
    const agent = mastra.getAgent('atsScreenerAgent');
    const prompt = buildCriticPrompt(inputData.resumeText, inputData.jobDescription);

    const response = await agent.generate(prompt, {
      structuredOutput: {
        schema: atsOutputSchema,
      },
    });

    return response.object;
  },
});

// ---------------------------------------------------------------------------
// Step 2: Master Rewriter
// ---------------------------------------------------------------------------

const rewriterInputSchema = z.object({
  resumeText: z.string(),
  jobDescription: z.string().optional(),
  unifiedCritique: z.string(),
});

const rewriterOutputSchema = z.object({
  rewrittenResume: z.string(),
});

const rewriterStep = createStep({
  id: 'master-rewriter-step',
  inputSchema: rewriterInputSchema,
  outputSchema: rewriterOutputSchema,
  execute: async ({ inputData, mastra }) => {
    const agent = mastra.getAgent('masterRewriterAgent');

    const jdContext = inputData.jobDescription
      ? `\n\n## Target Job Description:\n${inputData.jobDescription}`
      : '';

    const prompt = `## Original Resume:\n${inputData.resumeText}${jdContext}\n\n## Compiled Critiques from Expert Reviewers:\n${inputData.unifiedCritique}\n\nRewrite the Experience and Projects sections following your instructions. Resolve ALL critiques listed above.`;

    const response = await agent.generate(prompt);

    return {
      rewrittenResume: response.text,
    };
  },
});

// ---------------------------------------------------------------------------
// Step 3: Validator
// ---------------------------------------------------------------------------

const validatorInputSchema = z.object({
  rewrittenResume: z.string(),
  jobDescription: z.string().optional(),
});

const validatorStep = createStep({
  id: 'resume-validator-step',
  inputSchema: validatorInputSchema,
  outputSchema: validatorOutputSchema,
  execute: async ({ inputData, mastra }) => {
    const agent = mastra.getAgent('resumeValidatorAgent');

    const jdContext = inputData.jobDescription
      ? `\n\n## Original Job Description:\n${inputData.jobDescription}`
      : '';

    const prompt = `## Rewritten Resume Sections:\n${inputData.rewrittenResume}${jdContext}\n\nValidate the quality of this rewritten resume following your instructions.`;

    const response = await agent.generate(prompt, {
      structuredOutput: {
        schema: validatorOutputSchema,
      },
    });

    return response.object;
  },
});

// ---------------------------------------------------------------------------
// Workflow: Fan-Out / Fan-In Resume Analysis
// ---------------------------------------------------------------------------

export const resumeAnalysisWorkflow = createWorkflow({
  id: 'resume-analysis',
  inputSchema: workflowInputSchema,
  outputSchema: workflowOutputSchema,
})
  // Fan-Out: run all 3 critics in parallel
  .parallel([recruiterStep, hiringManagerStep, atsScreenerStep])

  // Fan-In: synthesize the 3 critiques + pass through original data for the rewriter
  .map(async ({ inputData, getInitData }) => {
    const recruiterResult = inputData['senior-recruiter-step'];
    const hiringManagerResult = inputData['hiring-manager-step'];
    const atsResult = inputData['ats-screener-step'];
    const initData = getInitData<z.infer<typeof workflowInputSchema>>();

    // Compile a unified critique document for the rewriter
    const unifiedCritique = `### Senior Recruiter Analysis
- Match Score: ${recruiterResult.matchScore}/100
- Missing Keywords: ${recruiterResult.missingKeywords.join(', ')}
- Red Flags:
${recruiterResult.redFlags.map((f: string) => `  - ${f}`).join('\n')}

### Hiring Manager Analysis
- Skip Zones:
${hiringManagerResult.skipZones.map((z: { section: string; reason: string }) => `  - "${z.section}" — ${z.reason}`).join('\n')}
- Impact Deficits:
${hiringManagerResult.impactDeficits.map((d: { bulletPoint: string; issue: string }) => `  - "${d.bulletPoint}" — ${d.issue}`).join('\n')}
- Hook Assessment: ${hiringManagerResult.hookAssessment.effective ? 'Effective' : 'FAILED'} — ${hiringManagerResult.hookAssessment.reason}

### ATS Screener Analysis
- Parsing Errors:
${atsResult.parsingErrors.map((e: string) => `  - ${e}`).join('\n')}
- Auto-Rejection Triggers:
${atsResult.autoRejectionTriggers.map((t: string) => `  - ${t}`).join('\n')}
- Contextual Keyword Failures:
${atsResult.contextualKeywordFailures.map((k: { keyword: string; issue: string }) => `  - "${k.keyword}" — ${k.issue}`).join('\n')}
- Algorithmic Recommendations:
${atsResult.algorithmicRecommendations.map((r: { original: string; suggested: string }) => `  - "${r.original}" → "${r.suggested}"`).join('\n')}`;

    return {
      resumeText: initData.resumeText,
      jobDescription: initData.jobDescription,
      unifiedCritique,
    };
  })

  // Execution: rewrite using unified critique
  .then(rewriterStep)

  // Pass rewritten resume to validator along with JD
  .map(async ({ inputData, getInitData }) => {
    const initData = getInitData<z.infer<typeof workflowInputSchema>>();
    return {
      rewrittenResume: inputData.rewrittenResume,
      jobDescription: initData.jobDescription,
    };
  })

  // Validation: final QA review
  .then(validatorStep)

  // Map final output to match workflowOutputSchema — collect all step results
  .map(async ({ inputData, getStepResult }) => {
    const recruiterAnalysis = getStepResult('senior-recruiter-step') as z.infer<typeof recruiterOutputSchema>;
    const hiringManagerAnalysis = getStepResult('hiring-manager-step') as z.infer<typeof hiringManagerOutputSchema>;
    const atsAnalysis = getStepResult('ats-screener-step') as z.infer<typeof atsOutputSchema>;
    const rewriterResult = getStepResult('master-rewriter-step') as z.infer<typeof rewriterOutputSchema>;

    return {
      recruiterAnalysis,
      hiringManagerAnalysis,
      atsAnalysis,
      rewrittenResume: rewriterResult.rewrittenResume,
      validation: inputData,
    };
  })

  .commit();
