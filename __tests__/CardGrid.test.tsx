import { render, screen } from "@testing-library/react";
import CardGrid from "../components/CardGrid/CardGrid";
import { locations } from "../data/mockData";

describe("CardGrid", () => {
  it("renders a labelled section", () => {
    render(<CardGrid locations={locations} />);
    expect(
      screen.getByRole("region", { name: /explore our locations/i })
    ).toBeInTheDocument();
  });

  it("renders a card for each location", () => {
    render(<CardGrid locations={locations} />);
    // Each card exposes its city as a heading
    locations.forEach((loc) => {
      expect(screen.getByRole("heading", { name: loc.city })).toBeInTheDocument();
    });
  });

  it("renders the correct number of list items", () => {
    render(<CardGrid locations={locations} />);
    // role="list" with role="listitem" children
    const items = screen.getAllByRole("listitem");
    expect(items).toHaveLength(locations.length);
  });

  it("renders an Explore link for every location", () => {
    render(<CardGrid locations={locations} />);
    // Each link's accessible name is the aria-label ("Explore CITY, COUNTRY")
    locations.forEach((loc) => {
      const link = screen.getByRole("link", {
        name: new RegExp(`explore ${loc.city}`, "i"),
      });
      expect(link).toBeInTheDocument();
      expect(link).toHaveAttribute("href", `/${loc.id}`);
    });
  });
});
