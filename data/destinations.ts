export type Destination = {
  id: number;
  name: string;
  country: string;
  image: string;
  description: string;
  price: string;
  category: "india" | "international";
};

export const destinations: Destination[] = [
  {
    id: 1,
    name: "Kerala",
    country: "India",
    image:
      "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=900&q=80",
    description:
      "Backwaters, beaches and unforgettable South Indian experiences.",
    price: "₹24,999",
    category: "india",
  },
  {
    id: 2,
    name: "Himachal Pradesh",
    country: "India",
    image:
      "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=900&q=80",
    description:
      "Snowy mountains, peaceful valleys and beautiful hill towns.",
    price: "₹19,999",
    category: "india",
  },
  {
    id: 3,
    name: "Ladakh",
    country: "India",
    image:
      "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=900&q=80",
    description:
      "Raw landscapes, high-altitude adventures and mountain roads.",
    price: "₹29,999",
    category: "india",
  },
  {
    id: 4,
    name: "Andaman",
    country: "India",
    image:
      "https://images.unsplash.com/photo-1589308078059-be1415eab4c3?auto=format&fit=crop&w=900&q=80",
    description:
      "Crystal-clear waters, tropical beaches and island adventures.",
    price: "₹34,999",
    category: "india",
  },
  {
    id: 5,
    name: "Goa",
    country: "India",
    image:
      "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=900&q=80",
    description:
      "Relaxed beaches, vibrant culture and unforgettable sunsets.",
    price: "₹17,999",
    category: "india",
  },
  {
    id: 6,
    name: "Kenya",
    country: "Kenya",
    image:
      "https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=900&q=80",
    description:
      "Experience the wild beauty of the Masai Mara and beyond.",
    price: "₹89,999",
    category: "international",
  },
  {
    id: 7,
    name: "Vietnam",
    country: "Vietnam",
    image:
      "https://images.unsplash.com/photo-1528127269322-539801943592?auto=format&fit=crop&w=900&q=80",
    description:
      "Explore Ha Long Bay, vibrant cities and rich local culture.",
    price: "₹64,999",
    category: "international",
  },
  {
    id: 8,
    name: "Tanzania",
    country: "Tanzania",
    image:
      "https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?auto=format&fit=crop&w=900&q=80",
    description:
      "Discover the Serengeti and unforgettable African wildlife.",
    price: "₹99,999",
    category: "international",
  },
  {
    id: 9,
    name: "Iceland",
    country: "Iceland",
    image:
      "https://images.unsplash.com/photo-1529963183134-61a90db47eaf?auto=format&fit=crop&w=900&q=80",
    description:
      "Waterfalls, glaciers, northern landscapes and endless adventure.",
    price: "₹1,29,999",
    category: "international",
  },
  {
    id: 10,
    name: "Sri Lanka",
    country: "Sri Lanka",
    image: "/images/sri-lanka.jpg",
    description:
      "Tea plantations, beaches and incredible island experiences.",
    price: "₹49,999",
    category: "international",
  },
];