export interface LookbookItem {
  id: string;
  title: string;
  category: "Outerwear" | "Denim" | "Accessories" | "Statement" | "Seasonal";
  description: string;
  image: string;
  photographer: string;
  aspectRatio: "portrait" | "landscape" | "square" | "tall";
}

export const LOOKBOOK_ITEMS: LookbookItem[] = [
  {
    id: "look-01",
    title: "The Sheboygan Wool Coat",
    category: "Outerwear",
    description: "Structured 1970s tailored wool overcoat styled with warm earth tones.",
    image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1200&q=85",
    photographer: "Editorial Selection",
    aspectRatio: "tall",
  },
  {
    id: "look-02",
    title: "Lake Breeze Layering",
    category: "Seasonal",
    description: "Chunky knit sweater paired with vintage high-waisted denim.",
    image: "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?auto=format&fit=crop&w=1200&q=85",
    photographer: "Editorial Selection",
    aspectRatio: "portrait",
  },
  {
    id: "look-03",
    title: "Downtown Leather Heritage",
    category: "Statement",
    description: "Rich dark leather motorcycle jacket with authentic patina and character.",
    image: "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=1200&q=85",
    photographer: "Editorial Selection",
    aspectRatio: "square",
  },
  {
    id: "look-04",
    title: "Silk Scarf & Gold Accent",
    category: "Accessories",
    description: "Intricate vintage silk scarf tied with hand-forged brass earrings.",
    image: "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=1200&q=85",
    photographer: "Editorial Selection",
    aspectRatio: "landscape",
  },
  {
    id: "look-05",
    title: "Archival Denim Workwear",
    category: "Denim",
    description: "Faded indigo jacket with custom repairs and vintage button details.",
    image: "https://images.unsplash.com/photo-1576995853123-5a10305d93c0?auto=format&fit=crop&w=1200&q=85",
    photographer: "Editorial Selection",
    aspectRatio: "tall",
  },
  {
    id: "look-06",
    title: "Autumn Velvet Silhouette",
    category: "Statement",
    description: "Deep burgundy vintage velvet jacket paired with gold hardware.",
    image: "https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=1200&q=85",
    photographer: "Editorial Selection",
    aspectRatio: "portrait",
  },
  {
    id: "look-07",
    title: "Midcentury Leather Satchel",
    category: "Accessories",
    description: "Patinated saddle brown leather satchel with brass buckles.",
    image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=1200&q=85",
    photographer: "Editorial Selection",
    aspectRatio: "square",
  },
  {
    id: "look-08",
    title: "Downtown Sheboygan Chic",
    category: "Seasonal",
    description: "Effortless trench ensemble styled for crisp Midwest afternoons.",
    image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1200&q=85",
    photographer: "Editorial Selection",
    aspectRatio: "tall",
  },
];
