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
    title: "Vintage Clothing",
    category: "Apparel",
    description: "Timeless dresses, tailored blazers, and heritage knitwear hand-selected for craftsmanship.",
    tag: "Curated Heritage",
    era: "1960s – 1990s",
    image: "https://images.unsplash.com/photo-1558769132-cb1aea458e5e?auto=format&fit=crop&w=1000&q=80",
  },
  {
    id: "denim",
    title: "Denim & Workwear",
    category: "Denim",
    description: "Authentic aged denim, classic cuts, and rugged utility jackets with genuine character.",
    tag: "Authentic Wear",
    era: "1970s – 1990s",
    image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=1000&q=80",
  },
  {
    id: "outerwear",
    title: "Outerwear & Leather",
    category: "Coats",
    description: "Statement trench coats, retro bombers, wool overcoats, and supple vintage leather jackets.",
    tag: "Winter & Fall",
    era: "1970s – 1980s",
    image: "https://images.unsplash.com/photo-1544441893-675973e31985?auto=format&fit=crop&w=1000&q=80",
  },
  {
    id: "accessories",
    title: "Accessories",
    category: "Accessories",
    description: "Silk scarves, vintage hats, leather belts, and distinct accents to elevate any ensemble.",
    tag: "Style Accents",
    era: "1960s – 1990s",
    image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=1000&q=80",
  },
  {
    id: "jewelry",
    title: "Jewelry",
    category: "Adornments",
    description: "Bold costume pieces, silver accents, vintage brooches, and timeless retro earrings.",
    tag: "One-of-a-Kind",
    era: "1950s – 1990s",
    image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=1000&q=80",
  },
  {
    id: "handbags",
    title: "Handbags & Bags",
    category: "Bags",
    description: "Structured vintage purses, woven totes, and handcrafted leather carryalls with rich history.",
    tag: "Crafted Leather",
    era: "1970s – 1990s",
    image: "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=1000&q=80",
  },
  {
    id: "statement-pieces",
    title: "Statement Pieces",
    category: "Rare Finds",
    description: "Bold patterns, avant-garde silhouettes, and rare archival fashion items that spark conversation.",
    tag: "Archival Finds",
    era: "1960s – 1980s",
    image: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1000&q=80",
  },
  {
    id: "seasonal-finds",
    title: "Seasonal Finds",
    category: "Curated",
    description: "Thoughtfully refreshed collections matching Sheboygan’s changing Lake Michigan seasons.",
    tag: "Fresh Drops",
    era: "Rotated Regularly",
    image: "https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?auto=format&fit=crop&w=1000&q=80",
  },
  {
    id: "upcycled-creations",
    title: "Upcycled Creations",
    category: "Sustainable",
    description: "Repurposed fabrics, reworked vintage silhouettes, and artistic textile transformations.",
    tag: "Creative Reuse",
    era: "Modern Reimagining",
    image: "https://images.unsplash.com/photo-1525507119028-ed4c629a60a3?auto=format&fit=crop&w=1000&q=80",
  },
];
