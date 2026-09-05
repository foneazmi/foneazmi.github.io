import type { MeData } from '@/types';
import { computeDateRange } from '@/lib/date-range';

/**
 * Pure terminal command engine — parses input and produces structured
 * output lines. No DOM/React here so everything is unit-testable.
 */

export type TerminalTheme = 'green' | 'amber' | 'mono';

export type TerminalLine =
  | { type: 'text'; text: string }
  | { type: 'muted'; text: string }
  | { type: 'success'; text: string }
  | { type: 'error'; text: string }
  | { type: 'heading'; text: string }
  | { type: 'blank' }
  | { type: 'kv'; label: string; value: string }
  | { type: 'skillbar'; skill: string; pct: number }
  | { type: 'link'; label: string; text: string; href: string }
  | { type: 'ascii'; text: string };

export interface CommandSpec {
  name: string;
  summary: string;
}

export interface CommandContext {
  data: MeData;
  history: string[];
  theme: TerminalTheme;
  setTheme: (theme: TerminalTheme) => void;
}

export interface CommandResult {
  lines: TerminalLine[];
  clear?: boolean;
}

export const COMMANDS: CommandSpec[] = [
  { name: 'help', summary: 'list available commands' },
  { name: 'about', summary: 'who is farkhan?' },
  { name: 'skills', summary: 'tech stack with proficiency bars' },
  { name: 'experience', summary: 'work history' },
  { name: 'projects', summary: 'list shipped projects' },
  { name: 'open', summary: 'open <n> — details + link for project n' },
  { name: 'contact', summary: 'reach out — links and handles' },
  { name: 'theme', summary: 'theme green|amber|mono' },
  { name: 'banner', summary: 'print the ascii banner' },
  { name: 'whoami', summary: 'identify the current user' },
  { name: 'ls', summary: 'list files in this directory' },
  { name: 'cat', summary: 'cat <file> — print a file' },
  { name: 'history', summary: 'show your command history' },
  { name: 'clear', summary: 'wipe the screen' },
  { name: 'sudo', summary: 'try your luck' },
];

export const COMMAND_NAMES = COMMANDS.map((c) => c.name);

export const THEMES: TerminalTheme[] = ['green', 'amber', 'mono'];

/** Deterministic pseudo-proficiency for a skill (60–99%) */
export const skillPct = (skill: string): number => {
  let hash = 0;
  for (let i = 0; i < skill.length; i++) {
    hash = (hash * 31 + skill.charCodeAt(i)) >>> 0;
  }
  return 60 + (hash % 40);
};

export const parseInput = (
  input: string
): { cmd: string; args: string[] } => {
  const parts = input.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return { cmd: '', args: [] };
  return { cmd: parts[0].toLowerCase(), args: parts.slice(1) };
};

export const getCompletions = (input: string): string[] => {
  const { cmd, args } = parseInput(input);
  if (cmd === '' || args.length > 0) return [];
  return COMMAND_NAMES.filter((name) => name.startsWith(cmd));
};

const pad2 = (n: number) => String(n).padStart(2, '0');

const renderBanner = (): TerminalLine[] => [
  { type: 'ascii', text: '███████╗███████╗' },
  { type: 'ascii', text: '██╔════╝██╔══██╗' },
  { type: 'ascii', text: '█████╗  ███████║' },
  { type: 'ascii', text: '██╔══╝  ██╔══██║' },
  { type: 'ascii', text: '██║     ██║  ██║' },
  { type: 'ascii', text: '╚═╝     ╚═╝  ╚═╝' },
  { type: 'muted', text: 'foneazmi.sh — portfolio terminal v3.0' },
  { type: 'blank' },
];

const renderAbout = (data: MeData): TerminalLine[] => [
  { type: 'heading', text: '// ABOUT' },
  { type: 'kv', label: 'name', value: data.name },
  { type: 'kv', label: 'role', value: data.job },
  { type: 'kv', label: 'location', value: 'Remote / Worldwide' },
  { type: 'blank' },
  { type: 'text', text: data.description },
];

const renderSkills = (data: MeData): TerminalLine[] => [
  { type: 'heading', text: '// SKILLS' },
  ...data.skills.map((skill) => ({
    type: 'skillbar' as const,
    skill,
    pct: skillPct(skill),
  })),
];

const renderExperience = (data: MeData): TerminalLine[] => [
  { type: 'heading', text: '// EXPERIENCE' },
  { type: 'blank' },
  ...data.experiences.flatMap((exp) => {
    const range = computeDateRange(exp.roles);
    return [
      {
        type: 'text' as const,
        text: `${exp.company}  ${range.startLabel} → ${range.endLabel}`,
      },
      ...exp.roles.map(
        (role) =>
          ({ type: 'muted' as const, text: `  ▸ ${role.role} — ${role.location}` } as TerminalLine)
      ),
      { type: 'blank' as const },
    ];
  }),
];

const renderProjects = (data: MeData): TerminalLine[] => [
  { type: 'heading', text: '// PROJECTS' },
  { type: 'blank' },
  ...data.portfolio.flatMap((item, index) => [
    {
      type: 'text' as const,
      text: `[${pad2(index + 1)}] ${item.title} — ${item.description}`,
    },
    ...(item.link
      ? [{ type: 'muted' as const, text: `     ↳ ${item.link}` }]
      : []),
  ]),
  { type: 'blank' },
  { type: 'muted', text: "tip: open <n> for details — e.g. `open 1`" },
];

const renderContact = (data: MeData): TerminalLine[] => [
  { type: 'heading', text: '// CONTACT' },
  { type: 'blank' },
  ...data.contacts
    .filter((c) => c.enable)
    .map((c) => ({
      type: 'link' as const,
      label: c.type,
      text: c.link,
      href: c.link,
    })),
  { type: 'blank' },
  { type: 'muted', text: 'response time: usually < 24h' },
];

const renderProjectDetail = (data: MeData, n: number): TerminalLine[] => {
  const item = data.portfolio[n - 1];
  if (!item) {
    return [
      {
        type: 'error',
        text: `open: no project #${n} — run \`projects\` to list them`,
      },
    ];
  }
  return [
    { type: 'heading', text: `// PROJECT [${pad2(n)}]` },
    { type: 'kv', label: 'title', value: item.title },
    { type: 'kv', label: 'desc', value: item.description },
    ...(item.stack && item.stack.length > 0
      ? [{ type: 'kv' as const, label: 'stack', value: item.stack.join(', ') }]
      : []),
    ...(item.link
      ? [{ type: 'link' as const, label: 'url', text: item.link, href: item.link }]
      : [{ type: 'muted' as const, text: 'no public link for this one' }]),
  ];
};

const renderHelp = (): TerminalLine[] => [
  { type: 'heading', text: '// AVAILABLE COMMANDS' },
  { type: 'blank' },
  ...COMMANDS.map((c) => ({
    type: 'kv' as const,
    label: c.name.padEnd(12, ' '),
    value: c.summary,
  })),
  { type: 'blank' },
  { type: 'muted', text: '↑/↓ history · tab complete · `clear` to wipe' },
];

export const executeCommand = (
  raw: string,
  ctx: CommandContext
): CommandResult => {
  const { cmd, args } = parseInput(raw);

  if (cmd === '') {
    return { lines: [] };
  }

  switch (cmd) {
    case 'help':
      return { lines: renderHelp() };

    case 'banner':
      return { lines: renderBanner() };

    case 'about':
      return { lines: renderAbout(ctx.data) };

    case 'skills':
      return { lines: renderSkills(ctx.data) };

    case 'experience':
      return { lines: renderExperience(ctx.data) };

    case 'projects':
      return { lines: renderProjects(ctx.data) };

    case 'open':
    case 'project': {
      const n = Number(args[0]);
      if (!Number.isInteger(n) || n <= 0) {
        return {
          lines: [
            {
              type: 'error',
              text: `${cmd}: expected a project number — try \`open 1\``,
            },
          ],
        };
      }
      return { lines: renderProjectDetail(ctx.data, n) };
    }

    case 'contact':
    case 'socials':
      return { lines: renderContact(ctx.data) };

    case 'theme': {
      const target = args[0] as TerminalTheme | undefined;
      if (!target) {
        return {
          lines: [
            { type: 'text', text: `current theme: ${ctx.theme}` },
            { type: 'muted', text: `options: ${THEMES.join(' · ')}` },
          ],
        };
      }
      if (!THEMES.includes(target)) {
        return {
          lines: [
            {
              type: 'error',
              text: `theme: unknown '${target}' — options: ${THEMES.join(' · ')}`,
            },
          ],
        };
      }
      ctx.setTheme(target);
      return { lines: [{ type: 'success', text: `theme set: ${target}` }] };
    }

    case 'whoami':
      return {
        lines: [
          { type: 'text', text: 'visitor — welcome to farkhan\'s machine' },
          { type: 'muted', text: "you look like a recruiter. type `contact`." },
        ],
      };

    case 'ls':
      return {
        lines: [
          {
            type: 'text',
            text: 'about.txt   skills.json   experience.log   projects/   contact.md   resume.pdf',
          },
        ],
      };

    case 'cat': {
      switch (args[0]) {
        case 'about.txt':
          return { lines: renderAbout(ctx.data) };
        case 'skills.json':
          return { lines: renderSkills(ctx.data) };
        case 'experience.log':
          return { lines: renderExperience(ctx.data) };
        case 'contact.md':
          return { lines: renderContact(ctx.data) };
        case 'resume.pdf':
          return {
            lines: [
              { type: 'error', text: 'cat: resume.pdf: binary file — humans only' },
            ],
          };
        default:
          return {
            lines: [
              { type: 'error', text: `cat: ${args[0] ?? ''}: no such file` },
            ],
          };
      }
    }

    case 'history':
      return {
        lines:
          ctx.history.length === 0
            ? [{ type: 'muted', text: 'history is empty' }]
            : ctx.history.map((h, i) => ({
                type: 'text' as const,
                text: `${String(i + 1).padStart(3, ' ')}  ${h}`,
              })),
      };

    case 'clear':
      return { lines: [], clear: true };

    case 'sudo':
      if (args.join(' ').includes('hire-me')) {
        return {
          lines: [
            { type: 'success', text: 'permission granted. opening contact channels…' },
            ...renderContact(ctx.data),
          ],
        };
      }
      return {
        lines: [
          {
            type: 'error',
            text: 'visitor is not in the sudoers file. this incident will be reported.',
          },
        ],
      };

    case 'rm':
      return {
        lines: [
          { type: 'success', text: 'nice try. this portfolio is immutable.' },
        ],
      };

    case 'exit':
      return {
        lines: [
          { type: 'text', text: 'there is no escape from a portfolio.' },
          { type: 'muted', text: "try `help` instead." },
        ],
      };

    case 'pwd':
      return { lines: [{ type: 'text', text: '/home/visitor/foneazmi' }] };

    case 'date':
      return { lines: [{ type: 'text', text: new Date().toString() }] };

    case 'echo':
      return { lines: [{ type: 'text', text: args.join(' ') }] };

    default:
      return {
        lines: [
          { type: 'error', text: `command not found: ${cmd}` },
          { type: 'muted', text: "type `help` to see what's available" },
        ],
      };
  }
};

export const BOOT_LINES = [
  'foneazmi.sh terminal v3.0',
  '© farkhan azmi — all rights reserved',
  '',
  'connecting to api.khan.my.id .............. OK',
  'mounting /dev/portfolio ................... OK',
  'loading profile ........................... OK',
  '',
  "type `help` to get started.",
];
