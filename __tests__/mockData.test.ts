import { locations } from "../data/mockData";

describe("mockData", () => {
  it("exports a non-empty locations array", () => {
    expect(locations.length).toBeGreaterThan(0);
  });

  it("every location has a unique id", () => {
    const ids = locations.map((l) => l.id);
    const uniqueIds = new Set(ids);
    expect(uniqueIds.size).toBe(locations.length);
  });

  it("every location has all required string fields", () => {
    const required = [
      "id",
      "country",
      "city",
      "description",
      "date",
      "author",
      "heroTagline",
      "heroTitle",
      "intro",
      "quote",
      "body",
    ] as const;

    locations.forEach((location) => {
      required.forEach((field) => {
        expect(typeof location[field]).toBe("string");
        expect(location[field].length).toBeGreaterThan(0);
      });
    });
  });

  it("every location has at least one slide", () => {
    locations.forEach((location) => {
      expect(location.slides.length).toBeGreaterThan(0);
    });
  });

  it("every slide has an id and a caption", () => {
    locations.forEach((location) => {
      location.slides.forEach((slide) => {
        expect(typeof slide.id).toBe("string");
        expect(typeof slide.caption).toBe("string");
        expect(slide.caption.length).toBeGreaterThan(0);
      });
    });
  });
});
