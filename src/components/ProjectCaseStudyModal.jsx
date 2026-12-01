import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { useLenis } from '../hooks/useSmoothScroll';
import { isNavigableUrl } from '../utils/projectLinks';
import { ProjectLinks } from './ProjectLinks';

const AI360_MAIN_NODES = [
  { id: 'react', step: '01', title: 'React.js Client', detail: 'Multi-tenant UI' },
  {
    id: 'proxy',
    step: '02',
    title: 'ASP.NET Core 8 Proxy',
    detail: 'JWT + TOTP 2FA + RBAC',
  },
  {
    id: 'apis',
    step: '03',
    title: '5 Verification APIs',
    detail: 'Aadhaar, PAN, CIBIL, GST, Bank',
  },
  {
    id: 'llm',
    step: '04',
    title: 'Llama LLM Scrutiny',
    detail: 'Bilingual Risk Classification',
  },
  {
    id: 'upi',
    step: '05',
    title: 'RocketPay AutoPay',
    detail: 'EMI Mandates & Webhooks',
  },
];

function Ai360CaseStudy({ prefersReducedMotion }) {
  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <span className="label-mono text-text">System Architecture</span>
        <span className="inline-flex items-center gap-2 rounded-full border border-amber-500/35 bg-amber-500/10 px-3 py-1 font-mono text-[11px] tracking-[0.06em] text-amber-300">
          <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-amber-400" />
          Details limited for confidentiality
        </span>
      </div>

      <div className="rounded-2xl border border-border bg-bg/80 p-5 sm:p-6">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {AI360_MAIN_NODES.map((node, index) => (
            <motion.div
              key={node.id}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.38, delay: prefersReducedMotion ? 0 : index * 0.07 }}
              className="flex flex-col justify-between rounded-xl border border-border bg-surface p-3.5"
            >
              <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.12em] uppercase text-accent">
                <span>{node.step}</span>
                {index < AI360_MAIN_NODES.length - 1 && (
                  <span aria-hidden="true" className="hidden text-muted lg:inline">
                    →
                  </span>
                )}
              </div>
              <p className="mt-2 font-display text-sm font-semibold text-text">
                {node.title}
              </p>
              <p className="mt-1 font-mono text-[11px] text-muted">{node.detail}</p>
            </motion.div>
          ))}
        </div>

        <div className="mt-5 flex flex-col items-center gap-3">
          <svg viewBox="0 0 600 44" className="h-9 w-full max-w-[600px]" aria-hidden="true">
            <path d="M 180 4 V 22 H 420 V 4" fill="none" stroke="#232630" strokeWidth="2" />
            <motion.path
              d="M 180 4 V 22 H 420 V 4"
              fill="none"
              stroke="#3D5AFE"
              strokeWidth="2"
              strokeDasharray="6 6"
              animate={prefersReducedMotion ? undefined : { strokeDashoffset: [0, -24] }}
              transition={
                prefersReducedMotion
                  ? undefined
                  : { repeat: Infinity, duration: 1.4, ease: 'linear' }
              }
            />
            <line x1="300" y1="22" x2="300" y2="42" stroke="#3D5AFE" strokeWidth="2" />
          </svg>

          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: prefersReducedMotion ? 0 : 0.35 }}
            className="w-full max-w-xl rounded-xl border border-accent/45 bg-accent/10 p-4 text-center"
          >
            <span className="font-mono text-[10px] tracking-[0.14em] uppercase text-accent">
              Caching &amp; Multi-Tenant Data Layer
            </span>
            <p className="mt-1 font-display text-base font-semibold text-text">
              SQL Server API Cache &amp; Audit Logging
            </p>
            <p className="mt-1 text-xs text-muted">
              Caches verification payloads, tracks client-specific API credits, and enforces
              maker-checker workflows with full audit logs.
            </p>
          </motion.div>
        </div>
      </div>

      <p className="font-mono text-xs text-muted">
        Architecture schematic only — no production screenshots or customer data shown.
      </p>
    </div>
  );
}

const AGRI_PIPELINE_STEPS = [
  { step: '01', title: 'Leaf Image', detail: 'PlantVillage preprocessing & resize' },
  { step: '02', title: 'CNN Classifier', detail: 'TensorFlow / Keras deep model' },
  { step: '03', title: 'Confidence Score', detail: 'Healthy · Early · Late Blight' },
  { step: '04', title: 'Treatment Plan', detail: 'English, Hindi & Marathi guidance' },
];

function AgriDiagnoseCaseStudy({ prefersReducedMotion }) {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="rounded-xl border border-border bg-bg/80 p-5">
          <span className="font-mono text-[10px] tracking-[0.14em] uppercase text-muted">
            Reported Model Accuracy
          </span>
          <p className="mt-2 font-display text-4xl font-bold tabular-nums text-emerald-400">
            95.4%
          </p>
          <p className="mt-1 text-xs text-muted">
            Potato leaf classification on PlantVillage dataset
          </p>
        </div>

        <div className="rounded-xl border border-border bg-bg/80 p-5">
          <span className="font-mono text-[10px] tracking-[0.14em] uppercase text-muted">
            Disease Categories &amp; Speed
          </span>
          <p className="mt-2 font-display text-4xl font-bold tabular-nums text-text">
            3 <span className="text-lg font-normal text-muted">classes · &lt; 1.5s</span>
          </p>
          <p className="mt-1 text-xs text-muted">
            Healthy, Early Blight, Late Blight via Flask REST API
          </p>
        </div>
      </div>

      <div>
        <span className="label-mono block text-text">Inference Pipeline</span>
        <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {AGRI_PIPELINE_STEPS.map((item, idx) => (
            <motion.div
              key={item.step}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: prefersReducedMotion ? 0 : idx * 0.08 }}
              className="rounded-xl border border-border bg-bg/80 p-4"
            >
              <div className="flex items-center justify-between font-mono text-[10px] uppercase text-emerald-400">
                <span>Step {item.step}</span>
                {idx < AGRI_PIPELINE_STEPS.length - 1 && (
                  <span aria-hidden="true" className="hidden text-muted lg:inline">
                    →
                  </span>
                )}
              </div>
              <p className="mt-2 font-display text-base font-semibold text-text">
                {item.title}
              </p>
              <p className="mt-1 text-xs text-muted">{item.detail}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

function FinlyticsCaseStudy({ project }) {
  const hasLiveDemo = isNavigableUrl(project.live);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <span className="label-mono text-text">Dashboard Interface Previews</span>

        {hasLiveDemo && (
          <a
            href={project.live}
            target="_blank"
            rel="noopener noreferrer"
            data-cursor="pointer"
            data-magnetic="true"
            className="inline-flex items-center gap-2.5 rounded-full bg-accent px-6 py-3 font-mono text-xs font-medium tracking-[0.08em] uppercase text-on-accent transition-colors hover:bg-accent/90"
          >
            <span>Open live demo</span>
            <span aria-hidden="true">↗</span>
          </a>
        )}
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {Array.isArray(project.screenshots) && project.screenshots.length > 0 ? (
          project.screenshots.map((shot, idx) => (
            <div
              key={shot.src ?? idx}
              className="overflow-hidden rounded-xl border border-border bg-bg p-2"
            >
              <img
                src={shot.src}
                alt={shot.alt ?? `${project.title} screenshot ${idx + 1}`}
                loading="lazy"
                decoding="async"
                onLoad={() => ScrollTrigger.refresh()}
                className="aspect-[16/9] w-full rounded-lg object-cover"
              />
            </div>
          ))
        ) : (
          <>
            <div className="overflow-hidden rounded-xl border border-border bg-bg p-4">
          <div className="mb-3 flex items-center justify-between border-b border-border/70 pb-2 font-mono text-[10px] uppercase text-muted">
            <span>Screen 01 // Income &amp; Cashflow Charts</span>
            <span className="text-accent">Admin / Viewer RBAC</span>
          </div>
          <svg viewBox="0 0 320 150" className="w-full" aria-label="Finlytics overview preview">
            <rect x="0" y="0" width="320" height="150" rx="8" fill="#15171D" />
            <rect x="12" y="12" width="90" height="36" rx="6" fill="#0E0F13" stroke="#232630" />
            <rect x="114" y="12" width="90" height="36" rx="6" fill="#0E0F13" stroke="#232630" />
            <rect x="216" y="12" width="92" height="36" rx="6" fill="#0E0F13" stroke="#232630" />
            <rect x="12" y="58" width="296" height="80" rx="6" fill="#0E0F13" stroke="#232630" />
            <path
              d="M 24 122 L 72 104 L 122 110 L 170 84 L 220 92 L 268 70 L 296 76"
              fill="none"
              stroke="#3D5AFE"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            <path
              d="M 24 122 L 72 104 L 122 110 L 170 84 L 220 92 L 268 70 L 296 76 V 130 H 24 Z"
              fill="rgba(61, 90, 254, 0.16)"
            />
          </svg>
        </div>

        <div className="overflow-hidden rounded-xl border border-border bg-bg p-4">
          <div className="mb-3 flex items-center justify-between border-b border-border/70 pb-2 font-mono text-[10px] uppercase text-muted">
            <span>Screen 02 // Filter, Sort &amp; Export</span>
            <span>CSV / JSON</span>
          </div>
          <svg viewBox="0 0 320 150" className="w-full" aria-label="Finlytics table preview">
            <rect x="0" y="0" width="320" height="150" rx="8" fill="#15171D" />
            <rect x="12" y="12" width="180" height="22" rx="5" fill="#0E0F13" stroke="#232630" />
            <rect
              x="202"
              y="12"
              width="50"
              height="22"
              rx="5"
              fill="#3D5AFE"
              fillOpacity="0.25"
              stroke="#3D5AFE"
            />
            <rect x="258" y="12" width="50" height="22" rx="5" fill="#0E0F13" stroke="#232630" />
            {[46, 70, 94, 118].map((y, idx) => (
              <g key={y}>
                <rect x="12" y={y} width="296" height="18" rx="4" fill="#0E0F13" />
                <rect
                  x="20"
                  y={y + 6}
                  width={90 + idx * 18}
                  height="6"
                  rx="3"
                  fill="rgba(236, 232, 225, 0.25)"
                />
                <rect
                  x="252"
                  y={y + 5}
                  width="46"
                  height="8"
                  rx="4"
                  fill={idx % 2 === 0 ? 'rgba(34, 197, 94, 0.35)' : 'rgba(61, 90, 254, 0.35)'}
                />
              </g>
            ))}
          </svg>
        </div>
          </>
        )}
      </div>
    </div>
  );
}

const QA_FEATURES = [
  'User Registration & Login',
  'Profile Management',
  'Question Posting & CRUD',
  'Answer Submissions',
  'Upvoting & Downvoting',
  'Reputation Points System',
  'Trophy & Badge Achievements',
  'Bronze / Silver / Gold Tiers',
  'Question Search',
  'Content Navigation',
  'Express.js REST APIs',
  'MongoDB Integration',
  'JWT Auth',
  'Responsive Components',
  'Netlify & Vercel Hosting',
];

function QaPlatformCaseStudy({ prefersReducedMotion }) {
  return (
    <div className="space-y-4">
      <span className="label-mono block text-text">
        Shipped Platform Features &amp; Gamification
      </span>

      <div className="flex flex-wrap gap-2.5">
        {QA_FEATURES.map((feature, index) => (
          <motion.span
            key={feature}
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.9, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{
              duration: 0.3,
              delay: prefersReducedMotion ? 0 : index * 0.03,
            }}
            className="inline-flex items-center gap-2 rounded-full border border-border bg-bg/80 px-3.5 py-2 font-mono text-xs text-text"
          >
            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-accent" />
            {feature}
          </motion.span>
        ))}
      </div>
    </div>
  );
}

const WORKFLOW_HIGHLIGHTS = {
  los: {
    label: 'Gold Loan & Origination Workflow',
    steps: [
      { title: 'Customer Onboarding', detail: 'Registration, add & modify APIs' },
      { title: 'Ornament Appraisal', detail: 'Collateral & weight entry' },
      { title: 'Deduction Engine', detail: 'Automated gold loan calculations' },
      { title: 'SQL Server Storage', detail: 'Relational records & deployment' },
    ],
  },
  tradeflow: {
    label: 'Trade Finance Modules',
    steps: [
      { title: 'Letters of Credit (LC)', detail: 'Issuance & tracking UI' },
      { title: 'Bank Guarantees (BG)', detail: 'Instrument workflows' },
      { title: 'Bill Discounting (BD)', detail: 'Financial operations' },
      { title: 'AML, OTP & Reporting', detail: 'Master data & role admin' },
    ],
  },
  pixelpress: {
    label: 'Client-Side Canvas Pipeline',
    steps: [
      { title: 'Image Upload', detail: 'Instant browser preview' },
      { title: 'Resolution Control', detail: 'Custom width & height' },
      { title: 'Canvas Compression', detail: 'Quality tuning in browser' },
      { title: 'Direct Download', detail: 'No server upload required' },
    ],
  },
  'insight-intellect': {
    label: 'Academic Discussion Architecture',
    steps: [
      { title: 'Student Auth', detail: 'Peer community onboarding' },
      { title: 'Question Posting', detail: 'Subject-wise doubt threads' },
      { title: 'PHP Server Layer', detail: 'Form & discussion processing' },
      { title: 'MySQL Persistence', detail: 'Structured academic records' },
    ],
  },
  'task-manager': {
    label: 'Secure Task Workflow Stages',
    steps: [
      { title: 'JWT + bcrypt Auth', detail: 'Protected routes & isolation' },
      { title: 'To Do', detail: 'Validated creation (Hook Form + Zod)' },
      { title: 'In Progress', detail: 'Real-time status transitions' },
      { title: 'Done', detail: 'MySQL persistence & profile settings' },
    ],
  },
  'url-shortener': {
    label: 'FastAPI Endpoint Architecture',
    steps: [
      { title: 'POST /shorten', detail: 'Short-code & custom alias' },
      { title: 'Pydantic Validation', detail: 'URL & duplicate alias checks' },
      { title: 'GET /{alias}', detail: 'HTTP redirection + click counter' },
      { title: 'TTL & SQLAlchemy', detail: 'Expiration & Swagger UI docs' },
    ],
  },
};

function WorkflowStepsVisual({ config, prefersReducedMotion }) {
  return (
    <div className="space-y-4">
      <span className="label-mono block text-text">{config.label}</span>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {config.steps.map((step, idx) => (
          <motion.div
            key={step.title}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: prefersReducedMotion ? 0 : idx * 0.06 }}
            className="rounded-xl border border-border bg-bg/80 p-4"
          >
            <div className="flex items-center justify-between font-mono text-[10px] uppercase text-accent">
              <span>0{idx + 1}</span>
              {idx < config.steps.length - 1 && (
                <span aria-hidden="true" className="hidden text-muted lg:inline">
                  →
                </span>
              )}
            </div>
            <p className="mt-2 font-display text-sm font-semibold text-text">
              {step.title}
            </p>
            <p className="mt-1 text-xs text-muted">{step.detail}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

function CaseStudyVisual({ project, prefersReducedMotion }) {
  switch (project.slug) {
    case 'ai360':
      return <Ai360CaseStudy prefersReducedMotion={prefersReducedMotion} />;
    case 'agri-diagnose':
      return <AgriDiagnoseCaseStudy prefersReducedMotion={prefersReducedMotion} />;
    case 'finlytics':
      return <FinlyticsCaseStudy project={project} />;
    case 'qa-platform':
      return <QaPlatformCaseStudy prefersReducedMotion={prefersReducedMotion} />;
    default: {
      const workflow = WORKFLOW_HIGHLIGHTS[project.slug];
      return workflow ? (
        <WorkflowStepsVisual
          config={workflow}
          prefersReducedMotion={prefersReducedMotion}
        />
      ) : null;
    }
  }
}

/**
 * Full-screen case-study modal opened via Framer Motion shared `layoutId`.
 */
export function ProjectCaseStudyModal({ project, onClose }) {
  const prefersReducedMotion = useReducedMotion();
  const lenis = useLenis();

  useEffect(() => {
    if (!project) return undefined;

    lenis?.lock();
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      lenis?.unlock();
    };
  }, [project, onClose, lenis]);

  return (
    <AnimatePresence>
      {project && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby={`modal-title-${project.slug}`}
          className="fixed inset-0 z-[80] flex items-center justify-center p-4 sm:p-6 md:p-10"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: prefersReducedMotion ? 0.01 : 0.25 }}
            onClick={onClose}
            className="fixed inset-0 bg-bg/85 backdrop-blur-md"
          />

          <motion.div
            layoutId={`project-card-${project.slug}`}
            data-lenis-prevent
            transition={{
              layout: {
                duration: prefersReducedMotion ? 0.01 : 0.45,
                ease: [0.22, 1, 0.36, 1],
              },
            }}
            className="relative z-10 max-h-[90dvh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-border bg-surface p-5 shadow-2xl sm:p-8 md:p-10"
          >
            <div className="flex items-start justify-between gap-4 border-b border-border/80 pb-6">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-xs text-accent">
                    {project.number}
                  </span>
                  <span className="rounded-full border border-border bg-bg/80 px-2.5 py-0.5 font-mono text-[10px] tracking-[0.1em] uppercase text-muted">
                    {project.category}
                  </span>
                  {project.status && (
                    <span className="rounded-full bg-accent/15 px-2.5 py-0.5 font-mono text-[10px] tracking-[0.1em] uppercase text-accent">
                      {project.status}
                    </span>
                  )}
                </div>

                <h3
                  id={`modal-title-${project.slug}`}
                  className="mt-2.5 font-display text-2xl font-bold tracking-[-0.03em] text-text sm:text-3xl md:text-4xl"
                >
                  {project.title}
                </h3>
                <p className="mt-1 font-mono text-xs text-muted">{project.subtitle}</p>
                {project.organization && (
                  <p className="mt-1.5 font-mono text-[11px] text-text/80">
                    Organization: {project.organization}
                  </p>
                )}
              </div>

              <button
                type="button"
                onClick={onClose}
                data-cursor="pointer"
                aria-label="Close case study"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-border bg-bg text-text transition-colors hover:border-accent"
              >
                <svg aria-hidden="true" width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <path
                    d="M2.5 2.5L11.5 11.5M11.5 2.5L2.5 11.5"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  />
                </svg>
              </button>
            </div>

            <div className="mt-6 space-y-3 text-sm leading-relaxed text-muted sm:text-base">
              {(project.detailedDescription ?? [project.summary]).map((para) => (
                <p key={para}>{para}</p>
              ))}
            </div>

            {project.role && (
              <div className="mt-5 rounded-xl border border-border/80 bg-bg/60 px-4 py-3">
                <span className="font-mono text-[10px] tracking-[0.12em] uppercase text-accent">
                  My Role
                </span>
                <p className="mt-1 text-sm text-text">{project.role}</p>
              </div>
            )}

            <div className="mt-5 flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-md border border-border/80 bg-bg/70 px-2.5 py-1 font-mono text-[11px] text-text"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="mt-8 border-t border-border/80 pt-7">
              <CaseStudyVisual
                project={project}
                prefersReducedMotion={prefersReducedMotion}
              />
            </div>

            {project.contributions?.length > 0 && (
              <div className="mt-8 border-t border-border/80 pt-7">
                <span className="label-mono block text-text">
                  Responsibilities &amp; Contributions
                </span>
                <ul className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {project.contributions.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 rounded-lg border border-border/60 bg-bg/50 px-3.5 py-2.5 text-xs leading-relaxed text-muted sm:text-sm"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {(project.live || project.github || project.availabilityNote) && (
              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-border/80 pt-6">
                <ProjectLinks live={project.live} github={project.github} />
                {project.availabilityNote && (
                  <p className="font-mono text-[11px] text-muted">
                    {project.availabilityNote}
                  </p>
                )}
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
