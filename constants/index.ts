import { PropertyProps } from "@/interfaces/index";

export const PROPERTYLISTINGSAMPLE: PropertyProps[] = [
  {
    name: "Villa Arnelle Beach House",
    rating: 4.9,
    address: {
      street: "123 Ocean Drive",
      city: "Malibu",
      country: "USA",
    },
    image: "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?q=80&w=2574&auto=format&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1568605114967-8130f3a36994?q=80&w=2670&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1613490493576-7fde63acd811?q=80&w=2670&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1593696140826-c58b02198d4a?q=80&w=2670&auto=format&fit=crop",
    ],
    description: "A beautiful beachfront villa with stunning ocean views. Perfect for a relaxing getaway.",
    category: ["Wifi", "Kitchen", "Free parking", "Pool", "Air conditioning"],
    price: 350,
    reviews: [
      {
        avatar: "https://randomuser.me/api/portraits/women/68.jpg",
        name: "Jane Doe",
        rating: 5,
        comment: "Absolutely breathtaking! The views are incredible and the house is perfect.",
      },
      {
        avatar: "https://randomuser.me/api/portraits/men/68.jpg",
        name: "John Smith",
        rating: 4.8,
        comment: "A wonderful stay. Very clean and well-equipped. Will definitely be back.",
      },
    ],
  },
];