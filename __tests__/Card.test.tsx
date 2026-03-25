import { render, screen } from "@testing-library/react";
import Card from "../components/Card/Card";
import { locations } from "../data/mockData";

// Use the first location fixture for all Card tests
const location = locations[0]; // Paris

describe("Card", () => {
  it("renders the country label", () => {
    render(<Card location={location} />);
    expect(screen.getByText(location.country)).toBeInTheDocument();
  });

  it("renders the city as a heading", () => {
    render(<Card location={location} />);
    expect(
      screen.getByRole("heading", { name: location.city })
    ).toBeInTheDocument();
  });

  it("renders the short description text", () => {
    render(<Card location={location} />);
    // Description is present in the DOM (hidden via CSS, but accessible)
    expect(screen.getByText(location.description)).toBeInTheDocument();
  });

  it("renders an 'Explore More' link pointing to the correct detail page", () => {
    render(<Card location={location} />);
    // The link's accessible name is the aria-label ("Explore PARIS, FRANCE"),
    // not the visible text, because aria-label overrides text content.
    const link = screen.getByRole("link", {
      name: new RegExp(`explore ${location.city}`, "i"),
    });
    expect(link).toBeInTheDocument();
    expect(link).toHaveAttribute("href", `/${location.id}`);
  });

  it("the Explore More link has a descriptive aria-label", () => {
    render(<Card location={location} />);
    const link = screen.getByRole("link", {
      name: new RegExp(`explore ${location.city}`, "i"),
    });
    expect(link).toBeInTheDocument();
  });
});
