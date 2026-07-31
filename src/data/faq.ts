export interface FAQItem {
  question: string;
  answer: string;
  category: "General" | "Location" | "Free Store" | "Inventory";
}

export const FAQ_ITEMS: FAQItem[] = [
  {
    question: "Where is City Vintage & Thrift LLC located?",
    answer: "We are located in downtown Sheboygan, Wisconsin at 1131 N 8th St, Sheboygan, WI 53081.",
    category: "Location",
  },
  {
    question: "What are your store hours?",
    answer: "Our publicly listed hours are Tuesday through Saturday from 10:00 AM to 6:00 PM. We are closed on Sunday and Monday.",
    category: "General",
  },
  {
    question: "What kind of items can I find at City Vintage & Thrift?",
    answer: "Our store features a curated selection of pre-loved clothing, vintage outerwear, denim, accessories, statement jewelry, handbags, and seasonal apparel.",
    category: "Inventory",
  },
  {
    question: "What is the Community Free Store initiative?",
    answer: "The Community Free Store is a dedicated program focused on providing clothing and essential support to local Sheboygan residents in need. For current community donation guidelines, drop-off events, or updates, please check our social media channels or visit us in store.",
    category: "Free Store",
  },
  {
    question: "Can I check current inventory or reserve items online?",
    answer: "Because our inventory consists of unique, one-of-a-kind vintage items that rotate constantly, we do not offer online shopping or inventory reservations. We invite you to visit our store on 8th Street to explore the latest drops!",
    category: "Inventory",
  },
  {
    question: "How can I contact the store or get real-time updates?",
    answer: "You can reach us by email at cityvintageandthrift@gmail.com or follow our Instagram (@cityvintageandthrift) and Facebook pages for daily updates, lookbooks, and community event announcements.",
    category: "General",
  },
];
