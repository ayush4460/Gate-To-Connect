export interface Opportunity {
  id: string;
  title: string;
  category: "ENTERTAINMENT" | "CORPORATE" | "FOOD & BEVERAGE";
  location: string;
  duration: string;
  pay: string;
  image: string;
}