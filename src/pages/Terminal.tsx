import {
  memo,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type FormEvent,
  type KeyboardEvent,
} from 'react';
import { useMe } from '@/context/MeContext';
import { OutputLine } from '@/components/terminal/OutputLine';
import {
  BOOT_LINES,
  executeCommand,
  getCompletions,
  type TerminalLine,
  type TerminalTheme,
} from '@/lib/terminal/commands';

const THEME_STORAGE_KEY = 'portfolio_terminal_theme';

const QUICK_COMMANDS = ['help', 'about', 'skills', 'experience', 'projects', 'contact'] as const;

interface HistoryBlock {
  id: number;
  input: string;
  lines: TerminalLine[];
}

const Terminal = memo(() => {
  const data = useMe();

  const [theme, setThemeState] = useState<TerminalTheme>(() => {
    if (typeof window === 'undefined') return 'green';
    const saved = localStorage.getItem(THEME_STORAGE_KEY) as TerminalTheme | null;
    return saved === 'amber' || saved === 'mono' ? saved : 'green';
  });

  const setTheme = useCallback((next: TerminalTheme) => {
    setThemeState(next);
    try {
      localStorage.setItem(THEME_STORAGE_KEY, next);
    } catch {
      /* private mode — theme just won't persist */
    }
  }, []);

  const [blocks, setBlocks] = useState<HistoryBlock[]>([]);
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState<number | null>(null);
  const [bootCount, setBootCount] = useState(0);

  const blockIdRef = useRef(0);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const ready = !data.loading;

  // Boot sequence — reveal lines one by one
  useEffect(() => {
    if (bootCount >= BOOT_LINES.length) return;
    const timeoutId = setTimeout(() => setBootCount((c) => c + 1), 170);
    return () => clearTimeout(timeoutId);
  }, [bootCount]);

  // Keep the latest output in view
  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    if (typeof el.scrollTo === 'function') {
      el.scrollTo({ top: el.scrollHeight });
    } else {
      el.scrollTop = el.scrollHeight;
    }
  }, [blocks, bootCount]);

  const execute = useCallback(
    (raw: string) => {
      const result = executeCommand(raw, { data, history, theme, setTheme });

      if (result.clear) {
        setBlocks([]);
      } else if (result.lines.length > 0) {
        setBlocks((prev) => [
          ...prev,
          { id: ++blockIdRef.current, input: raw, lines: result.lines },
        ]);
      }

      const trimmed = raw.trim();
      if (trimmed) {
        setHistory((prev) => [...prev, trimmed]);
      }
      setHistoryIndex(null);
      setInput('');
    },
    [data, history, theme, setTheme]
  );

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    execute(input);
  };

  const onKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (history.length === 0) return;
      const next = historyIndex === null ? history.length - 1 : Math.max(0, historyIndex - 1);
      setHistoryIndex(next);
      setInput(history[next]);
      return;
    }
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIndex === null) return;
      const next = historyIndex + 1;
      if (next >= history.length) {
        setHistoryIndex(null);
        setInput('');
      } else {
        setHistoryIndex(next);
        setInput(history[next]);
      }
      return;
    }
    if (e.key === 'Tab') {
      e.preventDefault();
      const matches = getCompletions(input);
      if (matches.length === 1) {
        setInput(`${matches[0]} `);
      } else if (matches.length > 1) {
        // Echo the partial input and list the matching commands
        setBlocks((prev) => [
          ...prev,
          {
            id: ++blockIdRef.current,
            input,
            lines: [{ type: 'text', text: matches.join('   ') }],
          },
        ]);
        setInput('');
      }
    }
  };

  const prompt = useMemo(() => 'visitor@foneazmi:~$', []);

  return (
    <div
      data-terminal-theme={theme}
      className="crt-screen crt-flicker relative flex h-screen w-full flex-col overflow-hidden font-mono text-sm sm:text-[15px]"
    >
      {/* CRT overlays */}
      <div className="crt-scanlines pointer-events-none absolute inset-0 z-20" aria-hidden="true" />
      <div className="crt-vignette pointer-events-none absolute inset-0 z-20" aria-hidden="true" />

      {/* Screen content */}
      <div
        ref={scrollRef}
        className="relative z-10 flex-1 overflow-y-auto px-4 pt-6 sm:px-8"
        onClick={() => inputRef.current?.focus()}
        role="log"
        aria-live="polite"
        aria-label="Terminal output"
      >
        <div className="mx-auto max-w-3xl pb-40">
          {/* Boot */}
          {BOOT_LINES.slice(0, bootCount).map((line, i) =>
            line === '' ? (
              <div key={`boot-${i}`} className="h-4" aria-hidden="true" />
            ) : (
              <p key={`boot-${i}`} className="boot-in text-dim">
                {line}
              </p>
            )
          )}

          {/* Executed commands + output */}
          {blocks.map((block) => (
            <div key={block.id} className="mb-4">
              {block.input && (
                <p className="whitespace-pre-wrap break-all">
                  <span className="text-dim">{prompt} </span>
                  <span className="text-accent">{block.input}</span>
                </p>
              )}
              {block.lines.map((line, i) => (
                <OutputLine key={`line-${i}`} line={line} />
              ))}
            </div>
          ))}

          {/* Live prompt */}
          {ready && (
            <form onSubmit={onSubmit} className="flex items-center gap-2">
              <label htmlFor="terminal-input" className="sr-only">
                Terminal command input
              </label>
              <span className="shrink-0 text-dim">{prompt}&nbsp;</span>
              <span className="relative inline-flex min-w-0 flex-1 items-center">
                <input
                  ref={inputRef}
                  id="terminal-input"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={onKeyDown}
                  autoComplete="off"
                  autoCapitalize="off"
                  spellCheck={false}
                  className="w-full bg-transparent text-accent caret-transparent outline-none"
                  aria-describedby="terminal-hint"
                />
                {/* Block caret positioned after the typed text */}
                <span
                  aria-hidden="true"
                  className="caret-blink pointer-events-none absolute h-[1.2em] w-[0.6em] bg-fg"
                  style={{ left: `${input.length}ch` }}
                />
              </span>
            </form>
          )}
        </div>
      </div>

      {/* Bottom bar: quick commands + theme switch */}
      <div className="relative z-10 border-t border-dim/30 bg-bg/80 backdrop-blur-sm">
        <div className="mx-auto flex max-w-3xl flex-wrap items-center gap-2 px-4 py-3 sm:px-8">
          {QUICK_COMMANDS.map((cmd) => (
            <button
              key={cmd}
              onClick={() => {
                execute(cmd);
                inputRef.current?.focus();
              }}
              disabled={!ready}
              className="border border-dim/50 px-3 py-1 font-mono text-xs text-fg transition-colors hover:border-fg hover:bg-fg/10 disabled:opacity-40"
            >
              {cmd}
            </button>
          ))}
          <span id="terminal-hint" className="sr-only">
            Type a command and press enter. Arrow up and down for history, tab to complete.
          </span>
          <div className="ml-auto flex items-center gap-1">
            {(['green', 'amber', 'mono'] as const).map((t) => (
              <button
                key={t}
                onClick={() => setTheme(t)}
                aria-pressed={theme === t}
                aria-label={`${t} theme`}
                className={`h-4 w-4 border border-dim/60 ${
                  theme === t ? 'bg-fg' : 'hover:bg-dim/40'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
});

Terminal.displayName = 'Terminal';

export default Terminal;
