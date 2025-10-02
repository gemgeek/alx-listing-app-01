export interface Address {
  street: string;
  city: string;
  country: string;
}

export interface Review {
  avatar: string;
  name: string;
  rating: number;
  comment: string;
}

export interface PropertyProps {
  name: string;
  rating: number;
  address: Address;
  image: string;
  images: string[];
  description: string;
  category: string[]; // For amenities
  price: number;
  reviews: Review[];
}