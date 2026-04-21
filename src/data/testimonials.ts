export type Testimonial = {
  quote: string;
  author: string;
  source?: string;
};

export const testimonials: Testimonial[] = [
  {
    quote:
      "Been coming here for years. The Shanghai Chicken and Pot Rice are unmatched in Vile Parle.",
    author: "Aarav M.",
    source: "Zomato",
  },
  {
    quote:
      "You can taste the care — no MSG, less oil, and still every bite bursts with flavour.",
    author: "Priya S.",
    source: "Tripadvisor",
  },
  {
    quote:
      "Triple Schezwan Fried Rice is a ritual for my family every Friday night.",
    author: "Rohan D.",
    source: "Google Reviews",
  },
  {
    quote:
      "Fresh Tender Prawn Mongolian — three words that have ruined Chinese food for me everywhere else.",
    author: "Meera K.",
    source: "Zomato",
  },
  {
    quote:
      "Neighbourhood institution since 2010. Warm service, consistent quality, honest prices.",
    author: "Kabir R.",
    source: "EazyDiner",
  },
  {
    quote:
      "The Date Pancake with Ice Cream is the perfect ending. I dream about it.",
    author: "Nisha T.",
    source: "Instagram",
  },
];
