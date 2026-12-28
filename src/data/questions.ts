export interface Question {
  question: string;
  answer: string[];
  links?: { href: string; label: string }[];
}

export const questions: Question[] = [
  {
    question: "What's the plan for the weekend?",
    answer: [
      "We'll kick things off with a welcome dinner on Friday, followed by the wedding on Saturday, starting mid-afternoon. On Sunday, stop by for a grab-and-go farewell breakfast before you head home.",
      "You'll find times, places, and what to wear on our details page.",
    ],
    links: [{ href: "/details", label: "See weekend details" }],
  },
  {
    question: "What should I wear, and what's the vibe?",
    answer: [
      "Whimsical, breezy, and a little retro. Think wildflowers, vinyl records, disco balls, and warm summer nights.",
      "Friday's welcome dinner is dressy casual, like a flowy sundress, linen, or good jeans with a button-up. Saturday's wedding is cocktail attire with a retro twist, so have fun with color, florals, velvet, or a little sparkle. Sunday's breakfast is totally casual.",
      "We just ask that you save white, ivory, off-white, and pale yellow for the bride. The wedding ceremony is on grass, so skip the stilettos too!",
    ],
    links: [{ href: "/details#colors", label: "See our colors and outfit ideas" }],
  },
  {
    question: "Where do I fly into?",
    answer: [
      "Cherry Capital Airport (TVC) in Traverse City is the closest. Our travel page has more on the airport, rental cars, and getting around.",
    ],
    links: [{ href: "/lodging#logistics", label: "See travel info" }],
  },
  {
    question: "What if I want to stay at the Anchor Inn?",
    answer: [
      "Reach out to Bri or Austin first. We'll let you know if any rooms are still available and send you the link to book.",
    ],
    links: [{ href: "/lodging#anchor-inn", label: "See Anchor Inn details" }],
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
  {
    question: "Where do I park?",
    answer: [
      "For the welcome dinner on Friday, there's parking at Starry Night Barn. We don't have a shuttle planned that night, so please plan your own ride.",
      "For the wedding on Saturday, you can park at The Foxglove Farm, or leave your car at one of our two shuttle stops and ride with us. One shuttle bus will start at the Anchor Inn, stop in Suttons Bay on the way, and then head to the farm. It will bring you back to your car at the end of the night.",
      "If you park at the Anchor Inn on Saturday, you can ride back and hang out by the campfire at the after party.",
      "Want to catch the shuttle in Suttons Bay? Please let us know, and we'll coordinate the pickup spot with you.",
    ],
  },
  {
    question: "How will photos work on the wedding day?",
    answer: [
      "If you're family, please hang back after the ceremony for a few small group photos. That includes spouses and partners of family too!",
      "If you're a friend of the bride or groom, head on over to cocktail hour, and we'll meet you there soon.",
      "We'll be taking photos throughout the night too, so there will be plenty of chances to get one with us.",
    ],
  },
  {
    question: "What's for dinner at the wedding?",
    answer: [
      "A family-style Italian and Mediterranean dinner. Picture big bowls of pasta, a variety of salads, fish, and chicken to pass around the table.",
      "Have an allergy or dietary restriction? Add it to your RSVP so we can plan for you.",
    ],
  },
  {
    question: "Will there be alcohol?",
    answer: [
      "Yes! There will be an open bar at both the welcome dinner at Starry Night Barn and the wedding at The Foxglove Farm. At the wedding, we'll also have some fun specialty cocktails to look forward to.",
    ],
  },
  {
    question: "What if it rains?",
    answer: [
      "The party goes on! Both Starry Night Barn and The Foxglove Farm have indoor space, so we'll have a dry place to celebrate either night. We also plan to have a tent at The Foxglove Farm for the wedding.",
    ],
  },
  {
    question: "Can I bring a plus-one?",
    answer: [
      "If your invitation includes a plus-one, the RSVP form will ask if you're bringing someone and who they are.",
    ],
  },
  {
    question: "Are kids invited?",
    answer: [
      "Yes, especially if a babysitter or the grandparents aren't available. Please check in with us ahead of time so we can plan for them.",
      "We're planning to have a babysitter in the evening to keep the kids entertained while the adults enjoy the party.",
    ],
  },
  {
    question: "Who do I ask if I have another question?",
    answer: ["Reach out to either of us, Bri or Austin. We're happy to help!"],
  },
];
