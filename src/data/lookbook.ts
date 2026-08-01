export interface LookbookItem {
  id: string;
  title: string;
  category: "Outerwear" | "Denim" | "Accessories" | "Statement" | "Seasonal";
  description: string;
  image: string;
  aspectRatio: "portrait" | "landscape" | "square" | "tall";
}

export const LOOKBOOK_ITEMS: LookbookItem[] = [
  {
    id: "look-01",
    title: "Tailored Wool Coat Concept",
    category: "Outerwear",
    description: "Demonstration image showcasing a structured retro wool overcoat styled in warm tones.",
    image: "/images/lookbook-01.jpg",
    aspectRatio: "tall",
  },
  {
    id: "look-02",
    title: "Layered Knitwear Styling",
    category: "Seasonal",
    description: "Chunky knit sweater paired with classic high-waisted denim as a vintage style concept.",
    image: "/images/lookbook-02.jpg",
    aspectRatio: "portrait",
  },
  {
    id: "look-03",
    title: "Patinated Leather Jacket Look",
    category: "Statement",
    description: "Dark leather motorcycle jacket showing classic worn character and silhouette.",
    image: "/images/lookbook-03.jpg",
    aspectRatio: "square",
  },
  {
    id: "look-04",
    title: "Silk Scarf Accent Example",
    category: "Accessories",
    description: "Intricate vintage silk scarf styled with classic metal jewelry accents.",
    image: "/images/lookbook-04.jpg",
    aspectRatio: "landscape",
  },
  {
    id: "look-05",
    title: "Classic Denim Workwear Concept",
    category: "Denim",
    description: "Faded indigo jacket with button details illustrating vintage utility fashion.",
    image: "/images/lookbook-05.jpg",
    aspectRatio: "tall",
  },
  {
    id: "look-06",
    title: "Rich Texture Outerwear Look",
    category: "Statement",
    description: "Burgundy vintage jacket paired with metal hardware accents.",
    image: "/images/lookbook-06.jpg",
    aspectRatio: "portrait",
  },
  {
    id: "look-07",
    title: "Leather Satchel Accent",
    category: "Accessories",
    description: "Saddle brown leather handbag demonstrating classic leather craftsmanship.",
    image: "/images/lookbook-07.jpg",
    aspectRatio: "square",
  },
  {
    id: "look-08",
    title: "Midwest Trench Styling Concept",
    category: "Seasonal",
    description: "Classic trench silhouette styled for cool weather aesthetic inspiration.",
    image: "/images/lookbook-08.jpg",
    aspectRatio: "tall",
  },
];
