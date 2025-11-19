import type { Opportunity } from "@/types/opportunity";

export const opportunities: Opportunity[] = [
  {
    id: "1",
    title: "Music Festival Staff",
    category: "ENTERTAINMENT",
    location: "Austin, TX",
    duration: "8 hours",
    pay: "$30/hour",
    image: "/images/opportunities/music-festival.jpg",
  },
  {
    id: "2",
    title: "Business Expo Helper",
    category: "CORPORATE",
    location: "New York, NY",
    duration: "6 hours",
    pay: "$32/hour",
    image: "/images/opportunities/business-expo.jpg",
  },
  {
    id: "3",
    title: "Street Food Festival Assistant",
    category: "FOOD & BEVERAGE",
    location: "Portland, OR",
    duration: "4 hours",
    pay: "$22/hour",
    image: "/images/opportunities/food-festival.jpg",
  },
];