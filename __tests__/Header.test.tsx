import { render, screen } from "@testing-library/react";
import Header from "../components/Header/Header";

// next/link renders a plain anchor in the test environment
describe("Header", () => {
  it("renders the landmark with role banner", () => {
    render(<Header />);
    expect(screen.getByRole("banner")).toBeInTheDocument();
  });

  it("renders the Valtech logo link pointing to /", () => {
    render(<Header />);
    const link = screen.getByRole("link", { name: /valtech/i });
    expect(link).toBeInTheDocument();
    expect(link).toHaveAttribute("href", "/");
  });

  it("has an accessible label on the logo link", () => {
    render(<Header />);
    const link = screen.getByRole("link", {
      name: /valtech – go to homepage/i,
    });
    expect(link).toBeInTheDocument();
  });
});
