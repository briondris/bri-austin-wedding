export interface WeekendEvent {
  id: string;
  day: string;
  name: string;
  time: string;
  /** For the timeline */
  shortTime: string;
  place: string;
  mapQuery: string;
  expect: string;
  attire: string;
  attireNote: string;
  images: { src: string; alt: string }[];
}

export const events: WeekendEvent[] = [
  {
    id: "welcome-dinner",
    day: "Friday, July 30",
    name: "Welcome Dinner",
    time: "6 – 9 pm",
    shortTime: "6 – 9 pm",
    place: "Starry Night Barn",
    mapQuery:
      "Starry Night Barn & Studios, 2363 N Jacobson Rd, Suttons Bay, MI 49682",
    expect:
      "Come hungry and ready to hang out. We're kicking off the weekend with a Mexican buffet and a relaxed night together at the beautiful Starry Night Barn.",
    attire: "Dressy casual",
    attireNote:
      "Casual, but still nice. Think flowy sundresses, fun prints, linen, or good jeans with a button-up. Bring that free summer spirit.",
    images: [],
  },
  {
    id: "wedding",
    day: "Saturday, July 31",
    name: "The Wedding",
    time: "Ceremony at 3:30 pm, celebrating until 10 pm",
    shortTime: "3:30 – 10 pm",
    place: "The Foxglove Farm",
    mapQuery: "The Foxglove Farm, 3300 N Putnam Rd, Suttons Bay, MI 49682",
    expect:
      "Everything happens at The Foxglove Farm, so once you're here, you're here for the night! We'll start with an outdoor ceremony in the meadow, then cocktail hour, a family-style dinner, and lots of dancing.",
    attire: "Cocktail attire with a retro twist",
    attireNote:
      "A step up from Friday. Think colorful midi or long dresses, dressy jumpsuits, or a suit or jacket. We love a '70s touch like velvet, florals, wide collars, or a little sparkle. Please skip white, ivory, and pale yellow.",
    images: [
      {
        src: "/images/details/wildflower-dresses.jpg",
        alt: "Friends in yellow, orange, and pink dresses walking through wildflowers",
      },
      {
        src: "/images/details/dance-floor.jpg",
        alt: "Guests in colorful satin dresses dancing under disco balls",
      },
    ],
  },
  {
    id: "after-party",
    day: "Saturday, July 31",
    name: "After Party",
    time: "11 pm – late",
    shortTime: "11 pm – late",
    place: "Anchor Inn",
    mapQuery: "Anchor Inn, 12068 S West Bay Shore Dr, Traverse City, MI 49684",
    expect:
      "The night keeps going at the Anchor Inn, and there will be a shuttle to and from.",
    attire: "Come as you are",
    attireNote:
      "Stay in your wedding outfit or change into something cozy. A sweater and comfy shoes are a good idea.",
    images: [],
  },
  {
    id: "breakfast",
    day: "Sunday, August 1",
    name: "Farewell Breakfast",
    time: "9:30 am – 12 pm",
    shortTime: "9:30 am – 12 pm",
    place: "Anchor Inn",
    mapQuery: "Anchor Inn, 12068 S West Bay Shore Dr, Traverse City, MI 49684",
    expect:
      "Stop by for a grab-and-go breakfast and one last hug before you head out.",
    attire: "Totally casual",
    attireNote: "Wear whatever you're traveling home in.",
    images: [],
  },
];

// Shown together below the After Party and Farewell Breakfast
export const anchorInnPhotos = [
  {
    src: "/images/details/campfire.jpg",
    alt: "Marshmallows roasting over a campfire",
  },
  {
    src: "/images/details/anchor-inn-lawn.jpg",
    alt: "White chairs around a fire pit on a big green lawn",
  },
];

export const jumpLinks = [
  { id: "colors", label: "Our Colors" },
  { id: "good-to-know", label: "Good to Know" },
  { id: "shuttle", label: "Shuttle" },
  { id: "timeline", label: "Timeline" },
  ...events.map(({ id, name }) => ({ id, label: name })),
];

export const palette = [
  { name: "Marigold", className: "bg-marigold" },
  { name: "Apricot", className: "bg-apricot" },
  { name: "Terracotta", className: "bg-terracotta" },
  { name: "Copper Tulip", className: "bg-copperTulip" },
  { name: "Blood Orange", className: "bg-bloodOrange" },
  { name: "Moss Green", className: "bg-mossGreen" },
  { name: "Olive", className: "bg-olive" },
];

// Shades we ask guests to skip
export const bridalShades = [
  { name: "White", color: "#ffffff" },
  { name: "Ivory", color: "#f8f1de" },
  { name: "Pale Yellow", color: "#fdf9d8" },
];

export const goodToKnow = [
  {
    title: "Skip the stilettos",
    text: "The ceremony is on grass and the paths are gravel. Flats, wedges, or block heels will be much happier.",
  },
  {
    title: "Bring a layer",
    text: "July days are warm, but it can cool off in the woods and by the water once the sun goes down.",
  },
  {
    title: "Pack for outside",
    text: "Sunglasses, sunscreen, and bug spray will all come in handy.",
  },
];
