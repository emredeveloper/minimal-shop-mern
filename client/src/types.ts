export type Product = {
  _id: string;
  name: string;
  description: string;
  image: string;
  brand: string;
  category: string;
  price: number;
  inStock: boolean;
  rating: number;
  numReviews: number;
};

export type CartItem = {
  product: Product;
  qty: number;
};

export type CustomerInfo = {
  name: string;
  email: string;
  address: string;
};

export type OrderPayload = {
  items: Array<{ product: string; qty: number }>;
  customer: CustomerInfo;
  totalPrice: number;
};
