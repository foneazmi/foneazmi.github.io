import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { BrowserRouter } from "react-router-dom";
import { PortfolioProvider } from "@/context/MeContext";
import Portfolio from "./Portfolio";

const renderPortfolio = () =>
  render(
    <BrowserRouter>
      <PortfolioProvider>
        <Portfolio />
      </PortfolioProvider>
    </BrowserRouter>
  );

describe("Portfolio Page", () => {
  it("renders the portfolio page immediately", () => {
    renderPortfolio();

    expect(
      screen.getByRole("heading", { name: "Portfolio" })
    ).toBeInTheDocument();
    expect(
      screen.queryByRole("status", { name: "Loading portfolio" })
    ).not.toBeInTheDocument();
  });

  it("renders static portfolio projects", () => {
    renderPortfolio();

    expect(screen.getByLabelText("Portfolio projects")).toBeInTheDocument();
    expect(screen.getByText("Stock Insight")).toBeInTheDocument();
    expect(screen.getByText("AppTrack")).toBeInTheDocument();
    expect(screen.getByRole("img", { name: "Stock Insight" })).toHaveAttribute(
      "src",
      "/images/frame_9_5uedrbv79w.webp"
    );
    expect(screen.getByRole("img", { name: "AppTrack" })).toHaveAttribute(
      "src",
      "/images/frame_5_wbdbksiofg.png"
    );
    expect(screen.getByRole("img", { name: "Dark Khan" })).toHaveAttribute(
      "src",
      "/images/dark-khan-java-preview-BH4y.svg"
    );
  });

  it("renders the portfolio page description", () => {
    renderPortfolio();

    expect(
      screen.getByText(/A collection of projects, apps, and experiments/i)
    ).toBeInTheDocument();
  });

  it("sets portfolio SEO metadata", () => {
    renderPortfolio();

    expect(document.title).toBe("Portfolio | Farkhan Azmi");
    expect(document.querySelector('link[rel="canonical"]')).toHaveAttribute(
      "href",
      "https://foneazmi.github.io/portfolio",
    );
  });
});
