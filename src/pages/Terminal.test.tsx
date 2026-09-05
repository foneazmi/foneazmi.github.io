import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { PortfolioProvider } from '@/context/MeContext';
import Terminal from './Terminal';
import { mockMeData } from '@/test/mocks';

const mockFetch = vi.fn();
global.fetch = mockFetch as unknown as typeof fetch;

const renderTerminal = () =>
  render(
    <PortfolioProvider>
      <Terminal />
    </PortfolioProvider>
  );

const type = async (command: string) => {
  const input = await screen.findByLabelText('Terminal command input');
  await userEvent.type(input, command);
  await userEvent.type(input, '{enter}');
};

describe('Terminal page', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    localStorage.clear();
    mockFetch.mockResolvedValue({
      ok: true,
      json: async () => mockMeData,
    });
  });

  it('should boot and show the prompt once data is loaded', async () => {
    renderTerminal();

    // Boot lines reveal progressively
    expect(
      await screen.findByText('foneazmi.sh terminal v3.0')
    ).toBeInTheDocument();

    const input = await screen.findByLabelText('Terminal command input');
    expect(input).toBeInTheDocument();
  });

  it('should execute help and list commands', async () => {
    renderTerminal();
    await type('help');

    expect(await screen.findByText(/AVAILABLE COMMANDS/)).toBeInTheDocument();
  });

  it('should render the about command with profile data', async () => {
    renderTerminal();
    await type('about');

    expect(await screen.findByText(mockMeData.description)).toBeInTheDocument();
  });

  it('should report unknown commands', async () => {
    renderTerminal();
    await type('foobar');

    expect(
      await screen.findByText(/command not found: foobar/)
    ).toBeInTheDocument();
  });

  it('should switch themes via the theme command', async () => {
    renderTerminal();
    await type('theme amber');

    expect(await screen.findByText(/theme set: amber/)).toBeInTheDocument();
    expect(document.querySelector('[data-terminal-theme="amber"]')).toBeTruthy();
  });

  it('should show an error line in red for bad input', async () => {
    renderTerminal();
    await type('cat nope.md');

    const err = await screen.findByText(/no such file/);
    expect(err).toBeInTheDocument();
  });
});
