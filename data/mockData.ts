export interface SliderSlide {
  id: string;
  caption: string;
}

export interface Location {
  id: string;
  country: string;
  city: string;
  description: string;
  date: string;
  author: string;
  heroTagline: string;
  heroTitle: string;
  intro: string;
  quote: string;
  body: string;
  slides: SliderSlide[];
}

export const locations: Location[] = [
  {
    id: "paris",
    country: "FRANCE",
    city: "PARIS",
    description:
      "Maecenas efficitur tempus tincidunt. Praesent finibus elit vel, nec vestibulum tellus accumsan ni. Pellentesque mauris lorem, malesuada non nisl at arcu, convallis...",
    date: "June 23, 1999",
    author: "Duis Viverra",
    heroTagline: "Suspendisse potenti",
    heroTitle: "Quisque ut gravida mauris, a consequat est",
    intro:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec ac risus id massa posuere vehicula. Vivamus vitae cursus lectus. Donec interdum mi nulla, in consequat ex fringilla tristique.",
    quote:
      "Integer dignissim molestie odio quis hendrerit. Sed a nunc sit amet tellus euismod laoreet id ut leo. Suspendisse aliquam ipsum euismod posuere semper. Duis eros tortor, accumsan ut maximus vel, accumsan vitae neque. Nullam eu nibn est. Suspendisse dui enim, accumsan eget ullamcorper vel, dapibus at augue. Sed arcu diam, scelerisque eu lorem id, iaculis facilisis dui. Quisque vehicula purus eu hendrerit gravida. Pellentesque habitant morbi tristique senectus et netus et malesuada fames ac turpis egestas. Mauris lobortis porttitor tincidunt. Curabitur a commodo lectus, sed ultrices est.",
    body:
      "Aliquam malesuada velit nisl, quis porta massa bibendum ut. Pellentesque interdum purus felis, sit amet ullamcorper dolor mattis gravida. In non ullamcorper ex. Proin rutrum placerat tortor in sodales. Fusce egestas ac felis non egestas. Quisque id venenatis neque. Donec semper fermentum mi sodales efficitur. Aenean pellentesque eleifend sapien, at hendrerit purus cursus quis. Aenean commodo magna id egestas euismod. Donec finibus augue sodales est interdum tincidunt. Nulla malesuada sed ante a maximus. Etiam luctus vulputate felis at tristique.",
    slides: [
      {
        id: "1",
        caption:
          "Aliquam malesuada velit nisl, quis porta massa bibendum ut. Pellentesque interdum purus felis, sit amet ullamcorper dolor mattis gravida. In non ullamcorper ex. Proin rutrum placerat tortor in sodales.",
      },
      {
        id: "2",
        caption:
          "Integer dignissim molestie odio quis hendrerit. Sed a nunc sit amet tellus euismod laoreet. Suspendisse aliquam ipsum euismod posuere semper.",
      },
      {
        id: "3",
        caption:
          "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vivamus vitae cursus lectus. Donec interdum mi nulla.",
      },
    ],
  },
  {
    id: "berlin",
    country: "GERMANY",
    city: "BERLIN",
    description:
      "Maecenas efficitur tempus tincidunt. Praesent finibus elit vel, nec vestibulum tellus accumsan ni. Pellentesque mauris lorem, malesuada non nisl at arcu, convallis...",
    date: "March 15, 2001",
    author: "Klaus Müller",
    heroTagline: "Suspendisse potenti",
    heroTitle: "Morbi vehicula lorem vitae, volutpat magna commodo",
    intro:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec ac risus id massa posuere vehicula. Vivamus vitae cursus lectus. Donec interdum mi nulla, in consequat ex fringilla tristique.",
    quote:
      "Integer dignissim molestie odio quis hendrerit. Sed a nunc sit amet tellus euismod laoreet id ut leo. Suspendisse aliquam ipsum euismod posuere semper. Duis eros tortor, accumsan ut maximus vel, accumsan vitae neque.",
    body:
      "Aliquam malesuada velit nisl, quis porta massa bibendum ut. Pellentesque interdum purus felis, sit amet ullamcorper dolor mattis gravida. In non ullamcorper ex. Proin rutrum placerat tortor in sodales. Fusce egestas ac felis non egestas. Quisque id venenatis neque. Donec semper fermentum mi sodales efficitur. Aenean pellentesque eleifend sapien, at hendrerit purus cursus quis. Aenean commodo magna id egestas euismod.",
    slides: [
      {
        id: "1",
        caption:
          "Pellentesque interdum purus felis, sit amet ullamcorper dolor mattis gravida. In non ullamcorper ex.",
      },
      {
        id: "2",
        caption:
          "Integer dignissim molestie odio quis hendrerit. Sed a nunc sit amet tellus euismod laoreet.",
      },
    ],
  },
  {
    id: "buenos-aires",
    country: "ARGENTINA",
    city: "BUENOS AIRES",
    description:
      "Maecenas efficitur tempus tincidunt. Praesent finibus elit vel, nec vestibulum tellus accumsan ni. Pellentesque mauris lorem, malesuada non nisl at arcu, convallis...",
    date: "July 4, 2005",
    author: "María González",
    heroTagline: "Suspendisse potenti",
    heroTitle: "Quisque ut gravida mauris, a consequat est",
    intro:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec ac risus id massa posuere vehicula. Vivamus vitae cursus lectus. Donec interdum mi nulla, in consequat ex fringilla tristique.",
    quote:
      "Integer dignissim molestie odio quis hendrerit. Sed a nunc sit amet tellus euismod laoreet id ut leo. Suspendisse aliquam ipsum euismod posuere semper. Duis eros tortor, accumsan ut maximus vel, accumsan vitae neque.",
    body:
      "Aliquam malesuada velit nisl, quis porta massa bibendum ut. Pellentesque interdum purus felis, sit amet ullamcorper dolor mattis gravida. In non ullamcorper ex. Proin rutrum placerat tortor in sodales. Fusce egestas ac felis non egestas. Quisque id venenatis neque. Donec semper fermentum mi sodales efficitur. Aenean pellentesque eleifend sapien, at hendrerit purus cursus quis. Nulla malesuada sed ante a maximus. Etiam luctus vulputate felis at tristique.",
    slides: [
      {
        id: "1",
        caption:
          "Aliquam malesuada velit nisl, quis porta massa bibendum ut. Proin rutrum placerat tortor in sodales.",
      },
      {
        id: "2",
        caption:
          "In non ullamcorper ex. Pellentesque interdum purus felis, sit amet dolor mattis gravida.",
      },
      {
        id: "3",
        caption:
          "Fusce egestas ac felis non egestas. Quisque id venenatis neque. Donec semper fermentum mi.",
      },
    ],
  },
  {
    id: "stockholm",
    country: "SWEDEN",
    city: "STOCKHOLM",
    description:
      "Maecenas efficitur tempus tincidunt. Praesent finibus elit vel, nec vestibulum tellus accumsan ni. Pellentesque mauris lorem, malesuada non nisl at arcu, convallis...",
    date: "September 8, 2010",
    author: "Erik Lindqvist",
    heroTagline: "Suspendisse potenti",
    heroTitle: "Sed dictum elit at commodo laoreet aliquet",
    intro:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec ac risus id massa posuere vehicula. Vivamus vitae cursus lectus. Donec interdum mi nulla, in consequat ex fringilla tristique.",
    quote:
      "Integer dignissim molestie odio quis hendrerit. Sed a nunc sit amet tellus euismod laoreet id ut leo. Suspendisse aliquam ipsum euismod posuere semper. Duis eros tortor, accumsan ut maximus vel, accumsan vitae neque.",
    body:
      "Aliquam malesuada velit nisl, quis porta massa bibendum ut. Pellentesque interdum purus felis, sit amet ullamcorper dolor mattis gravida. In non ullamcorper ex. Proin rutrum placerat tortor in sodales. Fusce egestas ac felis non egestas. Quisque id venenatis neque. Donec semper fermentum mi sodales efficitur. Nulla malesuada sed ante a maximus. Etiam luctus vulputate felis at tristique.",
    slides: [
      {
        id: "1",
        caption:
          "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi aliqua.",
      },
      {
        id: "2",
        caption:
          "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat.",
      },
    ],
  },
  {
    id: "florianopolis",
    country: "BRAZIL",
    city: "FLORIANÓPOLIS",
    description:
      "Maecenas efficitur tempus tincidunt. Praesent finibus elit vel, nec vestibulum tellus accumsan ni. Pellentesque mauris lorem, malesuada non nisl at arcu, convallis...",
    date: "February 14, 2015",
    author: "Carlos Silva",
    heroTagline: "Suspendisse potenti",
    heroTitle: "Proin facilisis erat in augue blandit tincidunt",
    intro:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec ac risus id massa posuere vehicula. Vivamus vitae cursus lectus. Donec interdum mi nulla, in consequat ex fringilla tristique.",
    quote:
      "Integer dignissim molestie odio quis hendrerit. Sed a nunc sit amet tellus euismod laoreet id ut leo. Suspendisse aliquam ipsum euismod posuere semper. Duis eros tortor, accumsan ut maximus vel, accumsan vitae neque.",
    body:
      "Aliquam malesuada velit nisl, quis porta massa bibendum ut. Pellentesque interdum purus felis, sit amet ullamcorper dolor mattis gravida. In non ullamcorper ex. Proin rutrum placerat tortor in sodales. Fusce egestas ac felis non egestas. Quisque id venenatis neque. Donec semper fermentum mi sodales efficitur. Aenean pellentesque eleifend sapien. Nulla malesuada sed ante a maximus. Etiam luctus vulputate felis at tristique.",
    slides: [
      {
        id: "1",
        caption:
          "Pellentesque habitant morbi tristique senectus et netus et malesuada fames ac turpis egestas.",
      },
      {
        id: "2",
        caption:
          "Donec vel neque at massa mattis hendrerit vel in nulla. Curabitur commodo sem.",
      },
    ],
  },
  {
    id: "london",
    country: "UNITED KINGDOM",
    city: "LONDON",
    description:
      "Maecenas efficitur tempus tincidunt. Praesent finibus elit vel, nec vestibulum tellus accumsan ni. Pellentesque mauris lorem, malesuada non nisl at arcu, convallis...",
    date: "November 11, 2018",
    author: "James Harper",
    heroTagline: "Suspendisse potenti",
    heroTitle: "Quisque ut gravida mauris, a consequat est",
    intro:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec ac risus id massa posuere vehicula. Vivamus vitae cursus lectus. Donec interdum mi nulla, in consequat ex fringilla tristique.",
    quote:
      "Integer dignissim molestie odio quis hendrerit. Sed a nunc sit amet tellus euismod laoreet id ut leo. Suspendisse aliquam ipsum euismod posuere semper. Duis eros tortor, accumsan ut maximus vel, accumsan vitae neque.",
    body:
      "Aliquam malesuada velit nisl, quis porta massa bibendum ut. Pellentesque interdum purus felis, sit amet ullamcorper dolor mattis gravida. In non ullamcorper ex. Proin rutrum placerat tortor in sodales. Fusce egestas ac felis non egestas. Quisque id venenatis neque. Donec semper fermentum mi sodales efficitur. Aenean commodo magna id egestas euismod. Donec finibus augue sodales est interdum tincidunt. Nulla malesuada sed ante a maximus.",
    slides: [
      {
        id: "1",
        caption:
          "In non ullamcorper ex. Proin rutrum placerat tortor in sodales. Fusce egestas ac felis.",
      },
      {
        id: "2",
        caption:
          "Aliquam malesuada velit nisl, quis porta massa bibendum ut. Proin rutrum tortor.",
      },
      {
        id: "3",
        caption:
          "Fusce egestas ac felis non egestas. Quisque id venenatis neque. Donec fermentum mi.",
      },
    ],
  },
];
