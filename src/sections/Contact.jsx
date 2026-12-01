import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { profile } from '../data/content';
import { useReducedMotion } from '../hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

const SOCIAL_LINKS = [
  { label: 'LinkedIn', href: profile.linkedin },
  { label: 'GitHub', href: profile.github },
];

async function copyTextToClipboard(text) {
  if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fall back to legacy execCommand copy below.
    }
  }

  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}

/**
 * Contact section featuring a large headline, magnetic email copy button
 * with "Copied" toast feedback, and social links with underline-wipe hover.
 */
export function Contact() {
  const sectionRef = useRef(null);
  const toastTimerRef = useRef(null);
  const [copied, setCopied] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return undefined;

    const items = section.querySelectorAll('.contact-reveal');
    if (prefersReducedMotion) {
      gsap.set(items, { clearProps: 'all', opacity: 1 });
      return undefined;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        items,
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          stagger: 0.08,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 80%',
            once: true,
          },
        },
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const handleCopyEmail = async () => {
    const success = await copyTextToClipboard(profile.email);
    if (!success) return;

    setCopied(true);
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setCopied(false);
    }, 2400);
  };

  return (
    <section
      ref={sectionRef}
      id="contact"
      aria-labelledby="contact-heading"
      className="section-space relative"
    >
      <div className="container-shell">
        <span className="contact-reveal label-mono flex items-center gap-2.5">
          <span aria-hidden="true" className="text-accent-text">
            05
          </span>
          <span>Contact</span>
        </span>

        <h2
          id="contact-heading"
          className="contact-reveal mt-4 max-w-5xl font-display font-bold tracking-[-0.04em] text-text"
          style={{
            fontSize: 'clamp(2.75rem, 1.4rem + 6.5vw, 7.25rem)',
            lineHeight: 0.94,
          }}
        >
          Let&apos;s build something
        </h2>

        <p className="contact-reveal mt-6 max-w-xl text-base text-muted sm:text-lg">
          Open to full-stack engineering roles, AI-powered fintech builds, and
          production product architecture.
        </p>

        <div className="contact-reveal mt-10 flex flex-col items-start gap-8 sm:mt-12">
          <button
            type="button"
            onClick={handleCopyEmail}
            data-cursor="pointer"
            data-magnetic-strength="0.32"
            aria-label={`Copy email address ${profile.email}`}
            className="group inline-flex max-w-full flex-wrap items-center gap-3.5 rounded-2xl border border-border bg-surface/90 px-5 py-4 text-left transition-colors hover:border-accent sm:px-7 sm:py-5"
          >
            <span className="font-display text-lg font-semibold tracking-[-0.02em] text-text break-all sm:text-2xl">
              {profile.email}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-bg/80 px-3 py-1 font-mono text-[11px] tracking-[0.08em] uppercase text-muted transition-colors group-hover:border-accent/60 group-hover:text-text">
              {copied ? (
                <>
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 rounded-full bg-emerald-400"
                  />
                  <span className="text-emerald-400">Copied</span>
                </>
              ) : (
                <>
                  <svg
                    aria-hidden="true"
                    width="12"
                    height="12"
                    viewBox="0 0 16 16"
                    fill="none"
                  >
                    <rect
                      x="5.5"
                      y="5.5"
                      width="8"
                      height="8"
                      rx="1.5"
                      stroke="currentColor"
                      strokeWidth="1.4"
                    />
                    <path
                      d="M10.5 3.5V3C10.5 2.17157 9.82843 1.5 9 1.5H3C2.17157 1.5 1.5 2.17157 1.5 3V9C1.5 9.82843 2.17157 10.5 3 10.5H3.5"
                      stroke="currentColor"
                      strokeWidth="1.4"
                      strokeLinecap="round"
                    />
                  </svg>
                  <span>Copy</span>
                </>
              )}
            </span>
          </button>

          <div className="flex flex-wrap items-center gap-x-8 gap-y-4">
            {SOCIAL_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="pointer"
                data-magnetic="true"
                className="group relative inline-flex items-center gap-2 pb-1.5 font-display text-lg font-medium tracking-[-0.02em] text-text transition-colors hover:text-accent sm:text-xl"
              >
                <span>{link.label}</span>
                <span
                  aria-hidden="true"
                  className="font-mono text-sm text-muted transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent"
                >
                  ↗
                </span>
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-0 left-0 h-[1.5px] w-full origin-right scale-x-0 bg-accent transition-transform duration-300 ease-out group-hover:origin-left group-hover:scale-x-100"
                />
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Copied Toast */}
      <AnimatePresence>
        {copied && (
          <motion.div
            role="status"
            aria-live="polite"
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 10, scale: 0.96 }}
            transition={{ duration: prefersReducedMotion ? 0.01 : 0.22 }}
            className="fixed bottom-6 left-1/2 z-[85] -translate-x-1/2 rounded-full border border-accent/60 bg-surface px-5 py-2.5 shadow-2xl"
          >
            <div className="flex items-center gap-2.5 font-mono text-xs tracking-[0.06em] text-text">
              <span
                aria-hidden="true"
                className="h-2 w-2 rounded-full bg-emerald-400"
              />
              <span>Copied</span>
              <span className="text-muted">— {profile.email}</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
