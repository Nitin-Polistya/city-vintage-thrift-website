export interface SustainabilityPillar {
  title: string;
  iconName: string;
  description: string;
  impact: string;
}

export const SUSTAINABILITY_PILLARS: SustainabilityPillar[] = [
  {
    title: "Reduce Textile Waste",
    iconName: "Trash2",
    description: "Millions of tons of garments end up in landfills annually. Choosing pre-loved clothing directly diverts quality garments from disposal.",
    impact: "Keeps quality garments in active circulation",
  },
  {
    title: "Give Clothing Another Life",
    iconName: "RotateCcw",
    description: "Vintage pieces possess character and history. Re-wearing timeless garments preserves their story and craft for years to come.",
    impact: "Extends garment lifespan by decades",
  },
  {
    title: "Choose Quality Materials",
    iconName: "Sparkles",
    description: "Garments crafted in past decades utilized superior natural fibers—pure wool, heavy denim, silk, and sturdy cotton—built to last.",
    impact: "Superior durability over fast fashion",
  },
  {
    title: "Support Conscious Shopping",
    iconName: "HeartHandshake",
    description: "Curating a intentional wardrobe reduces the environmental demand for water-intensive new cotton farming and chemical dye production.",
    impact: "Saves thousands of gallons of water per item",
  },
  {
    title: "Creative Reuse",
    iconName: "Scissors",
    description: "Upcycling and reimagining vintage textiles transforms old garments into fresh, fashion-forward statement pieces.",
    impact: "Zero-waste textile innovation",
  },
];

export const IMPACT_METRICS = [
  { value: "100%", label: "Curated Pre-Loved Garments" },
  { value: "0", label: "Fast Fashion Mass Production" },
  { value: "1131", label: "Downtown 8th St Destination" },
  { value: "1", label: "Shared Sheboygan Community" },
];
