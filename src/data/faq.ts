export interface FAQItem {
  question: string;
  answer: string;
  category: "General" | "Location" | "Free Store" | "Inventory";
}

export const FAQ_ITEMS: FAQItem[] = [
  {
    question: "Where is City Vintage & Thrift LLC located?",
    answer: "The store is located in downtown Sheboygan, Wisconsin at 1131 N 8th St, Sheboygan, WI 53081.",
    category: "Location",
  },
  {
    question: "What are the store's publicly listed hours?",
    answer: "Publicly listed hours are Wednesday through Sunday from 9:00 AM to 5:00 PM. The store is closed on Monday and Tuesday. Please confirm hours directly with the business before visiting.",
    category: "General",
  },
  {
    question: "What kinds of items does City Vintage & Thrift offer?",
    answer: "City Vintage & Thrift features curated secondhand clothing, vintage outerwear, denim, accessories, jewelry, and bags. Availability changes regularly in store.",
    category: "Inventory",
  },
  {
    question: "How does the Community Free Store operate?",
    answer: "City Vintage & Thrift publicly shares updates about its Community Free Store, a community-support initiative connected with clothing and shoe donations. Event dates, donation needs, availability, and participation details may change, so visitors should check current Instagram or Facebook updates or contact the store directly.",
    category: "Free Store",
  },
  {
    question: "Can I view current inventory or order online?",
    answer: "In-store inventory consists of pre-loved items that rotate regularly. The store does not offer online ordering. Visitors are encouraged to stop by 1131 N 8th St or follow social media updates.",
    category: "Inventory",
  },
  {
    question: "How can I contact the store?",
    answer: "You can email cityvintageandthrift@gmail.com or follow official social media updates on Instagram (@cityvintageandthrift) and Facebook.",
    category: "General",
  },
];
