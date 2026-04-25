export interface BlogPostSection {
  heading: string;
  paragraphs: string[];
  image?: string;
}

export interface BlogPost {
  id: number;
  title: string;
  excerpt: string;
  image: string;
  date: string;
  category: string;
  intro: string;
  sections: BlogPostSection[];
}

export interface BlogFaq {
  id: number;
  question: string;
  answer: string;
}

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 1,
    title: "Gentle and Safe: Why Dermatologists Recommend Muslin for Sensitive Skin",
    excerpt:
      "A closer look at why soft muslin is often chosen for delicate cleansing routines, everyday skincare, and gentle contact with sensitive skin.",
    image: "public/derma.jpg",
    date: "March 9, 2026",
    category: "Sensitive Skin",
    intro:
      "Muslin is often appreciated for its soft touch, breathable structure, and comfort in products that need to feel calm against sensitive skin.",
    sections: [
      {
        heading: "Why the texture matters",
        paragraphs: [
          "When a fabric is used close to the body, softness is more than a luxury. It directly affects whether the material feels calming or irritating in daily use.",
          "Muslin is valued because it offers a gentler hand-feel while still being practical enough for repeated washing, drying, and reuse.",
        ],
        image: "public/women.jpg",
      },
      {
        heading: "A practical everyday fabric",
        paragraphs: [
          "Its breathable weave and absorbent nature make muslin useful for products such as cloths, wraps, towels, and baby-care textiles.",
          "That combination of softness, lightness, and ease is part of why muslin continues to be trusted across skincare-adjacent and comfort-led applications.",
        ],
      },
    ],
  },
  {
    id: 2,
    title: "The Art of Crafting Custom Garments with Muslin Fabric: A Step-by-Step Guide",
    excerpt:
      "An overview of how muslin supports pattern development, drape testing, custom silhouettes, and flexible garment creation from concept to final form.",
    image: "public/muslin8.jpg",
    date: "April 21, 2026",
    category: "Custom Garments",
    intro:
      "Muslin remains one of the most useful materials in garment development because it helps designers and makers move ideas into form with flexibility.",
    sections: [
      {
        heading: "From sketch to silhouette",
        paragraphs: [
          "Before a garment reaches its final fabric, muslin often helps test volume, proportion, fit, and movement.",
          "It allows designers to drape, pin, cut, and adjust with more freedom while still giving a realistic sense of how the final garment may behave.",
        ],
        image: "public/crushed.jpg",
      },
      {
        heading: "Why it supports custom work so well",
        paragraphs: [
          "Custom garments require experimentation, revision, and a material that does not fight the process. Muslin is useful precisely because it keeps that workflow fluid.",
          "That is why it continues to be associated with fittings, prototypes, small-batch development, and more intentional garment creation.",
        ],
      },
    ],
  },
  {
    id: 3,
    title: "The Science Behind Muslin: What Makes It So Breathable and Comfortable?",
    excerpt:
      "A simple explanation of how muslin’s plain weave, lighter construction, and airflow-friendly texture create its signature comfort.",
    image: "public/comfy.jpg",
    date: "April 4, 2026",
    category: "Breathability",
    intro:
      "The comfort people associate with muslin comes largely from its weave, weight, and the way air can move through the fabric.",
    sections: [
      {
        heading: "The role of the weave",
        paragraphs: [
          "Muslin is commonly built with a plain weave that keeps the construction relatively open and light.",
          "That structure creates a balance between softness and airflow, which is one reason muslin feels different from denser cotton fabrics.",
        ],
        image: "public/garments.jpg",
      },
      {
        heading: "Comfort you can feel through use",
        paragraphs: [
          "Breathability changes more than temperature. It also influences how a fabric settles against the skin, how quickly it dries, and how easy it feels to wear over time.",
          "That combination is what gives muslin its easy comfort across baby products, fashion, and home textiles.",
        ],
      },
    ],
  },
  {
    id: 4,
    title: "Why Muslin Fabric is the Perfect Choice for Babies",
    excerpt:
      "Why parents continue to choose muslin for swaddles, babywear, wraps, and accessories that need softness, breathability, and comfort.",
    image: "public/baby2.jpg",
    date: "February 28, 2026",
    category: "Baby Essentials",
    intro:
      "When it comes to baby products, breathable softness and comfort are essential, and muslin naturally supports both.",
    sections: [
      {
        heading: "A baby-friendly fabric story",
        paragraphs: [
          "Muslin works especially well in swaddles, blankets, wraps, and light garments because it feels soft while remaining airy and practical for daily use.",
          "Parents often look for materials that feel secure, easy to handle, and calm on delicate skin, which is part of muslin’s lasting appeal.",
        ],
        image: "public/infant.jpg",
      },
      {
        heading: "Versatility beyond swaddles",
        paragraphs: [
          "The same qualities that make muslin useful for swaddles also make it effective for bibs, cloths, blankets, jablas, and other baby essentials.",
          "That versatility is why muslin stays central to infant-focused textile collections.",
        ],
      },
    ],
  },
  {
    id: 5,
    title: "Muslin in Interior Design: A Minimalist's Secret Weapon",
    excerpt:
      "A design-led read on how muslin adds softness, texture, and understated elegance to minimalist and breathable interiors.",
    image: "public/int.jpg",
    date: "April 4, 2026",
    category: "Home Styling",
    intro:
      "Muslin is increasingly used in interiors because it adds texture and warmth without making a space feel visually heavy.",
    sections: [
      {
        heading: "A softer layer for living spaces",
        paragraphs: [
          "Minimal interiors often need textiles that create comfort without overwhelming the palette. Muslin does this through its breathable drape and natural character.",
          "It can work across dohars, throws, soft furnishings, and crafted textile accents with an understated, calm mood.",
        ],
        image: "public/infant blanket.jpg",
      },
      {
        heading: "Why restraint feels premium",
        paragraphs: [
          "Muslin carries a tactile softness that feels lived-in rather than over-finished. That quality makes it attractive in spaces designed around subtlety and comfort.",
          "It gives interiors a more relaxed material language while still feeling elevated.",
        ],
      },
    ],
  },
  {
    id: 6,
    title: "Muslin Fabric: Versatile, Sustainable, and Timeless",
    excerpt:
      "A broad introduction to muslin as a fabric used across fashion, babies, home applications, and conscious product development.",
    image: "public/vers.jpg",
    date: "February 28, 2026",
    category: "Sustainability",
    intro:
      "Muslin stays relevant because it works across multiple end uses while still carrying a timeless textile identity.",
    sections: [
      {
        heading: "One fabric across many categories",
        paragraphs: [
          "Few fabrics shift as easily between fashion, baby products, home applications, and craft use as muslin does.",
          "That versatility makes it a strong material choice for collections that need both adaptability and a clear tactile story.",
        ],
        image: "public/muslin7.jpg",
      },
      {
        heading: "Why it continues to feel timeless",
        paragraphs: [
          "Muslin does not rely only on trend. Its value comes from softness, comfort, practicality, and familiarity.",
          "That enduring mix is why it remains meaningful in both traditional and modern product development.",
        ],
      },
    ],
  },
  {
    id: 7,
    title: "The Cultural Significance of Muslin Fabric in Indian Heritage",
    excerpt:
      "A heritage-focused article on muslin’s connection to Indian craftsmanship, trade history, and the textile identity it continues to represent.",
    image: "public/heritage1.jpg",
    date: "March 9, 2026",
    category: "Heritage",
    intro:
      "Muslin carries strong cultural meaning in Indian textile history, where it has long been associated with craftsmanship, refinement, and trade.",
    sections: [
      {
        heading: "A fabric shaped by history",
        paragraphs: [
          "Muslin is part of a larger heritage of weaving knowledge, regional identity, and textile excellence.",
          "Its legacy continues to shape how the material is understood today, especially in stories of craftsmanship and premium cotton culture.",
        ],
        image: "public/heritage.jpg",
      },
      {
        heading: "Heritage in contemporary collections",
        paragraphs: [
          "Today, muslin is reinterpreted through softer silhouettes, breathable products, and a more modern design language.",
          "That ongoing evolution allows heritage to remain active rather than nostalgic.",
        ],
      },
    ],
  },
  {
    id: 8,
    title: "5 Reasons Why Muslin is the Perfect Fabric for Eco-Conscious Shoppers",
    excerpt:
      "Five practical reasons muslin remains relevant for buyers looking at breathable natural fibres, versatility, and more mindful fabric choices.",
    image: "public/printed1.jpg",
    date: "March 9, 2026",
    category: "Eco-Friendly Fabric",
    intro:
      "Muslin often appears in conversations about more intentional buying because it feels natural, useful, and adaptable across different needs.",
    sections: [
      {
        heading: "Why buyers keep returning to muslin",
        paragraphs: [
          "Shoppers looking for breathable, tactile fabrics often appreciate muslin for its comfort and flexibility.",
          "It works across clothing, baby categories, craft, and home products, making it easier to build a consistent material story.",
        ],
        image: "public/printed.jpg",
      },
      {
        heading: "A more thoughtful long-term value",
        paragraphs: [
          "Versatility matters in slower shopping habits. When one fabric can support different applications, it becomes a stronger and more practical choice over time.",
          "That is one reason muslin continues to resonate with buyers seeking useful, comfort-led materials.",
        ],
      },
    ],
  },
  {
    id: 9,
    title: "Delhi’s Heatwave Hero: Muslin — Chic Comfort You Can Count On",
    excerpt:
      "A warm-weather perspective on why muslin works so well in heat, humidity, and summer dressing when lightness matters most.",
    image: "public/fashion.jpg",
    date: "February 28, 2026",
    category: "Warm Weather Dressing",
    intro:
      "In warm climates, fabric choice has a direct impact on comfort, and muslin consistently stands out for lightness and ease.",
    sections: [
      {
        heading: "Dressing for heat and movement",
        paragraphs: [
          "Muslin’s lighter feel makes it easier to wear across long, warm days when dense fabrics quickly become uncomfortable.",
          "It supports movement, layering, and everyday wear while keeping the fabric story breathable and soft.",
        ],
        image: "public/men.jpg",
      },
      {
        heading: "Style without heaviness",
        paragraphs: [
          "Warm-weather dressing still needs shape and elegance. Muslin offers that through its drape, surface softness, and breathable structure.",
          "That balance is why it remains such a strong choice for summer-led collections and comfort-driven wardrobes.",
        ],
      },
    ],
  },
];

export const BLOG_TAGS = [
  "All Posts",
  "baby muslin clothes",
  "breathable fabric",
  "dermatologists",
  "eco-friendly fabric",
  "ethical clothing",
  "gentle skincare",
  "handcrafted muslin",
  "healthcare textiles",
  "hospital textiles",
  "hypoallergenic fabric",
  "lightweight cotton",
  "medical gauze",
  "medical muslin",
  "muslin",
  "muslin clothing",
  "muslin dress",
  "muslin fabric",
  "muslin fashion",
  "muslin swaddles",
  "natural fibers",
  "organic textiles",
  "orthopedic wraps",
  "premium muslin",
  "sensitive skin",
  "skin-friendly fabric",
  "skincare",
  "skincare tips",
  "slow fashion",
  "soft fabric",
  "soft muslin fabric",
  "sterilization wraps",
  "surgical dressing",
  "sustainable fabric",
  "sustainable fashion",
  "traditional muslin",
  "versatile fabric",
];

export const BLOG_FAQS: BlogFaq[] = [
  {
    id: 1,
    question: "What does your factory specialize in?",
    answer:
      "We focus on muslin garments, printed muslin fabric, and crushed muslin fabric for a range of fashion, baby, and textile applications.",
  },
  {
    id: 2,
    question: "Do you ship internationally?",
    answer:
      "Yes. The brand presents itself as delivering globally, so the blog page now reflects international enquiry support as well.",
  },
  {
    id: 3,
    question: "Where are your products made?",
    answer:
      "Products are described as being manufactured in-house, combining textile know-how with both traditional craftsmanship and modern processes.",
  },
  {
    id: 4,
    question: "What types of muslin fabric do you offer?",
    answer:
      "The range includes printed muslin, crushed muslin, and plain muslin suitable for dyeing, garment development, crafting, and custom production.",
  },
];
