import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { BrowserRouter } from "react-router-dom";
import { PortfolioProvider } from "@/context/MeContext";
import Home from "./Home";

const renderHome = () =>
  render(
    <BrowserRouter>
      <PortfolioProvider>
        <Home />
      </PortfolioProvider>
    </BrowserRouter>,
  );

describe("Home Page", () => {
  it("renders the static profile immediately", () => {
    renderHome();

    expect(
      screen.getByRole("heading", { name: "Farkhan Azmi" }),
    ).toBeInTheDocument();
    expect(screen.getByText("Software Engineer")).toBeInTheDocument();
    expect(
      screen.queryByRole("status", { name: "Loading profile" }),
    ).not.toBeInTheDocument();
  });

  it("renders the static description and contact section", () => {
    renderHome();

    expect(
      screen.getByText(
        /Talented software engineer with \d+\+ years of work experience/,
      ),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: /contact/i }),
    ).toBeInTheDocument();
  });

  it("renders the profile photo accessibly", () => {
    renderHome();

    expect(
      screen.getByRole("img", { name: "Farkhan Azmi" }),
    ).toBeInTheDocument();
  });

  it("sets homepage SEO metadata", () => {
    renderHome();

    expect(document.title).toBe("Farkhan Azmi | Software Engineer");
    expect(document.querySelector('link[rel="canonical"]')).toHaveAttribute(
      "href",
      "https://foneazmi.github.io/",
    );
    expect(
      document.querySelector('meta[property="og:title"]'),
    ).toHaveAttribute("content", "Farkhan Azmi | Software Engineer");
  });
});
