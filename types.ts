
export interface Product {
  id: number;
  name: string;
  price: number;
  imageUrl: string;
  description: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface ShippingInfo {
  fullName: string;
  email: string;
  address: string;
  complement: string;
  city: string;
  state: string;
  zip: string;
}

export enum CheckoutStep {
  CART = 'CART',
  SHIPPING = 'SHIPPING',
  PAYMENT = 'PAYMENT',
  CONFIRMATION = 'CONFIRMATION',
}
