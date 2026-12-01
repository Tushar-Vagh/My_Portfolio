import { useEffect, useId, useRef } from 'react';
import gsap from 'gsap';
import { useFinePointer } from '../hooks/useMediaQuery';
import { useReducedMotion } from '../hooks/useReducedMotion';

function Ai360CardGraphic() {
  return (
    <div className="relative flex h-full w-full flex-col justify-between bg-bg p-5">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-35"
        style={{
          backgroundImage:
            'radial-gradient(circle at 22% 28%, rgba(61, 90, 254, 0.28), transparent 52%), linear-gradient(to right, rgba(236, 232, 225, 0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(236, 232, 225, 0.04) 1px, transparent 1px)',
          backgroundSize: '100% 100%, 24px 24px, 24px 24px',
        }}
      />
      <div className="relative flex items-center justify-between font-mono text-[10px] tracking-[0.14em] uppercase text-muted">
        <span>SCHEMATIC // ENTERPRISE FINTECH</span>
        <span className="rounded border border-border bg-surface/80 px-2 py-0.5 text-text">
          Confidential
        </span>
      </div>

      <svg viewBox="0 0 420 120" className="relative my-auto w-full" aria-hidden="true">
        <path
          d="M 48 60 H 124 M 168 60 H 244 M 288 60 H 368 M 146 60 V 96 H 266 V 60"
          fill="none"
          stroke="rgba(61, 90, 254, 0.5)"
          strokeWidth="1.5"
          strokeDasharray="4 4"
        />
        {[
          { x: 32, y: 60, label: 'REACT' },
          { x: 146, y: 60, label: 'PROXY' },
          { x: 266, y: 60, label: 'LLAMA' },
          { x: 382, y: 60, label: 'UPI' },
        ].map((node) => (
          <g key={node.label}>
            <circle
              cx={node.x}
              cy={node.y}
              r="18"
              fill="#15171D"
              stroke="#3D5AFE"
              strokeWidth="1.5"
            />
            <text
              x={node.x}
              y={node.y + 3}
              textAnchor="middle"
              className="fill-text font-mono text-[8px] tracking-[0.08em]"
            >
              {node.label}
            </text>
          </g>
        ))}
        <rect
          x="168"
          y="86"
          width="76"
          height="20"
          rx="4"
          fill="#15171D"
          stroke="#232630"
        />
        <text
          x="206"
          y="99"
          textAnchor="middle"
          className="fill-muted font-mono text-[7px] tracking-[0.1em]"
        >
          SQL CACHE
        </text>
      </svg>

      <div className="relative flex items-center justify-between font-mono text-[10px] tracking-[0.1em] uppercase text-muted">
        <span>12+ Production Modules</span>
        <span className="text-accent-text">Architecture Only</span>
      </div>
    </div>
  );
}

function LosCardGraphic() {
  return (
    <div className="relative flex h-full w-full flex-col justify-between bg-bg p-5">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            'radial-gradient(circle at 75% 25%, rgba(245, 158, 11, 0.16), transparent 55%)',
        }}
      />
      <div className="relative flex items-center justify-between font-mono text-[10px] tracking-[0.14em] uppercase text-muted">
        <span>BANKING // ORIGINATION</span>
        <span className="text-amber-400">GOLD LOAN</span>
      </div>

      <div className="relative my-auto grid grid-cols-3 gap-2.5">
        {[
          { step: '01', title: 'KYC & REG', sub: 'Customer API' },
          { step: '02', title: 'ORNAMENTS', sub: 'Deductions' },
          { step: '03', title: 'SANCTION', sub: 'SQL Server' },
        ].map((item) => (
          <div
            key={item.step}
            className="rounded-lg border border-border/80 bg-surface/90 p-2.5"
          >
            <span className="font-mono text-[9px] text-amber-400">{item.step}</span>
            <p className="mt-1 font-mono text-[10px] font-medium text-text">
              {item.title}
            </p>
            <p className="mt-0.5 font-mono text-[8px] text-muted">{item.sub}</p>
          </div>
        ))}
      </div>

      <div className="relative flex items-center justify-between font-mono text-[10px] tracking-[0.1em] uppercase text-muted">
        <span>ASP.NET Core 6 · C#</span>
        <span>Production Deployed</span>
      </div>
    </div>
  );
}

function TradeFlowCardGraphic() {
  return (
    <div className="relative flex h-full w-full flex-col justify-between bg-bg p-5">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            'radial-gradient(circle at 25% 30%, rgba(61, 90, 254, 0.2), transparent 55%)',
        }}
      />
      <div className="relative flex items-center justify-between font-mono text-[10px] tracking-[0.14em] uppercase text-muted">
        <span>TRADE FINANCE // INSTRUMENTS</span>
        <span className="text-accent-text">AML · OTP</span>
      </div>

      <div className="relative my-auto grid grid-cols-3 gap-2.5">
        {[
          { code: 'LC', label: 'Letters of Credit' },
          { code: 'BG', label: 'Bank Guarantees' },
          { code: 'BD', label: 'Bill Discounting' },
        ].map((inst) => (
          <div
            key={inst.code}
            className="rounded-lg border border-border/80 bg-surface/90 p-3 text-center"
          >
            <span className="font-display text-lg font-bold text-accent-text">
              {inst.code}
            </span>
            <p className="mt-1 font-mono text-[8px] leading-tight uppercase text-muted">
              {inst.label}
            </p>
          </div>
        ))}
      </div>

      <div className="relative flex items-center justify-between font-mono text-[10px] tracking-[0.1em] uppercase text-muted">
        <span>React.js · ASP.NET Core 8</span>
        <span>EF Core · JWT</span>
      </div>
    </div>
  );
}

function FinlyticsCardGraphic() {
  return (
    <div className="relative flex h-full w-full flex-col justify-between bg-bg p-5">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            'radial-gradient(circle at 70% 25%, rgba(61, 90, 254, 0.22), transparent 55%)',
        }}
      />
      <div className="relative flex items-center justify-between font-mono text-[10px] tracking-[0.14em] uppercase text-muted">
        <span>ANALYTICS WORKSPACE</span>
        <span className="text-accent-text">RBAC · EXPORT</span>
      </div>

      <svg viewBox="0 0 360 110" className="relative my-auto w-full" aria-hidden="true">
        <rect x="14" y="14" width="332" height="82" rx="8" fill="#15171D" stroke="#232630" />
        <path
          d="M 28 78 L 78 64 L 128 70 L 178 44 L 228 52 L 278 28 L 332 34"
          fill="none"
          stroke="#3D5AFE"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <path
          d="M 28 78 L 78 64 L 128 70 L 178 44 L 228 52 L 278 28 L 332 34 V 84 H 28 Z"
          fill="rgba(61, 90, 254, 0.14)"
        />
        {[
          { x: 28, h: 18 },
          { x: 46, h: 28 },
          { x: 64, h: 22 },
          { x: 82, h: 36 },
        ].map((bar) => (
          <rect
            key={bar.x}
            x={bar.x}
            y={82 - bar.h}
            width="10"
            height={bar.h}
            rx="2"
            fill="rgba(236, 232, 225, 0.14)"
          />
        ))}
      </svg>

      <div className="relative flex items-center justify-between font-mono text-[10px] tracking-[0.1em] uppercase text-muted">
        <span>20+ Components · 5+ Charts</span>
        <span>Recharts · Chart.js</span>
      </div>
    </div>
  );
}

function QaPlatformCardGraphic() {
  return (
    <div className="relative flex h-full w-full flex-col justify-between bg-bg p-5">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            'radial-gradient(circle at 25% 75%, rgba(61, 90, 254, 0.18), transparent 55%)',
        }}
      />
      <div className="relative flex items-center justify-between font-mono text-[10px] tracking-[0.14em] uppercase text-muted">
        <span>COMMUNITY Q&amp;A ENGINE</span>
        <span className="text-text">STACKOVERFLOW 98</span>
      </div>

      <div className="relative my-auto grid grid-cols-2 gap-2.5">
        {['AUTH + JWT', 'VOTING', 'REPUTATION', 'BADGES'].map((chip, idx) => (
          <div
            key={chip}
            className="flex items-center justify-between rounded-lg border border-border/80 bg-surface/90 px-3 py-2 font-mono text-[10px] text-text"
          >
            <span>{chip}</span>
            <span className="text-accent-text">0{idx + 1}</span>
          </div>
        ))}
      </div>

      <div className="relative flex items-center justify-between font-mono text-[10px] tracking-[0.1em] uppercase text-muted">
        <span>MERN Stack</span>
        <span>NullClass Internship</span>
      </div>
    </div>
  );
}

function AgriDiagnoseCardGraphic() {
  return (
    <div className="relative flex h-full w-full flex-col justify-between bg-bg p-5">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            'radial-gradient(circle at 75% 30%, rgba(34, 197, 94, 0.18), transparent 55%)',
        }}
      />
      <div className="relative flex items-center justify-between font-mono text-[10px] tracking-[0.14em] uppercase text-muted">
        <span>CNN VISION PIPELINE</span>
        <span className="text-emerald-400">95.4% ACC</span>
      </div>

      <svg viewBox="0 0 360 110" className="relative my-auto w-full" aria-hidden="true">
        <rect x="18" y="25" width="70" height="60" rx="8" fill="#15171D" stroke="#232630" />
        <path
          d="M 53 72 C 41 62, 41 42, 53 35 C 65 42, 65 62, 53 72 Z"
          fill="rgba(34, 197, 94, 0.22)"
          stroke="#22C55E"
          strokeWidth="1.5"
        />
        <path d="M 96 55 H 134" stroke="#3D5AFE" strokeWidth="1.5" strokeDasharray="3 3" />
        <rect x="142" y="25" width="84" height="60" rx="8" fill="#15171D" stroke="#3D5AFE" />
        <text x="184" y="52" textAnchor="middle" className="fill-text font-mono text-[9px]">
          CONVNET
        </text>
        <text x="184" y="66" textAnchor="middle" className="fill-muted font-mono text-[7px]">
          3 CLASSES
        </text>
        <path d="M 234 55 H 272" stroke="#3D5AFE" strokeWidth="1.5" strokeDasharray="3 3" />
        <rect x="280" y="25" width="64" height="60" rx="8" fill="#15171D" stroke="#22C55E" />
        <text
          x="312"
          y="52"
          textAnchor="middle"
          className="fill-emerald-400 font-mono text-[10px] font-bold"
        >
          95.4%
        </text>
        <text x="312" y="66" textAnchor="middle" className="fill-muted font-mono text-[7px]">
          EN/HI/MR
        </text>
      </svg>

      <div className="relative flex items-center justify-between font-mono text-[10px] tracking-[0.1em] uppercase text-muted">
        <span>TensorFlow · Flask</span>
        <span>PlantVillage Dataset</span>
      </div>
    </div>
  );
}

function PixelPressCardGraphic() {
  return (
    <div className="relative flex h-full w-full flex-col justify-between bg-bg p-5">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            'radial-gradient(circle at 68% 35%, rgba(61, 90, 254, 0.2), transparent 55%)',
        }}
      />
      <div className="relative flex items-center justify-between font-mono text-[10px] tracking-[0.14em] uppercase text-muted">
        <span>HTML5 CANVAS API</span>
        <span className="text-accent-text">CLIENT-SIDE</span>
      </div>

      <div className="relative my-auto flex items-center justify-between gap-3">
        <div className="flex-1 rounded-lg border border-border bg-surface p-3 text-center">
          <span className="font-mono text-[9px] text-muted">RAW INPUT</span>
          <p className="mt-1 font-display text-lg font-bold text-text">4.8 MB</p>
        </div>
        <span aria-hidden="true" className="font-mono text-sm text-accent-text">
          →
        </span>
        <div className="flex-1 rounded-lg border border-accent/50 bg-accent/10 p-3 text-center">
          <span className="font-mono text-[9px] text-accent-text">COMPRESSED</span>
          <p className="mt-1 font-display text-lg font-bold text-text">320 KB</p>
        </div>
      </div>

      <div className="relative flex items-center justify-between font-mono text-[10px] tracking-[0.1em] uppercase text-muted">
        <span>Resize · Quality Slider</span>
        <span>Zero Server Cost</span>
      </div>
    </div>
  );
}

function InsightIntellectCardGraphic() {
  return (
    <div className="relative flex h-full w-full flex-col justify-between bg-bg p-5">
      <div className="relative flex items-center justify-between font-mono text-[10px] tracking-[0.14em] uppercase text-muted">
        <span>EDTECH // DISCUSSION</span>
        <span className="text-text">PHP · MYSQL</span>
      </div>

      <div className="relative my-auto space-y-2">
        {[
          'Q: Data Structures & Graph Traversal',
          'A: Peer explanation + topic discussion',
        ].map((line, i) => (
          <div
            key={line}
            className={`rounded-lg border px-3 py-2 font-mono text-[10px] ${
              i === 0
                ? 'border-border bg-surface text-text'
                : 'border-accent/40 bg-accent/10 text-text'
            }`}
          >
            {line}
          </div>
        ))}
      </div>

      <div className="relative flex items-center justify-between font-mono text-[10px] tracking-[0.1em] uppercase text-muted">
        <span>Peer Doubt Resolution</span>
        <span>Major Academic Project</span>
      </div>
    </div>
  );
}

function TaskManagerCardGraphic() {
  return (
    <div className="relative flex h-full w-full flex-col justify-between bg-bg p-5">
      <div className="relative flex items-center justify-between font-mono text-[10px] tracking-[0.14em] uppercase text-muted">
        <span>JWT + BCRYPT WORKSPACE</span>
        <span className="text-accent-text">MYSQL</span>
      </div>

      <div className="relative my-auto grid grid-cols-3 gap-2">
        {[
          { col: 'To Do', count: '04', accent: 'border-border' },
          { col: 'In Progress', count: '02', accent: 'border-accent/50' },
          { col: 'Done', count: '09', accent: 'border-emerald-500/40' },
        ].map((stage) => (
          <div
            key={stage.col}
            className={`rounded-lg border bg-surface/90 p-2.5 ${stage.accent}`}
          >
            <span className="font-mono text-[9px] uppercase text-muted">
              {stage.col}
            </span>
            <p className="mt-1 font-display text-xl font-bold text-text">
              {stage.count}
            </p>
          </div>
        ))}
      </div>

      <div className="relative flex items-center justify-between font-mono text-[10px] tracking-[0.1em] uppercase text-muted">
        <span>React · Node · Express</span>
        <span>Hook Form + Zod</span>
      </div>
    </div>
  );
}

function UrlShortenerCardGraphic() {
  return (
    <div className="relative flex h-full w-full flex-col justify-between bg-bg p-5">
      <div className="relative flex items-center justify-between font-mono text-[10px] tracking-[0.14em] uppercase text-muted">
        <span>FASTAPI REST SERVICE</span>
        <span className="text-accent-text">SWAGGER UI</span>
      </div>

      <div className="relative my-auto space-y-2 font-mono text-[10px]">
        <div className="flex items-center justify-between rounded-lg border border-border bg-surface px-3 py-2 text-muted">
          <span>POST /shorten</span>
          <span className="text-emerald-400">201 CREATED</span>
        </div>
        <div className="flex items-center justify-between rounded-lg border border-accent/40 bg-accent/10 px-3 py-2 text-text">
          <span>GET /{'{alias}'}</span>
          <span className="text-accent-text">307 REDIRECT</span>
        </div>
      </div>

      <div className="relative flex items-center justify-between font-mono text-[10px] tracking-[0.1em] uppercase text-muted">
        <span>SQLAlchemy · Pydantic</span>
        <span>Click Tracking · TTL</span>
      </div>
    </div>
  );
}

const CARD_GRAPHICS = {
  ai360: Ai360CardGraphic,
  los: LosCardGraphic,
  tradeflow: TradeFlowCardGraphic,
  finlytics: FinlyticsCardGraphic,
  'qa-platform': QaPlatformCardGraphic,
  'agri-diagnose': AgriDiagnoseCardGraphic,
  pixelpress: PixelPressCardGraphic,
  'insight-intellect': InsightIntellectCardGraphic,
  'task-manager': TaskManagerCardGraphic,
  'url-shortener': UrlShortenerCardGraphic,
};

/**
 * Renders the project's preview visual with a GSAP-driven SVG displacement
 * distortion wave on hover (disabled when `prefers-reduced-motion` is active).
 */
export function ProjectCardVisual({ slug, isHovered }) {
  const filterId = useId().replace(/:/g, '');
  const prefersReducedMotion = useReducedMotion();
  const isFinePointer = useFinePointer();
  const enableDistortion = isFinePointer && !prefersReducedMotion;

  const contentRef = useRef(null);
  const dispRef = useRef(null);
  const turbRef = useRef(null);

  useEffect(() => {
    const content = contentRef.current;
    const disp = dispRef.current;
    const turb = turbRef.current;
    if (!content || !disp || !turb) return undefined;

    if (!enableDistortion) {
      content.style.filter = '';
      gsap.set(content, { scale: 1 });
      return undefined;
    }

    if (isHovered) {
      content.style.filter = `url(#${filterId})`;
      const tl = gsap.timeline();
      tl.fromTo(
        disp,
        { attr: { scale: 0 } },
        { attr: { scale: 26 }, duration: 0.28, ease: 'power2.out' },
      )
        .to(disp, { attr: { scale: 8 }, duration: 0.45, ease: 'power2.out' })
        .to(
          turb,
          { attr: { baseFrequency: '0.028 0.055' }, duration: 0.6, ease: 'sine.out' },
          0,
        )
        .to(content, { scale: 1.035, duration: 0.55, ease: 'power3.out' }, 0);

      return () => tl.kill();
    }

    const tl = gsap.timeline({
      onComplete: () => {
        content.style.filter = '';
      },
    });
    tl.to(disp, { attr: { scale: 0 }, duration: 0.35, ease: 'power2.out' }).to(
      content,
      { scale: 1, duration: 0.4, ease: 'power3.out' },
      0,
    );

    return () => tl.kill();
  }, [isHovered, filterId, enableDistortion]);

  const Graphic = CARD_GRAPHICS[slug] ?? FinlyticsCardGraphic;

  return (
    <div className="relative aspect-[16/9] w-full overflow-hidden rounded-xl border border-border/80 bg-bg">
      <svg aria-hidden="true" className="absolute h-0 w-0">
        <defs>
          <filter id={filterId} x="-10%" y="-10%" width="120%" height="120%">
            <feTurbulence
              ref={turbRef}
              type="fractalNoise"
              baseFrequency="0.018 0.04"
              numOctaves="2"
              result="noise"
            />
            <feDisplacementMap
              ref={dispRef}
              in="SourceGraphic"
              in2="noise"
              scale="0"
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>
        </defs>
      </svg>

      <div ref={contentRef} className="h-full w-full will-change-transform">
        <Graphic />
      </div>
    </div>
  );
}
