export interface SustainabilityPillar {
  title: string;
  iconName: string;
  description: string;
  impact: string;
}

export const SUSTAINABILITY_PILLARS: SustainabilityPillar[] = [
  {
    title: "Keeping Garments in Circulation",
    iconName: "Trash2",
    description: "Choosing secondhand clothing can help keep usable garments in active circulation and may reduce landfill textile waste.",
    impact: "Extends garment utility",
  },
  {
    title: "Giving Clothing Another Life",
    iconName: "RotateCcw",
    description: "Re-wearing pre-loved pieces preserves existing fashion history while lessening the immediate demand for newly manufactured items.",
    impact: "Promotes circular fashion concepts",
  },
  {
    title: "Valuing Quality Materials",
    iconName: "Sparkles",
    description: "Quality varies by item, but many shoppers value vintage clothing for distinctive natural fibers, sturdy construction, and classic design.",
    impact: "Focus on durable craft",
  },
  {
    title: "Conscious Shopping Choices",
    iconName: "HeartHandshake",
    description: "Building a thoughtful wardrobe around secondhand items helps reduce overall consumer reliance on fast-fashion production cycles.",
    impact: "Encourages mindful consumption",
  },
  {
    title: "Creative Reuse & Upcycling",
    iconName: "Scissors",
    description: "Creative reuse and upcycling can extend the useful life of existing textiles and transform older garments into unique styles.",
    impact: "Reduces raw fabric demand",
  },
];
