export interface CollectionItem {
  id: string;
  title: string;
  category: string;
  description: string;
  tag: string;
  image: string;
  era: string;
}

export const FEATURED_COLLECTIONS: CollectionItem[] = [
  {
    id: "vintage-clothing",
    title: "Vintage Apparel Inspiration",
    category: "Apparel",
    description: "Classic dresses, blazers, and knitwear reflecting timeless craftsmanship.",
    tag: "Example Category",
    era: "1960s – 1990s Era",
    image: "/images/collection-vintage-clothing.jpg",
  },
  {
    id: "denim",
    title: "Denim & Workwear Concepts",
    category: "Denim",
    description: "Classic aged denim and utility jackets highlighting durable materials.",
    tag: "Demonstration Look",
    era: "1970s – 1990s Era",
    image: "/images/collection-denim.jpg",
  },
  {
    id: "outerwear",
    title: "Outerwear & Layers",
    category: "Coats",
    description: "Overcoats, trench silhouettes, and vintage leather jacket styles.",
    tag: "Seasonal Style",
    era: "1970s – 1980s Era",
    image: "/images/collection-outerwear.jpg",
  },
  {
    id: "accessories",
    title: "Style Accents & Scarves",
    category: "Accessories",
    description: "Silk scarves, vintage belts, and distinct accents to complete an outfit.",
    tag: "Style Accents",
    era: "1960s – 1990s Era",
    image: "/images/collection-accessories.jpg",
  },
  {
    id: "jewelry",
    title: "Vintage Adornments",
    category: "Adornments",
    description: "Costume jewelry, retro earrings, and distinct vintage metal accents.",
    tag: "Vintage Adornments",
    era: "1950s – 1990s Era",
    image: "/images/collection-jewelry.jpg",
  },
  {
    id: "handbags",
    title: "Bags & Carryalls",
    category: "Bags",
    description: "Structured vintage purses and woven totes from past fashion eras.",
    tag: "Demonstration Look",
    era: "1970s – 1990s Era",
    image: "/images/collection-handbags.jpg",
  },
  {
    id: "statement-pieces",
    title: "Statement Fashion Concepts",
    category: "Statement",
    description: "Expressive patterns and distinct silhouettes showcasing retro fashion history.",
    tag: "Vintage Inspiration",
    era: "1960s – 1980s Era",
    image: "/images/collection-statement.jpg",
  },
  {
    id: "seasonal-finds",
    title: "Seasonal Styling Examples",
    category: "Seasonal",
    description: "Ideas for styling layered outfits suited for Midwest weather shifts.",
    tag: "Category Concept",
    era: "Rotated by Season",
    image: "/images/collection-seasonal.jpg",
  },
  {
    id: "upcycled-creations",
    title: "Upcycled & Reimagined Textiles",
    category: "Sustainable",
    description: "Examples of creative reuse and reworked garment concepts.",
    tag: "Creative Reuse",
    era: "Reimagined Garments",
    image: "/images/collection-upcycled.jpg",
  },
];
