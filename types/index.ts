// Yemek öğesi tipi
export interface FoodItem {
  id: string;
  name: string;
  description: string;
  image: string;
  price: string;
  rating: number;
}

// Kullanıcı tipi
export interface User {
  uid: string;
  email: string;
  displayName?: string;
}