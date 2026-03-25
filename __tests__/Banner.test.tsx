import { render, screen } from "@testing-library/react";
import Banner from "../components/Banner/Banner";

describe("Banner", () => {
  it("renders a section with an accessible label", () => {
    render(<Banner />);
    expect(screen.getByRole("region", { name: /hero banner/i })).toBeInTheDocument();
  });

  it("renders the main heading", () => {
    render(<Banner />);
    expect(
      screen.getByRole("heading", { level: 1, name: /valtech/i })
    ).toBeInTheDocument();
  });

  it("renders introductory body text", () => {
    render(<Banner />);
    // The paragraph contains at least some Lorem ipsum content
    expect(screen.getByText(/lorem ipsum/i)).toBeInTheDocument();
  });
});
