export interface Question {
  question: string;
  /** A paragraph, or a short point that starts with a bold label */
  answer: (string | { label: string; text: string })[];
  links?: { href: string; label: string }[];
}

export const questionGroups: { title: string; questions: Question[] }[] = [
  {
    title: "Getting Here & Staying",
    questions: [
      {
        question: "Where do I fly into?",
        answer: [
          "Cherry Capital Airport (TVC) in Traverse City is the closest. Our travel page has more on the airport, rental cars, and getting around.",
        ],
        links: [{ href: "/lodging#logistics", label: "See travel info" }],
      },
      {
        question: "Do I need to rent a car?",
        answer: [
          "Yes, plan on renting a car! This is a very small area, and there's **no Uber or Lyft** to count on. You'll need a car to get from Traverse City to where you're staying, and to get around all weekend.",
          {
            label: "Share a ride",
            text: "Team up with your people and carpool if you can.",
          },
          {
            label: "Coming solo?",
            text: "If you don't want to rent a car just for yourself, reach out to Bri or Austin. We can link you up with someone who has room in their car.",
          },
        ],
      },
      {
        question: "How long does it take to drive around the area?",
        answer: [
          "The Leelanau Peninsula isn't huge, but drives can take longer than you'd expect. Getting from the airport to where you're staying could take **as little as 15 minutes or up to an hour**, depending on where you book.",
          "Look up your drives ahead of time and give yourself some extra time, especially on the wedding day.",
        ],
      },
      {
        question: "What if I want to stay at the Anchor Inn?",
        answer: [
          "Reach out to Bri or Austin first. We'll let you know if any rooms are still available and send you the link to book.",
        ],
        links: [
          { href: "/lodging#anchor-inn", label: "See Anchor Inn details" },
        ],
      },
      {
        question: "Where can I eat or get groceries near where I'm staying?",
        answer: [
          "Whether you're at the Anchor Inn or an Airbnb, there are good options nearby. You'll find our favorite restaurants, cafés, and wineries on our things to do page.",
          "If you'd rather cook or stock up on snacks, our travel page has a list of local grocery stores and markets.",
        ],
        links: [
          { href: "/thingstodo?show=food", label: "See food and drinks" },
          { href: "/lodging#groceries", label: "See grocery stores" },
        ],
      },
      {
        question: "I'm staying a few days. What is there to do in the area?",
        answer: [
          "So much! There are wineries, hiking trails, beaches, and fun little towns to explore, like Leland, Traverse City, and Glen Arbor. We put together a list of our favorite spots.",
        ],
        links: [{ href: "/thingstodo", label: "See things to do" }],
      },
    ],
  },
  {
    title: "Shuttles & Parking",
    questions: [
      {
        question: "Is there a shuttle on Friday for the welcome dinner?",
        answer: [
          "No, the shuttle only runs on Saturday for the wedding. You'll need to get yourself to Starry Night Barn and back, and we encourage carpooling!",
        ],
      },
      {
        question: "Where do I park on Friday for the welcome dinner?",
        answer: ["There's parking at Starry Night Barn."],
        links: [
          { href: "/details#welcome-dinner", label: "See dinner details" },
        ],
      },
      {
        question: "Is there a shuttle on Saturday for the wedding?",
        answer: [
          "Yes! One shuttle bus will pick up at the Anchor Inn, then Suttons Bay, and head to The Foxglove Farm. It will bring you back at the end of the night.",
          "Pickup times and the exact Suttons Bay spot are coming soon. If you'd like to use the Suttons Bay stop, let Bri or Austin know.",
        ],
        links: [{ href: "/details#shuttle", label: "See shuttle details" }],
      },
      {
        question: "Where do I park on Saturday for the wedding?",
        answer: [
          "You can park at The Foxglove Farm, or leave your car at one of our shuttle stops and ride with us.",
          "You're welcome to park at the Anchor Inn and catch the shuttle there, even if you're staying somewhere else. We're still working out where to park for the Suttons Bay stop.",
        ],
      },
    ],
  },
  {
    title: "The Weekend",
    questions: [
      {
        question: "What's the plan for the weekend?",
        answer: [
          {
            label: "Friday",
            text: "We're kicking off the weekend with a welcome dinner at 6 pm at Starry Night Barn.",
          },
          {
            label: "Saturday",
            text: "The wedding starts at 3:30 pm at The Foxglove Farm. The ceremony, cocktail hour, dinner, and dancing are all there.",
          },
          {
            label: "Sunday",
            text: "Stop by the Anchor Inn for a quick grab-and-go breakfast, 9:30 am to 12 pm.",
          },
        ],
        links: [
          {
            href: "/details#timeline",
            label: "See the full timeline and details",
          },
        ],
      },
      {
        question: "What should I wear?",
        answer: [
          { label: "Friday", text: "Dressy casual." },
          { label: "Saturday", text: "Cocktail attire with a retro twist." },
          { label: "Sunday", text: "Completely casual." },
        ],
        links: [
          {
            href: "/details#colors",
            label: "See color ideas and outfit guidance",
          },
        ],
      },
      {
        question: "What should I bring for an outdoor wedding?",
        answer: [
          {
            label: "Comfortable shoes",
            text: "The ceremony is on grass and the paths are gravel, so skip the stilettos.",
          },
          { label: "A layer", text: "It can cool off once the sun goes down." },
          {
            label: "Outdoor basics",
            text: "Sunglasses, sunscreen, and bug spray.",
          },
        ],
        links: [
          { href: "/details#good-to-know", label: "See what's good to know" },
        ],
      },
      {
        question: "What if it rains?",
        answer: [
          "The party goes on! Both Starry Night Barn and The Foxglove Farm have indoor space, so we'll have a dry place to celebrate either night. We also plan to have a tent at The Foxglove Farm for the wedding.",
        ],
      },
    ],
  },
];
