

"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { toast } from "sonner";
import { useSession } from "next-auth/react";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import AddToCartButton from "../_components/AddToCartButton/AddToCartButton";
import { useWishlist } from "@/app/WishlistContext";

interface Product {
  _id: string;
  title: string;
  imageCover: string;
  price: number;
  ratingsAverage: number;
  category: { name: string; _id?: string };
}

interface ProductsResponse {
  data: Product[];
}

export default function Products() {
  const { data: session } = useSession();
  const [products, setProducts] = useState<Product[]>([]);
  const { toggleWishlist, isLiked, loading: wishlistLoading } = useWishlist();
  const [localLoadingId, setLocalLoadingId] = useState<string | null>(null);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch(
          "https://ecommerce.routemisr.com/api/v1/products",
          {
            cache: "no-store",
          }
        );
        if (!res.ok) {
          throw new Error(`HTTP error! status: ${res.status}`);
        }
        const json: ProductsResponse = await res.json();
        setProducts(json.data || []);
      } catch (err) {
        console.error("Failed to fetch products:", err);
        toast.error("Failed to fetch products");
      }
    };
    fetchProducts();
  }, []);

  if (products.length === 0) {
    return <p className="text-center mt-10">Loading products...</p>;
  }

  const handleWishlist = async (product: Product, e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    if (!session?.user) {
      toast.error("Please login to add products to your wishlist");
      return;
    }

    try {
      setLocalLoadingId(product._id);
      await toggleWishlist(product);
      // after toggling, check if it's liked now
      const likedNow = isLiked(product._id);
      toast.success(likedNow ? "Added to wishlist" : "Removed from wishlist");
    } catch (err) {
      console.error("Failed in wishlist toggle:", err);
      toast.error("Failed to update wishlist");
    } finally {
      setLocalLoadingId(null);
    }
  };

  return (
    <div className="container w-[80%] mx-auto my-12">
      <h1 className="text-2xl font-bold mb-6">Products</h1>
      <div className="flex flex-wrap">
        {products.map((product) => (
          <div className="w-full md:w-1/2 lg:w-1/4 xl:w-1/5 p-4" key={product._id}>
            <Link href={`/products/${product._id}`} className="block group relative">
              <Card className="gap-2 p-2 h-full flex flex-col cursor-pointer transition-transform group-hover:scale-105">
                <CardHeader className="relative">
                  <CardTitle>
                    <div className="relative w-full h-[200px]">
                      <Image
                        src={product.imageCover}
                        alt={product.title}
                        layout="fill"
                        objectFit="cover"
                        className="rounded-md"
                        // you might need to adjust if using newer next/image API
                      />
                    </div>
                  </CardTitle>
                  <CardDescription className="text-emerald-600">
                    {product.category.name}
                  </CardDescription>

                  <button
                    type="button"
                    onClick={(e) => handleWishlist(product, e)}
                    disabled={wishlistLoading || localLoadingId === product._id}
                    className={`absolute top-2 right-2 text-2xl transition-transform duration-300 ${
                      isLiked(product._id)
                        ? "text-red-500 scale-110 hover:scale-125"
                        : "text-gray-400 hover:scale-125"
                    }`}
                  >
                    {localLoadingId === product._id ? (
                      <span className="animate-spin">🔄</span>
                    ) : isLiked(product._id) ? (
                      "❤️"
                    ) : (
                      "🤍"
                    )}
                  </button>
                </CardHeader>

                <CardContent className="font-bold flex-1">
                  <p>{product.title}</p>
                </CardContent>

                <CardFooter className="flex flex-col gap-2">
                  <div className="flex justify-between w-full">
                    <span>{product.price} EGP</span>
                    <span>{product.ratingsAverage} ⭐</span>
                  </div>
                  <AddToCartButton productId={product._id} />
                </CardFooter>
              </Card>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
  