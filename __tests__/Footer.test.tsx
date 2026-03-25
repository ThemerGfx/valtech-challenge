import { render, screen } from "@testing-library/react";
import Footer from "../components/Footer/Footer";

describe("Footer", () => {
  it("renders the contentinfo landmark", () => {
    render(<Footer />);
    expect(screen.getByRole("contentinfo")).toBeInTheDocument();
  });

  it("displays the brand tagline", () => {
    render(<Footer />);
    expect(
      screen.getByText(/the experience innovation company/i)
    ).toBeInTheDocument();
  });
});
