import { memo } from 'react';
import type { TerminalLine } from '@/lib/terminal/commands';

/**
 * Renders one structured output line from the command engine.
 */
export const OutputLine = memo(({ line }: { line: TerminalLine }) => {
  switch (line.type) {
    case 'blank':
      return <div className="h-4" aria-hidden="true" />;

    case 'heading':
      return (
        <p className="mt-4 font-bold tracking-widest text-accent">{line.text}</p>
      );

    case 'muted':
      return <p className="text-dim">{line.text}</p>;

    case 'success':
      return <p className="font-bold text-accent">✓ {line.text}</p>;

    case 'error':
      return <p className="font-bold" style={{ color: '#ff5f5f' }}>
        ✗ {line.text}
      </p>;

    case 'kv':
      return (
        <p className="whitespace-pre-wrap">
          <span className="text-dim">{line.label}</span>
          <span className="text-dim">  : </span>
          <span className="text-accent">{line.value}</span>
        </p>
      );

    case 'skillbar': {
      const filled = Math.round((line.pct / 100) * 22);
      return (
        <p className="whitespace-pre-wrap">
          <span className="text-accent">{line.skill.padEnd(14, ' ')}</span>
          <span className="text-dim">[</span>
          <span>{'█'.repeat(filled)}</span>
          <span className="text-dim">{'░'.repeat(22 - filled)}</span>
          <span className="text-dim">]</span>
          <span className="text-dim"> {line.pct}%</span>
        </p>
      );
    }

    case 'link':
      return (
        <p className="whitespace-pre-wrap">
          <span className="text-dim">[{line.label}] </span>
          <a
            href={line.href}
            target="_blank"
            rel="noreferrer noopener"
            className="underline decoration-dotted underline-offset-4 transition-colors hover:text-accent"
          >
            {line.text}
          </a>
        </p>
      );

    case 'ascii':
      return (
        <p
          className="whitespace-pre font-crt leading-[1.05] text-accent"
          style={{ fontSize: 'clamp(1rem, 2.6vw, 1.5rem)' }}
        >
          {line.text}
        </p>
      );

    case 'text':
    default:
      return <p className="whitespace-pre-wrap">{line.text}</p>;
  }
});

// Keep OutputLine exported as the single renderer entry point
OutputLine.displayName = 'OutputLine';
