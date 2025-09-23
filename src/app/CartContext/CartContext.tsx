"use client";
import React, { createContext, useContext, useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import axios from "axios";

interface ProductInCart {
  product: { id: string; title: string; imageCover: string };
  count: number;
  price: number;
}

interface CartContextType {
  products: ProductInCart[];
  cartCount: number;
  setProducts: React.Dispatch<React.SetStateAction<ProductInCart[]>>;
  refreshCart: () => void;
}

const CartContext = createContext<CartContextType>({
  products: [],
  cartCount: 0,
  setProducts: () => {},
  refreshCart: () => {},
});

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { data: session } = useSession();
  const [products, setProducts] = useState<ProductInCart[]>([]);

  const refreshCart = async () => {
    if (!session?.token) return;
    try {
      const api = axios.create({
        baseURL: "https://ecommerce.routemisr.com/api/v1",
        headers: { token: session.token },
      });
      const { data } = await api.get("/cart");
      if (data.status === "success") setProducts(data.data.products);
    } catch (err) {
      console.error("Failed to refresh cart:", err);
    }
  };

  const cartCount = products.reduce((sum, p) => sum + p.count, 0);

  useEffect(() => {
    refreshCart();
  }, [session?.token]);

  return (
    <CartContext.Provider value={{ products, cartCount, setProducts, refreshCart }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
