import { act, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import ImageSlider from "../components/ImageSlider/ImageSlider";
import { SliderSlide } from "../data/mockData";

const slides: SliderSlide[] = [
  { id: "1", caption: "Caption one" },
  { id: "2", caption: "Caption two" },
  { id: "3", caption: "Caption three" },
];

describe("ImageSlider", () => {
  it("renders nothing when slides array is empty", () => {
    const { container } = render(<ImageSlider slides={[]} />);
    expect(container.firstChild).toBeNull();
  });

  it("shows the first slide caption on mount", () => {
    render(<ImageSlider slides={slides} />);
    expect(screen.getByText("Caption one")).toBeInTheDocument();
  });

  it("has accessible Previous and Next buttons", () => {
    render(<ImageSlider slides={slides} />);
    expect(screen.getByRole("button", { name: /previous slide/i })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /next slide/i })).toBeInTheDocument();
  });

  it("advances to the next slide when the Next button is clicked", async () => {
    const user = userEvent.setup();
    render(<ImageSlider slides={slides} />);

    await act(async () => {
      await user.click(screen.getByRole("button", { name: /next slide/i }));
    });

    expect(await screen.findByText("Caption two")).toBeInTheDocument();
  });

  it("wraps from the last slide back to the first on Next", async () => {
    const user = userEvent.setup();
    render(<ImageSlider slides={slides} />);

    const next = screen.getByRole("button", { name: /next slide/i });
    // Click through all 3 slides — third click wraps around
    await act(async () => {
      await user.click(next);
      await user.click(next);
      await user.click(next);
    });

    expect(await screen.findByText("Caption one")).toBeInTheDocument();
  });

  it("goes back to the previous slide when the Prev button is clicked", async () => {
    const user = userEvent.setup();
    render(<ImageSlider slides={slides} />);

    // First go to slide 2
    await act(async () => {
      await user.click(screen.getByRole("button", { name: /next slide/i }));
      // Then go back to slide 1
      await user.click(screen.getByRole("button", { name: /previous slide/i }));
    });

    expect(await screen.findByText("Caption one")).toBeInTheDocument();
  });

  it("wraps from the first slide to the last on Previous", async () => {
    const user = userEvent.setup();
    render(<ImageSlider slides={slides} />);

    // Clicking Prev on the first slide should wrap to the last
    await act(async () => {
      await user.click(screen.getByRole("button", { name: /previous slide/i }));
    });

    expect(await screen.findByText("Caption three")).toBeInTheDocument();
  });

  it("disables both arrows when there is only one slide", () => {
    render(<ImageSlider slides={[slides[0]]} />);
    expect(screen.getByRole("button", { name: /previous slide/i })).toBeDisabled();
    expect(screen.getByRole("button", { name: /next slide/i })).toBeDisabled();
  });

  it("renders the figcaption with aria-live so screen readers announce changes", () => {
    render(<ImageSlider slides={slides} />);
    // figcaption is the element that carries aria-live, NOT the text node
    const caption = screen.getByText("Caption one").closest("figcaption");
    expect(caption).toHaveAttribute("aria-live", "polite");
  });
});
