import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  achievements,
  certifications,
  education,
  experience,
  profile,
  projects,
  skills,
  stats,
} from '../data/content';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { useLenis } from '../hooks/useSmoothScroll';
import { triggerConfettiBurst } from '../utils/confetti';
import {
  applyThemeWithCircularReveal,
  getActiveTheme,
  VALID_THEMES,
} from '../utils/themeTransition';

const COMMAND_LIST = [
  'help',
  'about',
  'projects',
  'skills',
  'experience',
  'education',
  'contact',
  'resume',
  'theme',
  'clear',
  'sudo hire me',
  'matrix',
  'coffee',
  'ai360',
];

const HELP_ITEMS = [
  ['help', 'List available commands'],
  ['about', 'Summary & key metrics'],
  ['projects', 'Clickable list of all projects'],
  ['ai360', 'AI360 architecture summary'],
  ['skills', 'Grouped technical stack'],
  ['experience', 'Work & field deployment timeline'],
  ['education', 'Degrees, achievements & certs'],
  ['contact', 'Email, LinkedIn & GitHub'],
  ['resume', 'Download resume PDF'],
  ['theme <mode>', 'neon | amber | light | default'],
  ['sudo hire me', 'Confetti + open email'],
  ['matrix', 'Digital rain snapshot'],
  ['coffee', 'Brew developer fuel'],
  ['clear', 'Clear terminal output'],
];

const COFFEE_ART = [
  '      ( (',
  '       ) )',
  '    ........',
  '    |      |]',
  '    \\      /',
  '     `----\'',
  '  [STATUS] Double espresso ready. Shipping AI + FinTech.',
];

const MATRIX_LINES = [
  '01010100 01010101 01010011 01001000 01000001 01010010',
  'REACT.JS :: ASP.NET CORE 8 :: LLAMA LLM :: UPI AUTOPAY',
  '10110010 01101101 11001010 00110101 10011100 01010111',
  'WAKE UP, RECRUITER... THE CODEBASE HAS YOU.',
];

function findLongestCommonPrefix(strings) {
  if (strings.length === 0) return '';
  let prefix = strings[0];
  for (let i = 1; i < strings.length; i += 1) {
    while (!strings[i].startsWith(prefix) && prefix.length > 0) {
      prefix = prefix.slice(0, -1);
    }
  }
  return prefix;
}

function getFocusableElements(container) {
  if (!container) return [];
  return Array.from(
    container.querySelectorAll(
      'button:not([disabled]), [href], input:not([disabled]), [tabindex]:not([tabindex="-1"])',
    ),
  ).filter((el) => el.offsetParent !== null || el === document.activeElement);
}

/**
 * Hidden power-user CRT terminal overlay toggled with the backtick (`) key
 * or a subtle top-right corner trigger button.
 */
export function TerminalOverlay() {
  const [isOpen, setIsOpen] = useState(false);
  const [inputValue, setInputValue] = useState('');
  const [entries, setEntries] = useState(() => [
    {
      id: 'welcome',
      kind: 'system',
      text: `${profile.name} // Portfolio Terminal v1.0. Type "help" to list commands.`,
    },
  ]);

  const historyRef = useRef([]);
  const historyIndexRef = useRef(-1);
  const draftRef = useRef('');
  const nextIdRef = useRef(1);

  const dialogRef = useRef(null);
  const inputRef = useRef(null);
  const scrollBodyRef = useRef(null);
  const previousFocusRef = useRef(null);

  const prefersReducedMotion = useReducedMotion();
  const lenis = useLenis();

  const orderedProjects = useMemo(
    () =>
      [...projects].sort(
        (a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)),
      ),
    [],
  );

  const closeTerminal = useCallback(() => {
    setIsOpen(false);
  }, []);

  const openTerminal = useCallback(() => {
    if (typeof document !== 'undefined') {
      previousFocusRef.current = document.activeElement;
    }
    setIsOpen(true);
  }, []);

  // Global backtick (`) toggle.
  useEffect(() => {
    const handleGlobalKeyDown = (event) => {
      if (event.key !== '`' || event.ctrlKey || event.metaKey || event.altKey) {
        return;
      }

      const target = event.target;
      const isOutsideTerminalInput =
        target instanceof Element &&
        target !== inputRef.current &&
        (target.matches('input, textarea, select') ||
          target.getAttribute('contenteditable') === 'true');

      if (isOutsideTerminalInput) return;

      event.preventDefault();
      if (isOpen) {
        closeTerminal();
      } else {
        openTerminal();
      }
    };

    window.addEventListener('keydown', handleGlobalKeyDown);
    return () => window.removeEventListener('keydown', handleGlobalKeyDown);
  }, [isOpen, openTerminal, closeTerminal]);

  // Lock scroll, manage focus, trap Tab, and close on Escape while open.
  useEffect(() => {
    if (!isOpen) return undefined;

    lenis?.lock();
    const focusTimer = window.setTimeout(() => {
      inputRef.current?.focus();
    }, 20);

    const handleModalKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        closeTerminal();
        return;
      }

      if (event.key !== 'Tab') return;

      const dialog = dialogRef.current;
      if (!dialog) return;

      // Let input handle forward Tab autocomplete when input has text.
      const isInputFocused = document.activeElement === inputRef.current;
      if (isInputFocused && !event.shiftKey && inputRef.current?.value.trim()) {
        return;
      }

      const focusables = getFocusableElements(dialog);
      if (focusables.length === 0) return;

      const first = focusables[0];
      const last = focusables[focusables.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener('keydown', handleModalKeyDown);

    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', handleModalKeyDown);
      lenis?.unlock();
      if (
        previousFocusRef.current instanceof HTMLElement &&
        document.contains(previousFocusRef.current)
      ) {
        previousFocusRef.current.focus();
      }
    };
  }, [isOpen, lenis, closeTerminal]);

  // Keep terminal scrolled to newest output.
  useEffect(() => {
    if (!isOpen) return;
    const container = scrollBodyRef.current;
    if (container) {
      container.scrollTop = container.scrollHeight;
    }
  }, [entries, isOpen]);

  const appendEntry = useCallback((entry) => {
    const id = `entry-${nextIdRef.current++}`;
    setEntries((prev) => [...prev, { id, ...entry }]);
  }, []);

  const handleJumpToProject = (slug) => {
    closeTerminal();
    window.setTimeout(() => {
      window.dispatchEvent(
        new CustomEvent('portfolio:scroll-to-project', { detail: { slug } }),
      );
    }, 80);
  };

  const executeCommand = (rawInput) => {
    const trimmed = rawInput.trim();
    if (!trimmed) return;

    const lower = trimmed.toLowerCase();
    historyRef.current = [...historyRef.current, trimmed];
    historyIndexRef.current = -1;
    draftRef.current = '';

    appendEntry({ kind: 'command', text: trimmed });

    if (lower === 'clear') {
      setEntries([]);
      return;
    }

    if (lower === 'help') {
      appendEntry({ kind: 'help' });
      return;
    }

    if (lower === 'about') {
      appendEntry({ kind: 'about' });
      return;
    }

    if (lower === 'projects') {
      appendEntry({ kind: 'projects' });
      return;
    }

    if (lower === 'skills') {
      appendEntry({ kind: 'skills' });
      return;
    }

    if (lower === 'experience') {
      appendEntry({ kind: 'experience' });
      return;
    }

    if (lower === 'education') {
      appendEntry({ kind: 'education' });
      return;
    }

    if (lower === 'contact') {
      appendEntry({ kind: 'contact' });
      return;
    }

    if (lower === 'resume') {
      appendEntry({ kind: 'resume' });
      const link = document.createElement('a');
      link.href = profile.resume;
      link.download = 'Tushar_Vagh_Resume.pdf';
      document.body.appendChild(link);
      link.click();
      link.remove();
      return;
    }

    if (lower === 'ai360') {
      appendEntry({ kind: 'ai360' });
      return;
    }

    if (lower === 'matrix') {
      appendEntry({ kind: 'matrix' });
      return;
    }

    if (lower === 'coffee') {
      appendEntry({ kind: 'coffee' });
      return;
    }

    if (lower === 'sudo hire me') {
      if (!prefersReducedMotion) {
        triggerConfettiBurst();
      }
      appendEntry({
        kind: 'system',
        text: `[sudo] Root access granted. Opening mail client for ${profile.email}...`,
      });
      const mailto = `mailto:${profile.email}?subject=${encodeURIComponent(
        `Let's work together, ${profile.name}`,
      )}`;
      window.location.href = mailto;
      return;
    }

    if (lower === 'theme' || lower.startsWith('theme ')) {
      const arg = lower.replace(/^theme\s*/, '').trim();
      if (!arg) {
        appendEntry({
          kind: 'system',
          text: `Active theme: ${getActiveTheme()}. Usage: theme <neon|amber|light|default>`,
        });
        return;
      }

      if (!VALID_THEMES.includes(arg)) {
        appendEntry({
          kind: 'error',
          text: `Unknown theme "${arg}". Available: neon, amber, light, default.`,
        });
        return;
      }

      const rect = dialogRef.current?.getBoundingClientRect();
      applyThemeWithCircularReveal(arg, {
        originX: rect ? rect.left + rect.width / 2 : undefined,
        originY: rect ? rect.top + rect.height / 2 : undefined,
        prefersReducedMotion,
      });
      appendEntry({
        kind: 'system',
        text: `Theme switched to "${arg}".`,
      });
      return;
    }

    appendEntry({
      kind: 'error',
      text: `Command not found: "${trimmed}". Type "help" to see available commands.`,
    });
  };

  const handleInputKeyDown = (event) => {
    if (event.key === 'Enter') {
      event.preventDefault();
      const val = inputValue;
      setInputValue('');
      executeCommand(val);
      return;
    }

    if (event.key === 'ArrowUp') {
      event.preventDefault();
      const history = historyRef.current;
      if (history.length === 0) return;

      if (historyIndexRef.current === -1) {
        draftRef.current = inputValue;
        historyIndexRef.current = history.length - 1;
      } else if (historyIndexRef.current > 0) {
        historyIndexRef.current -= 1;
      }
      setInputValue(history[historyIndexRef.current]);
      return;
    }

    if (event.key === 'ArrowDown') {
      event.preventDefault();
      const history = historyRef.current;
      if (historyIndexRef.current === -1) return;

      if (historyIndexRef.current < history.length - 1) {
        historyIndexRef.current += 1;
        setInputValue(history[historyIndexRef.current]);
      } else {
        historyIndexRef.current = -1;
        setInputValue(draftRef.current);
      }
      return;
    }

    if (event.key === 'Tab' && !event.shiftKey) {
      const current = inputValue.trimStart();
      if (!current) return;

      event.preventDefault();
      const lower = current.toLowerCase();

      if (lower.startsWith('theme ')) {
        const sub = lower.slice(6);
        const matches = VALID_THEMES.filter((t) => t.startsWith(sub));
        if (matches.length === 1) {
          setInputValue(`theme ${matches[0]}`);
        } else if (matches.length > 1) {
          setInputValue(`theme ${findLongestCommonPrefix(matches)}`);
          appendEntry({
            kind: 'system',
            text: `Themes: ${matches.join('  ')}`,
          });
        }
        return;
      }

      const matches = COMMAND_LIST.filter((cmd) => cmd.startsWith(lower));
      if (matches.length === 1) {
        const matched = matches[0];
        setInputValue(matched === 'theme' ? 'theme ' : matched);
      } else if (matches.length > 1) {
        setInputValue(findLongestCommonPrefix(matches));
        appendEntry({
          kind: 'system',
          text: matches.join('   '),
        });
      }
    }
  };

  const renderEntry = (entry) => {
    switch (entry.kind) {
      case 'command':
        return (
          <div className="flex items-center gap-2 text-[#ECE8E1]">
            <span className="text-accent">$</span>
            <span>{entry.text}</span>
          </div>
        );

      case 'error':
        return <p className="text-rose-400">{entry.text}</p>;

      case 'system':
        return <p className="text-emerald-400">{entry.text}</p>;

      case 'help':
        return (
          <div className="space-y-1.5">
            <p className="text-[#9BA1AE]">
              Available commands (Tab autocomplete · ↑/↓ history · Esc close):
            </p>
            <div className="grid grid-cols-1 gap-x-6 gap-y-1 sm:grid-cols-2">
              {HELP_ITEMS.map(([cmd, desc]) => (
                <div key={cmd} className="flex items-baseline gap-2.5">
                  <span className="w-28 shrink-0 text-accent sm:w-32">{cmd}</span>
                  <span className="text-[#9BA1AE]">{desc}</span>
                </div>
              ))}
            </div>
          </div>
        );

      case 'about':
        return (
          <div className="space-y-2">
            <p className="text-[#ECE8E1]">
              {profile.name} — <span className="text-accent">{profile.role}</span>
            </p>
            <p className="leading-relaxed text-[#9BA1AE]">{profile.summary}</p>
            <div className="flex flex-wrap gap-x-5 gap-y-1 pt-1 text-[#ECE8E1]">
              {stats.map((s) => (
                <span key={s.label}>
                  <span className="text-accent">
                    {s.value}
                    {s.suffix}
                  </span>{' '}
                  <span className="text-[#9BA1AE]">{s.label}</span>
                </span>
              ))}
            </div>
          </div>
        );

      case 'projects':
        return (
          <div className="space-y-2">
            <p className="text-[#9BA1AE]">Click any project to scroll to it:</p>
            <ul className="space-y-1">
              {orderedProjects.map((project) => (
                <li key={project.slug}>
                  <button
                    type="button"
                    onClick={() => handleJumpToProject(project.slug)}
                    data-cursor="pointer"
                    data-magnetic="false"
                    className="group flex w-full items-baseline justify-between gap-3 rounded px-2 py-1 text-left transition-colors hover:bg-accent/15 focus-visible:bg-accent/15"
                  >
                    <span>
                      <span className="text-accent">{project.number}.</span>{' '}
                      <span className="text-[#ECE8E1] group-hover:underline">
                        {project.title}
                      </span>{' '}
                      <span className="text-[#9BA1AE]">— {project.subtitle}</span>
                    </span>
                    <span className="shrink-0 text-[10px] uppercase text-accent">
                      Jump →
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        );

      case 'ai360': {
        const ai360 = projects.find((p) => p.slug === 'ai360');
        return (
          <div className="space-y-2 border-l-2 border-accent pl-3">
            <p className="text-[#ECE8E1]">
              {ai360?.title} — {ai360?.subtitle} ({ai360?.organization})
            </p>
            <p className="text-[#9BA1AE]">
              Flow: React.js Client → ASP.NET Core 8 Proxy (JWT + TOTP 2FA + RBAC) →
              5 Verification APIs (Aadhaar OTP, PAN, CIBIL, GST, Bank) → Llama LLM
              Scrutiny (Low / Moderate / High bilingual reports) → RocketPay UPI
              AutoPay.
            </p>
            <p className="text-[#9BA1AE]">
              Cache: SQL Server caching &amp; audit logs across 12+ multi-tenant
              modules.
            </p>
          </div>
        );
      }

      case 'skills':
        return (
          <div className="space-y-1.5">
            {Object.entries(skills).map(([group, list]) => (
              <div key={group}>
                <span className="text-accent">{group}:</span>{' '}
                <span className="text-[#9BA1AE]">{list.join(', ')}</span>
              </div>
            ))}
          </div>
        );

      case 'experience':
        return (
          <div className="space-y-3">
            {experience.map((exp, idx) => (
              <div key={`${exp.company}-${idx}`} className="space-y-0.5">
                <p className="text-[#ECE8E1]">
                  <span className="text-accent">{exp.company}</span> — {exp.role} (
                  {exp.period})
                </p>
                {exp.items.slice(0, 2).map((line) => (
                  <p key={line} className="pl-3 text-[#9BA1AE]">
                    • {line}
                  </p>
                ))}
              </div>
            ))}
          </div>
        );

      case 'education':
        return (
          <div className="space-y-2.5">
            {education.map((edu) => (
              <div key={edu.degree}>
                <p className="text-[#ECE8E1]">
                  {edu.degree} — <span className="text-accent">{edu.period}</span>
                </p>
                <p className="text-[#9BA1AE]">
                  {edu.school} ({edu.note})
                </p>
              </div>
            ))}
            <div className="pt-1">
              <p className="text-accent">Achievements:</p>
              {achievements.map((a) => (
                <p key={a.title} className="text-[#9BA1AE]">
                  • {a.title} ({a.place})
                </p>
              ))}
            </div>
            <div className="pt-1">
              <p className="text-accent">Certifications:</p>
              {certifications.map((c) => (
                <p key={c.title} className="text-[#9BA1AE]">
                  • {c.title} —{' '}
                  <a
                    href={c.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#ECE8E1] underline hover:text-accent"
                  >
                    Verify ↗
                  </a>
                </p>
              ))}
            </div>
          </div>
        );

      case 'contact':
        return (
          <div className="space-y-1">
            <p>
              <span className="text-accent">Email:</span>{' '}
              <a href={`mailto:${profile.email}`} className="text-[#ECE8E1] underline">
                {profile.email}
              </a>
            </p>
            <p>
              <span className="text-accent">LinkedIn:</span>{' '}
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#ECE8E1] underline"
              >
                {profile.linkedin}
              </a>
            </p>
            <p>
              <span className="text-accent">GitHub:</span>{' '}
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#ECE8E1] underline"
              >
                {profile.github}
              </a>
            </p>
          </div>
        );

      case 'resume':
        return (
          <p className="text-[#9BA1AE]">
            Downloading resume —{' '}
            <a
              href={profile.resume}
              download="Tushar_Vagh_Resume.pdf"
              className="text-accent underline"
            >
              click here if download didn&apos;t start
            </a>
            .
          </p>
        );

      case 'matrix':
        return (
          <div className="space-y-0.5 text-emerald-400">
            {MATRIX_LINES.map((line) => (
              <p key={line}>{line}</p>
            ))}
          </div>
        );

      case 'coffee':
        return (
          <pre className="whitespace-pre text-amber-300">
            {COFFEE_ART.join('\n')}
          </pre>
        );

      default:
        return null;
    }
  };

  return (
    <>
      {/* Subtle optional corner trigger button */}
      <button
        type="button"
        onClick={openTerminal}
        aria-label="Open interactive terminal"
        aria-expanded={isOpen}
        title="Open terminal (`)"
        data-cursor="pointer"
        className="fixed right-4 top-4 z-[70] inline-flex items-center gap-1.5 rounded-full border border-border bg-surface/85 px-3 py-1.5 font-mono text-[11px] text-muted backdrop-blur-md transition-colors hover:border-accent hover:text-text sm:right-6 sm:top-6"
      >
        <span className="text-accent">&gt;_</span>
        <span className="hidden sm:inline">term</span>
      </button>

      <AnimatePresence>
        {isOpen && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Interactive portfolio terminal"
            className="fixed inset-0 z-[92] flex items-center justify-center p-3 sm:p-6"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: prefersReducedMotion ? 0.01 : 0.2 }}
              onClick={closeTerminal}
              className="fixed inset-0 bg-black/75 backdrop-blur-sm"
            />

            <motion.div
              ref={dialogRef}
              initial={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, scale: 0.96, y: 12 }
              }
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, scale: 0.97, y: 8 }
              }
              transition={{ duration: prefersReducedMotion ? 0.01 : 0.22 }}
              data-lenis-prevent
              onClick={(event) => {
                if (
                  event.target instanceof Element &&
                  event.target.closest('button, a')
                ) {
                  return;
                }
                inputRef.current?.focus();
              }}
              className="relative z-10 flex h-[min(78dvh,560px)] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-accent/45 bg-[#080A0F]/95 font-mono text-xs text-[#ECE8E1] sm:text-[13px]"
              style={{
                boxShadow:
                  '0 0 48px color-mix(in srgb, var(--color-accent) 24%, transparent), inset 0 0 64px rgba(0, 0, 0, 0.75)',
              }}
            >
              {/* CRT Scanlines */}
              <div
                aria-hidden="true"
                className="crt-scanlines pointer-events-none absolute inset-0 z-20"
              />

              {/* Title bar */}
              <div className="relative z-10 flex items-center justify-between border-b border-white/10 bg-[#0D1017] px-4 py-3">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
                  <span className="ml-2 text-[11px] text-[#9BA1AE]">
                    tushar@portfolio:~
                  </span>
                </div>

                <button
                  type="button"
                  onClick={closeTerminal}
                  data-cursor="pointer"
                  data-magnetic="false"
                  aria-label="Close terminal"
                  className="rounded border border-white/15 px-2 py-0.5 text-[10px] tracking-[0.08em] uppercase text-[#9BA1AE] transition-colors hover:border-accent hover:text-[#ECE8E1]"
                >
                  Esc
                </button>
              </div>

              {/* Scrollable output */}
              <div
                ref={scrollBodyRef}
                className="relative z-10 flex-1 space-y-3 overflow-y-auto p-4 sm:p-5"
              >
                {entries.map((entry) => (
                  <div key={entry.id}>{renderEntry(entry)}</div>
                ))}
              </div>

              {/* Command prompt */}
              <div className="relative z-10 flex items-center gap-2 border-t border-white/10 bg-[#0D1017]/90 px-4 py-3 transition-colors focus-within:border-accent">
                <span aria-hidden="true" className="text-accent">
                  $
                </span>
                <label htmlFor="portfolio-terminal-input" className="sr-only">
                  Terminal command input
                </label>
                <input
                  ref={inputRef}
                  id="portfolio-terminal-input"
                  type="text"
                  value={inputValue}
                  onChange={(event) => setInputValue(event.target.value)}
                  onKeyDown={handleInputKeyDown}
                  placeholder="type 'help'..."
                  autoCapitalize="none"
                  autoComplete="off"
                  autoCorrect="off"
                  spellCheck={false}
                  className="w-full bg-transparent text-[#ECE8E1] placeholder:text-[#9BA1AE]/60 focus:outline-none"
                />
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
