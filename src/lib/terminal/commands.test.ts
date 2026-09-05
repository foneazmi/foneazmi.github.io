import { describe, it, expect, vi } from 'vitest';
import {
  BOOT_LINES,
  COMMAND_NAMES,
  executeCommand,
  getCompletions,
  parseInput,
  skillPct,
  THEMES,
  type CommandContext,
} from './commands';
import { mockMeData } from '@/test/mocks';

const makeCtx = (overrides: Partial<CommandContext> = {}): CommandContext => ({
  data: mockMeData,
  history: [],
  theme: 'green',
  setTheme: vi.fn(),
  ...overrides,
});

describe('parseInput', () => {
  it('should split command and args, lowercasing the command', () => {
    expect(parseInput('Open 2 extra')).toEqual({
      cmd: 'open',
      args: ['2', 'extra'],
    });
  });

  it('should return empty for blank input', () => {
    expect(parseInput('   ')).toEqual({ cmd: '', args: [] });
  });
});

describe('getCompletions', () => {
  it('should complete a unique prefix', () => {
    expect(getCompletions('cont')).toEqual(['contact']);
  });

  it('should list all matching commands for an ambiguous prefix', () => {
    expect(getCompletions('c').sort()).toEqual(
      ['cat', 'clear', 'contact'].sort()
    );
  });

  it('should not complete when args are present', () => {
    expect(getCompletions('open 1')).toEqual([]);
  });
});

describe('skillPct', () => {
  it('should be deterministic and within 60–99', () => {
    expect(skillPct('React')).toBe(skillPct('React'));
    mockMeData.skills.forEach((skill) => {
      expect(skillPct(skill)).toBeGreaterThanOrEqual(60);
      expect(skillPct(skill)).toBeLessThanOrEqual(99);
    });
  });
});

describe('executeCommand', () => {
  it('should return no lines for empty input', () => {
    expect(executeCommand('', makeCtx()).lines).toEqual([]);
    expect(executeCommand('   ', makeCtx()).lines).toEqual([]);
  });

  it('should render help with every command', () => {
    const { lines } = executeCommand('help', makeCtx());
    const kv = lines.filter((l) => l.type === 'kv');
    expect(kv).toHaveLength(COMMAND_NAMES.length);
  });

  it('should render about with profile data', () => {
    const { lines } = executeCommand('about', makeCtx());
    const kv = lines.filter((l) => l.type === 'kv');
    expect(kv.some((l) => l.type === 'kv' && l.value === mockMeData.name)).toBe(
      true
    );
    expect(lines.some((l) => l.type === 'text' && l.text === mockMeData.description)).toBe(true);
  });

  it('should render a skillbar for each skill', () => {
    const { lines } = executeCommand('skills', makeCtx());
    const bars = lines.filter((l) => l.type === 'skillbar');
    expect(bars).toHaveLength(mockMeData.skills.length);
  });

  it('should render experience with date ranges', () => {
    const { lines } = executeCommand('experience', makeCtx());
    const text = lines.map((l) => ('text' in l ? l.text : '')).join('\n');
    expect(text).toContain('Tech Company A');
    expect(text).toContain('Present');
  });

  it('should list all projects with indexes', () => {
    const { lines } = executeCommand('projects', makeCtx());
    const text = lines.map((l) => ('text' in l ? l.text : '')).join('\n');
    mockMeData.portfolio.forEach((item, i) => {
      expect(text).toContain(`[${String(i + 1).padStart(2, '0')}] ${item.title}`);
    });
  });

  it('should open a project by number with its link', () => {
    const { lines } = executeCommand('open 1', makeCtx());
    const link = lines.find((l) => l.type === 'link');
    expect(link).toEqual({
      type: 'link',
      label: 'url',
      text: mockMeData.portfolio[0].link,
      href: mockMeData.portfolio[0].link,
    });
  });

  it('should error on an invalid project number', () => {
    const { lines } = executeCommand('open 99', makeCtx());
    expect(lines[0].type).toBe('error');
  });

  it('should render only enabled contacts as links', () => {
    const { lines } = executeCommand('contact', makeCtx());
    const links = lines.filter((l) => l.type === 'link');
    const enabled = mockMeData.contacts.filter((c) => c.enable);
    expect(links).toHaveLength(enabled.length);
    // Telegram is disabled in the mocks
    expect(
      links.some((l) => l.type === 'link' && l.href.includes('t.me'))
    ).toBe(false);
  });

  it('should switch theme and call setTheme', () => {
    const setTheme = vi.fn();
    const { lines } = executeCommand('theme amber', makeCtx({ setTheme }));
    expect(setTheme).toHaveBeenCalledWith('amber');
    expect(lines[0].type).toBe('success');
  });

  it('should reject unknown themes', () => {
    const setTheme = vi.fn();
    const { lines } = executeCommand('theme neon', makeCtx({ setTheme }));
    expect(setTheme).not.toHaveBeenCalled();
    expect(lines[0].type).toBe('error');
    expect(lines[0].type === 'error' && lines[0].text).toContain(THEMES.join(' · '));
  });

  it('should clear the screen', () => {
    const result = executeCommand('clear', makeCtx());
    expect(result.clear).toBe(true);
    expect(result.lines).toEqual([]);
  });

  it('should grant permission for sudo hire-me', () => {
    const { lines } = executeCommand('sudo hire-me', makeCtx());
    expect(lines[0].type).toBe('success');
  });

  it('should deny plain sudo', () => {
    const { lines } = executeCommand('sudo rm everything', makeCtx());
    expect(lines[0].type).toBe('error');
  });

  it('should survive rm -rf /', () => {
    const { lines } = executeCommand('rm -rf /', makeCtx());
    expect(lines[0].type).toBe('success');
  });

  it('should show history entries', () => {
    const { lines } = executeCommand('history', makeCtx({ history: ['help', 'about'] }));
    const text = lines.map((l) => ('text' in l ? l.text : '')).join('\n');
    expect(text).toContain('1  help');
    expect(text).toContain('2  about');
  });

  it('should report unknown commands', () => {
    const { lines } = executeCommand('definitely-not-a-command', makeCtx());
    expect(lines[0].type).toBe('error');
    expect(lines[0].type === 'error' && lines[0].text).toContain(
      'definitely-not-a-command'
    );
  });

  it('should cat known files and reject unknown ones', () => {
    expect(executeCommand('cat about.txt', makeCtx()).lines.length).toBeGreaterThan(0);
    const missing = executeCommand('cat nope.md', makeCtx());
    expect(missing.lines[0].type).toBe('error');
  });

  it('should have boot lines ending with the help hint', () => {
    expect(BOOT_LINES[BOOT_LINES.length - 1]).toContain('help');
  });
});
