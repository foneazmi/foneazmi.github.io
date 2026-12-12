import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { BrowserRouter } from "react-router-dom";
import { PortfolioProvider } from "@/context/MeContext";
import Experience from "./Experience";

const renderExperience = () =>
  render(
    <BrowserRouter>
      <PortfolioProvider>
        <Experience />
      </PortfolioProvider>
    </BrowserRouter>
  );

describe("Experience Page", () => {
  it("renders the experience page immediately", () => {
    renderExperience();

    expect(
      screen.getByRole("heading", { name: "Experience" })
    ).toBeInTheDocument();
    expect(
      screen.queryByRole("status", { name: "Loading experience" })
    ).not.toBeInTheDocument();
  });

  it("renders static work history", () => {
    renderExperience();

    expect(
      screen.getByText("Appfuxion")
    ).toBeInTheDocument();
    expect(screen.getByText("Senior Software Developer")).toBeInTheDocument();
    expect(document.querySelectorAll("time").length).toBeGreaterThan(0);
  });

  it("sets experience SEO metadata", () => {
    renderExperience();

    expect(document.title).toBe("Experience | Farkhan Azmi");
    expect(document.querySelector('link[rel="canonical"]')).toHaveAttribute(
      "href",
      "https://foneazmi.github.io/experience",
    );
  });
});
