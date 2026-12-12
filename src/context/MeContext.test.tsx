import { describe, it, expect, vi } from "vitest";
import { renderHook } from "@testing-library/react";
import { PortfolioProvider, useMe } from "@/context/MeContext";
import type { ReactNode } from "react";

const wrapper = ({ children }: { children: ReactNode }) => (
  <PortfolioProvider>{children}</PortfolioProvider>
);

describe("MeContext", () => {
  it("provides static profile data without loading or errors", () => {
    const { result } = renderHook(() => useMe(), { wrapper });

    expect(result.current.loading).toBe(false);
    expect(result.current.error).toBeUndefined();
    expect(result.current.name).toBe("Farkhan Azmi");
    expect(result.current.job).toBe("Software Engineer");
    expect(result.current.contacts).not.toHaveLength(0);
    expect(result.current.portfolio).not.toHaveLength(0);
    expect(result.current.description).toContain(
      `with ${new Date().getFullYear() - result.current.year}+ years`
    );
  });

  it("does not call fetch when rendering or refetching static data", async () => {
    const fetchSpy = vi.fn();
    vi.stubGlobal("fetch", fetchSpy);

    try {
      const { result } = renderHook(() => useMe(), { wrapper });
      await result.current.refetch();

      expect(fetchSpy).not.toHaveBeenCalled();
    } finally {
      vi.unstubAllGlobals();
    }
  });

  it("throws when used outside the provider", () => {
    vi.spyOn(console, "error").mockImplementation(() => {});

    expect(() => renderHook(() => useMe())).toThrow(
      "useMe must be used within a PortfolioProvider"
    );
  });
});
