export type Review = {
  id: number
  name: string
  rating: 5
  text: string
  source: "Yelp"
}

/** Real customer reviews from Yelp (public listing). */
export const reviews: Review[] = [
  {
    id: 1,
    name: "Gabrielle T.",
    rating: 5,
    text: "I'm so glad we went with Levit Jewelers instead of a big commercial brand. My fiancé worked with Dary to design my engagement ring — it was even more beautiful than anything I imagined. That level of care is something you just don't get anywhere else.",
    source: "Yelp",
  },
  {
    id: 2,
    name: "George L.",
    rating: 5,
    text: "Very kind gentleman that runs the place. Went elsewhere for watch batteries and they couldn't do it — he changed both within five minutes at a great price. Lots of variety, and I'll definitely return.",
    source: "Yelp",
  },
  {
    id: 3,
    name: "Kristen J.",
    rating: 5,
    text: "I've never experienced such amazing customer service. I had an idea for my wedding band and couldn't find it anywhere. They were patient and helpful through every visit — now they're my go-to jewelers.",
    source: "Yelp",
  },
  {
    id: 4,
    name: "Pallavi M.",
    rating: 5,
    text: "We come to Chris and his brother for the most amazing custom diamond pieces. The most honest businessmen I've worked with — gorgeous diamonds at reasonable prices, and they repair delicate pieces on site.",
    source: "Yelp",
  },
  {
    id: 5,
    name: "Joe G.",
    rating: 5,
    text: "Met Chris and Dary today. We had damaged jewelry sitting in a closet and decided to sell with gold prices high. Levit was a great choice — fair, no hassle. I would recommend them greatly!",
    source: "Yelp",
  },
  {
    id: 6,
    name: "Carol C.",
    rating: 5,
    text: "I wish there were more stars. Chris restored my granddaughter's charm bracelet and designed a beautiful black rose diamond cocktail ring from an old setting. The jewelry is incredible — and the people are the best.",
    source: "Yelp",
  },
  {
    id: 7,
    name: "Vicki L.",
    rating: 5,
    text: "What a great neighborhood business. I went in with four bracelets and Dary fixed all four but only charged me for two. Honest, helpful — I highly recommend this mom-and-pop store in the Park.",
    source: "Yelp",
  },
  {
    id: 8,
    name: "Jeanne A.",
    rating: 5,
    text: "I highly recommend Levit Jewelers. Whether you need something repaired or want to buy jewelry, it's always a pleasant experience. A special thank you to Chris — the jewelry is beautiful.",
    source: "Yelp",
  },
  {
    id: 9,
    name: "Mary Jane G.",
    rating: 5,
    text: "Customer service and advice in restyling older pieces is amazing. Always a pleasure to deal with.",
    source: "Yelp",
  },
]
