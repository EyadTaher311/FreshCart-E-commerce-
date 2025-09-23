"use client";

import React, { createContext, useContext, useEffect, useState, ReactNode } from "react";
import axios, { AxiosError } from "axios";
import { toast } from "sonner";
import { useSession } from "next-auth/react";

// --- Types ---
export interface WishlistProduct {
  _id: string;
  title: string;
  imageCover: string;
  price: number;
  ratingsAverage: number;
  category: { name: string };
}

interface WishlistApiItem {
  product: WishlistProduct;
}

interface WishlistApiResponse {
  data: WishlistApiItem[];
}

interface WishlistContextType {
  wishlist: WishlistProduct[];
  toggleWishlist: (product: WishlistProduct) => void;
  isLiked: (id: string) => boolean;
  loading: boolean;
}

// --- Context ---
const WishlistContext = createContext<WishlistContextType>({
  wishlist: [],
  toggleWishlist: () => {},
  isLiked: () => false,
  loading: false,
});

interface WishlistProviderProps {
  children: ReactNode;
}

export const WishlistProvider: React.FC<WishlistProviderProps> = ({ children }) => {
  const { data: session } = useSession();
  const [wishlist, setWishlist] = useState<WishlistProduct[]>([]);
  const [loading, setLoading] = useState(false);

  
  useEffect(() => {
    if (!session?.token) {
      setWishlist([]);
      return;
    }

    const fetchWishlist = async () => {
      try {
        const res = await axios.get<WishlistApiResponse>(
          "https://ecommerce.routemisr.com/api/v1/wishlist",
          { headers: { token: session.token } }
        );
        setWishlist(res.data.data.map((item) => item.product));
      } catch (err: unknown) {
        if (err instanceof AxiosError) {
          toast.error(err.response?.data?.message || "Failed to fetch wishlist");
        } else {
          toast.error("Failed to fetch wishlist");
        }
      }
    };

    fetchWishlist();
  }, [session]);

  
  const toggleWishlist = async (product: WishlistProduct) => {
    if (!session?.token) {
      toast.error("Login required to manage wishlist");
      return;
    }

    setLoading(true);
    try {
      const liked = wishlist.some((p) => p._id === product._id);

      if (liked) {
        await axios.delete(
          `https://ecommerce.routemisr.com/api/v1/wishlist/${product._id}`,
          { headers: { token: session.token } }
        );
        setWishlist((prev) => prev.filter((p) => p._id !== product._id));
        toast.success("Removed from wishlist");
      } else {
        await axios.post(
          "https://ecommerce.routemisr.com/api/v1/wishlist",
          { product: product._id },
          { headers: { token: session.token } }
        );
        setWishlist((prev) => [...prev, product]);
        toast.success("Added to wishlist");
      }
    } catch (err: unknown) {
      if (err instanceof AxiosError) {
        toast.error(err.response?.data?.message || "Failed to update wishlist");
      } else {
        toast.error("Failed to update wishlist");
      }
    } finally {
      setLoading(false);
    }
  };

  
  const isLiked = (id: string) => wishlist.some((p) => p._id === id);

  return (
    <WishlistContext.Provider value={{ wishlist, toggleWishlist, isLiked, loading }}>
      {children}
    </WishlistContext.Provider>
  );
};

export const useWishlist = () => useContext(WishlistContext);
