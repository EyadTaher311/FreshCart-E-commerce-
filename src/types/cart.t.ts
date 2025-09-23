// types/cart.ts

export interface Product {
  id: string;
  title: string;
  price: number;
  imageCover: string;
}

export interface CartItem {
  id: string; // cart item id
  product: Product;
  count: number;
}

export interface CartResponse {
  items: CartItem[];
  totalPrice: number;
}

export interface AddCartItemResponse {
  item: CartItem;
}

export interface UpdateCartItemResponse {
  item: CartItem;
}

export interface RemoveCartItemResponse {
  success: boolean;
}

export interface ClearCartResponse {
  success: boolean;
}

export interface CheckoutResponse {
  url: string;
}
