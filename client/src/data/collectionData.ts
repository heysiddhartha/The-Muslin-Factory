export interface CollectionFamily {
  id: number;
  slug: string;
  title: string;
  eyebrow: string;
  description: string;
  coverImage: string;
  icon: string;
  gallery: string[];
}

export interface CollectionProduct {
  id: number;
  name: string;
  category: string;
  familySlug: string;
  price: number;
  image: string;
  story: string;
}

export interface FabricDesign {
  id: number;
  code: string;
  name: string;
  image: string;
  familySlug: "printed" | "crushed";
  note: string;
}

export const COLLECTION_FAMILIES: CollectionFamily[] = [
  {
    id: 1,
    slug: "printed",
    title: "Printed Muslin Fabric",
    eyebrow: "Ready stock printed stories",
    description:
      "Printed muslin with playful, nursery-led, and fashion-friendly surface stories for garments, swaddles, décor, and custom collection development.",
    coverImage: "public/printed.jpg",
    icon: "https://muslinfactory.com/wp-content/uploads/2024/10/Muslin_icon1.png",
    gallery: ["public/printed1.jpg", "public/muslin7.jpg", "public/muslin10.jpg", "public/fashion.jpg"],
  },
  {
    id: 2,
    slug: "crushed",
    title: "Crushed Muslin Fabric",
    eyebrow: "Texture-rich premium base",
    description:
      "Crushed muslin with a naturally dimensional finish, ready for elevated garments, premium accessories, and soft home-textile applications.",
    coverImage: "public/crushed.jpg",
    icon: "https://muslinfactory.com/wp-content/uploads/2024/10/Muslin_icon2.png",
    gallery: ["public/Muslin2.webp", "public/about.jpg", "public/comfy.jpg", "public/int.jpg"],
  },
  {
    id: 3,
    slug: "garments",
    title: "Muslin Garments",
    eyebrow: "Soft everyday dressing",
    description:
      "Breathable muslin garments for babies, women, and men, designed for a lighter drape, a softer hand-feel, and year-round comfort.",
    coverImage: "public/garments.jpg",
    icon: "https://muslinfactory.com/wp-content/uploads/2024/10/Muslin_icon3.png",
    gallery: ["public/infant.jpg", "public/women.jpg", "public/men.jpg", "public/infant1.jpg"],
  },
];

export const COLLECTION_PRODUCTS: CollectionProduct[] = [
  {
    id: 1,
    name: "Premium Muslin Garments for Infants",
    category: "Infant Wear",
    familySlug: "garments",
    price: 0,
    image: "public/infant.jpg",
    story: "Ultra-soft muslin styles for delicate skin, everyday movement, and premium infant comfort.",
  },
  {
    id: 2,
    name: "Men's Fashion",
    category: "Men's Wear",
    familySlug: "garments",
    price: 0,
    image: "public/men.jpg",
    story: "Relaxed silhouettes and breathable drape designed for warm-weather layering and versatile dressing.",
  },
  {
    id: 3,
    name: "Women's Fashion",
    category: "Women's Wear",
    familySlug: "garments",
    price: 0,
    image: "public/women.jpg",
    story: "Airy movement, soft texture, and understated elegance for elevated day-to-evening styling.",
  },
  {
    id: 4,
    name: "Infant Swaddles & Blankets",
    category: "Swaddles & Blankets",
    familySlug: "garments",
    price: 0,
    image: "public/infant blanket.jpg",
    story: "Breathable layers crafted for secure wrapping, softness on skin, and calm everyday baby care.",
  },
  {
    id: 5,
    name: "Printed Muslin Fabrics",
    category: "Printed Fabric",
    familySlug: "printed",
    price: 0,
    image: "public/muslin7.jpg",
    story: "Pattern-rich muslin with a gentle hand-feel for custom garments, swaddles, and design-led collections.",
  },
  {
    id: 6,
    name: "Fashion Print Assortments",
    category: "Printed Fabric",
    familySlug: "printed",
    price: 0,
    image: "public/printed1.jpg",
    story: "Curated prints developed for standout assortment building across apparel and muslin essentials.",
  },
  {
    id: 7,
    name: "Crushed Muslin Fabrics",
    category: "Crushed Fabric",
    familySlug: "crushed",
    price: 0,
    image: "public/Muslin2.webp",
    story: "Distinctive texture and soft body for premium fabric programs, accessories, and fashion-led development.",
  },
  {
    id: 8,
    name: "Soft Finish Home Muslin",
    category: "Crushed Fabric",
    familySlug: "crushed",
    price: 0,
    image: "public/about.jpg",
    story: "Textural muslin suitable for soft home applications where comfort, movement, and atmosphere matter.",
  },
];

export const FABRIC_DESIGNS: FabricDesign[] = [
  {
    id: 1,
    code: "L-4",
    name: "Bird Print",
    image: "public/printed1.jpg",
    familySlug: "printed",
    note: "Double gauze muslin checks print | 58 in",
  },
  {
    id: 2,
    code: "L-7",
    name: "Teddy Print",
    image: "public/muslin7.jpg",
    familySlug: "printed",
    note: "Ready stock printed muslin",
  },
  {
    id: 3,
    code: "L-8",
    name: "Grey Clouds",
    image: "public/printed.jpg",
    familySlug: "printed",
    note: "Nursery-led printed muslin range",
  },
  {
    id: 4,
    code: "L-9",
    name: "Balloon & Clouds",
    image: "public/muslin10.jpg",
    familySlug: "printed",
    note: "Double gauze printed muslin",
  },
  {
    id: 5,
    code: "L-10",
    name: "Apple",
    image: "public/printed1.jpg",
    familySlug: "printed",
    note: "Playful kids print",
  },
  {
    id: 6,
    code: "L-11",
    name: "Baby Bear",
    image: "public/muslin7.jpg",
    familySlug: "printed",
    note: "Soft babywear print",
  },
  {
    id: 7,
    code: "L-13",
    name: "Moon & Rainbow",
    image: "public/printed.jpg",
    familySlug: "printed",
    note: "Nursery and swaddle print",
  },
  {
    id: 8,
    code: "L-14",
    name: "Hey Summer",
    image: "public/muslin10.jpg",
    familySlug: "printed",
    note: "Seasonal printed fabric",
  },
  {
    id: 9,
    code: "L-15",
    name: "Summer Yellow",
    image: "public/printed1.jpg",
    familySlug: "printed",
    note: "Warm weather print story",
  },
  {
    id: 10,
    code: "L-16",
    name: "Summer Pink",
    image: "public/muslin7.jpg",
    familySlug: "printed",
    note: "Soft pastel print",
  },
  {
    id: 11,
    code: "L-17",
    name: "Ice Cream",
    image: "public/printed.jpg",
    familySlug: "printed",
    note: "Kids collection print",
  },
  {
    id: 12,
    code: "L-18",
    name: "Ice Cream Yellow",
    image: "public/muslin10.jpg",
    familySlug: "printed",
    note: "Seasonal dessert print",
  },
  {
    id: 13,
    code: "L-19",
    name: "Ice Cream Pink",
    image: "public/printed1.jpg",
    familySlug: "printed",
    note: "Colour variation",
  },
  {
    id: 14,
    code: "L-20",
    name: "Bees",
    image: "public/muslin7.jpg",
    familySlug: "printed",
    note: "Nature-led print",
  },
  {
    id: 15,
    code: "L-21",
    name: "Car",
    image: "public/printed.jpg",
    familySlug: "printed",
    note: "Playful transport print",
  },
  {
    id: 16,
    code: "L-22",
    name: "Planet",
    image: "public/muslin10.jpg",
    familySlug: "printed",
    note: "Space-inspired print",
  },
  {
    id: 17,
    code: "L-23",
    name: "Heart",
    image: "public/printed1.jpg",
    familySlug: "printed",
    note: "Soft motif print",
  },
  {
    id: 18,
    code: "L-24",
    name: "Deer",
    image: "public/muslin7.jpg",
    familySlug: "printed",
    note: "Woodland print story",
  },
  {
    id: 19,
    code: "C-01",
    name: "Add Your Crushed Style 01",
    image: "public/crushed.jpg",
    familySlug: "crushed",
    note: "Replace with your crushed muslin product",
  },
  {
    id: 20,
    code: "C-02",
    name: "Add Your Crushed Style 02",
    image: "public/Muslin2.webp",
    familySlug: "crushed",
    note: "Replace with your crushed muslin product",
  },
  {
    id: 21,
    code: "C-03",
    name: "Add Your Crushed Style 03",
    image: "public/about.jpg",
    familySlug: "crushed",
    note: "Replace with your crushed muslin product",
  },
  {
    id: 22,
    code: "C-04",
    name: "Add Your Crushed Style 04",
    image: "public/comfy.jpg",
    familySlug: "crushed",
    note: "Replace with your crushed muslin product",
  },
  {
    id: 23,
    code: "C-05",
    name: "Add Your Crushed Style 05",
    image: "public/crushed.jpg",
    familySlug: "crushed",
    note: "Replace with your crushed muslin product",
  },
  {
    id: 24,
    code: "C-06",
    name: "Add Your Crushed Style 06",
    image: "public/Muslin2.webp",
    familySlug: "crushed",
    note: "Replace with your crushed muslin product",
  },
];
