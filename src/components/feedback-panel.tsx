import ReactMarkdown from 'react-markdown';
import { RotateCcw, ShieldCheck, ShieldX, Target, Eye, Bot, PenLine } from 'lucide-react';
import { FeedbackSkeleton } from './feedback-skeleton';
import type { AnalyzeResumeState } from '@/app/actions';

interface FeedbackPanelProps {
  result: AnalyzeResumeState | null;
  isPending: boolean;
  onReset: () => void;
}

export function FeedbackPanel({ result, isPending, onReset }: FeedbackPanelProps) {
  if (!isPending && !result) return null;

  return (
    <div className="animate-fade-in-up space-y-6">
      {/* ── Loading skeleton ── */}
      {isPending && (
        <div className="rounded-lg border border-rule overflow-hidden shadow-sm bg-paper">
          <div className="px-5 py-3 bg-surface/60 border-b border-rule flex items-center gap-2.5">
            <span className="h-2 w-2 rounded-full bg-red-ink animate-pulse-soft" />
            <span className="font-serif text-base text-ink">
              Analyzing with 3 expert reviewers&hellip;
            </span>
          </div>
          <div className="ruled-paper-with-margin">
            <div className="px-6 py-6 pl-12 md:px-8 md:pl-14">
              <FeedbackSkeleton />
            </div>
          </div>
        </div>
      )}

      {/* ── Results ── */}
      {result && !result.error && (
        <>
          {/* Validation summary bar */}
          {result.validation && (
            <div className={`rounded-lg border px-5 py-4 flex items-center justify-between ${
              result.validation.passesReview
                ? 'border-green-300 bg-green-50'
                : 'border-amber-300 bg-amber-50'
            }`}>
              <div className="flex items-center gap-3">
                {result.validation.passesReview
                  ? <ShieldCheck className="h-5 w-5 text-green-600" />
                  : <ShieldX className="h-5 w-5 text-amber-600" />
                }
                <div>
                  <p className="text-sm font-medium text-ink">
                    {result.validation.passesReview ? 'Ready for submission' : 'Needs attention'}
                  </p>
                  <p className="text-xs text-ink-soft mt-0.5">
                    Keyword coverage: {result.validation.keywordCoverage}% · {result.validation.overallAssessment}
                  </p>
                </div>
              </div>
              <button
                onClick={onReset}
                className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded bg-white border border-rule hover:bg-surface-hover text-ink-soft hover:text-ink transition-colors"
              >
                <RotateCcw className="h-3 w-3" />
                Start over
              </button>
            </div>
          )}

          {/* Critic panels */}
          <div className="space-y-4">
            {/* ── Senior Recruiter ── */}
            {result.recruiterAnalysis && (
              <CriticSection
                icon={<Target className="h-4 w-4" />}
                title="Senior Recruiter"
                subtitle="Red Flag Analysis"
                accentClass="bg-red-ink"
              >
                <div className="flex items-baseline gap-2 mb-3">
                  <span className="text-2xl font-serif text-ink">{result.recruiterAnalysis.matchScore}</span>
                  <span className="text-xs text-ink-muted">/100 match score</span>
                </div>

                {result.recruiterAnalysis.missingKeywords.length > 0 && (
                  <div className="mb-3">
                    <p className="text-xs font-medium text-ink-soft uppercase tracking-wide mb-1.5">Missing Keywords</p>
                    <div className="flex flex-wrap gap-1.5">
                      {result.recruiterAnalysis.missingKeywords.map((kw, i) => (
                        <span key={i} className="inline-block text-xs px-2 py-0.5 rounded bg-red-ink-light text-red-ink font-medium">
                          {kw}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {result.recruiterAnalysis.redFlags.length > 0 && (
                  <div>
                    <p className="text-xs font-medium text-ink-soft uppercase tracking-wide mb-1.5">Red Flags</p>
                    <ul className="space-y-1">
                      {result.recruiterAnalysis.redFlags.map((flag, i) => (
                        <li key={i} className="text-sm text-ink-soft leading-relaxed">
                          <span className="text-red-ink mr-1.5">•</span>{flag}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </CriticSection>
            )}

            {/* ── Hiring Manager ── */}
            {result.hiringManagerAnalysis && (
              <CriticSection
                icon={<Eye className="h-4 w-4" />}
                title="Hiring Manager"
                subtitle="Attention Analysis"
                accentClass="bg-blue-ink"
              >
                {/* Hook assessment */}
                <div className={`rounded px-3 py-2 mb-3 text-sm ${
                  result.hiringManagerAnalysis.hookAssessment.effective
                    ? 'bg-green-50 text-green-800'
                    : 'bg-amber-50 text-amber-800'
                }`}>
                  <strong>The Hook:</strong> {result.hiringManagerAnalysis.hookAssessment.reason}
                </div>

                {result.hiringManagerAnalysis.skipZones.length > 0 && (
                  <div className="mb-3">
                    <p className="text-xs font-medium text-ink-soft uppercase tracking-wide mb-1.5">Skip Zones</p>
                    <ul className="space-y-1.5">
                      {result.hiringManagerAnalysis.skipZones.map((zone, i) => (
                        <li key={i} className="text-sm text-ink-soft leading-relaxed">
                          <span className="font-medium text-ink">&ldquo;{zone.section}&rdquo;</span> — {zone.reason}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {result.hiringManagerAnalysis.impactDeficits.length > 0 && (
                  <div>
                    <p className="text-xs font-medium text-ink-soft uppercase tracking-wide mb-1.5">Impact Deficits</p>
                    <ul className="space-y-1.5">
                      {result.hiringManagerAnalysis.impactDeficits.map((d, i) => (
                        <li key={i} className="text-sm text-ink-soft leading-relaxed">
                          <span className="font-medium text-ink">&ldquo;{d.bulletPoint}&rdquo;</span> — {d.issue}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </CriticSection>
            )}

            {/* ── ATS Screener ── */}
            {result.atsAnalysis && (
              <CriticSection
                icon={<Bot className="h-4 w-4" />}
                title="ATS Screener"
                subtitle="Algorithmic Analysis"
                accentClass="bg-ink"
              >
                {result.atsAnalysis.autoRejectionTriggers.length > 0 && (
                  <div className="mb-3">
                    <p className="text-xs font-medium text-ink-soft uppercase tracking-wide mb-1.5">Auto-Rejection Triggers</p>
                    <ul className="space-y-1">
                      {result.atsAnalysis.autoRejectionTriggers.map((t, i) => (
                        <li key={i} className="text-sm text-ink-soft leading-relaxed">
                          <span className="text-red-ink mr-1.5">✕</span>{t}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {result.atsAnalysis.contextualKeywordFailures.length > 0 && (
                  <div className="mb-3">
                    <p className="text-xs font-medium text-ink-soft uppercase tracking-wide mb-1.5">Keyword Context Failures</p>
                    <ul className="space-y-1.5">
                      {result.atsAnalysis.contextualKeywordFailures.map((k, i) => (
                        <li key={i} className="text-sm text-ink-soft leading-relaxed">
                          <span className="font-medium text-ink">&ldquo;{k.keyword}&rdquo;</span> — {k.issue}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {result.atsAnalysis.algorithmicRecommendations.length > 0 && (
                  <div className="mb-3">
                    <p className="text-xs font-medium text-ink-soft uppercase tracking-wide mb-1.5">Terminology Swaps</p>
                    <ul className="space-y-1">
                      {result.atsAnalysis.algorithmicRecommendations.map((r, i) => (
                        <li key={i} className="text-sm text-ink-soft leading-relaxed">
                          <span className="line-through text-ink-muted">{r.original}</span>
                          <span className="mx-1.5 text-ink-muted">→</span>
                          <span className="font-medium text-ink">{r.suggested}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {result.atsAnalysis.parsingErrors.length > 0 && (
                  <div>
                    <p className="text-xs font-medium text-ink-soft uppercase tracking-wide mb-1.5">Parsing Errors</p>
                    <ul className="space-y-1">
                      {result.atsAnalysis.parsingErrors.map((e, i) => (
                        <li key={i} className="text-sm text-ink-soft leading-relaxed">
                          <span className="text-amber-500 mr-1.5">⚠</span>{e}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </CriticSection>
            )}
          </div>

          {/* ── Rewritten Resume ── */}
          {result.rewrittenResume && (
            <div className="rounded-lg border border-rule overflow-hidden shadow-sm bg-paper">
              <div className="px-5 py-3 bg-surface/60 border-b border-rule flex items-center gap-2.5">
                <PenLine className="h-4 w-4 text-red-ink" />
                <span className="font-serif text-base text-ink">
                  Rewritten Resume
                </span>
              </div>
              <div className="ruled-paper-with-margin">
                <div className="px-6 py-6 pl-12 md:px-8 md:pl-14">
                  <div className="editor-prose text-sm md:text-[15px]">
                    <ReactMarkdown>{result.rewrittenResume}</ReactMarkdown>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ── Remaining Issues ── */}
          {result.validation && result.validation.remainingIssues.length > 0 && (
            <div className="rounded-lg border border-amber-200 bg-amber-50 px-5 py-4">
              <p className="text-xs font-medium text-amber-800 uppercase tracking-wide mb-2">Remaining Issues</p>
              <ul className="space-y-1">
                {result.validation.remainingIssues.map((issue, i) => (
                  <li key={i} className="text-sm text-amber-700 leading-relaxed">
                    <span className="mr-1.5">•</span>{issue}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </>
      )}
    </div>
  );
}

/* ── Reusable critic section wrapper ── */
function CriticSection({
  icon,
  title,
  subtitle,
  accentClass,
  children,
}: {
  icon: React.ReactNode;
  title: string;
  subtitle: string;
  accentClass: string;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-lg border border-rule overflow-hidden shadow-sm bg-paper">
      <div className="px-5 py-3 bg-surface/60 border-b border-rule flex items-center gap-2.5">
        <span className={`h-2 w-2 rounded-full ${accentClass}`} />
        <div className="flex items-center gap-2">
          <span className="text-ink-soft">{icon}</span>
          <span className="font-serif text-base text-ink">{title}</span>
          <span className="text-xs text-ink-muted">· {subtitle}</span>
        </div>
      </div>
      <div className="px-5 py-4">
        {children}
      </div>
    </div>
  );
}
