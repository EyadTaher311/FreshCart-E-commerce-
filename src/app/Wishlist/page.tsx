"use client";

import React from "react";
import Link from "next/link";
import { useWishlist } from "@/app/WishlistContext";
import { Button } from "@/components/ui/button";

export default function WishlistPage() {
  const { wishlist, toggleWishlist, loading, isLiked } = useWishlist();

  if (wishlist.length === 0)
    return (
      <p className="text-center mt-10 font-bold text-emerald-600">
        Your wishlist is empty.
      </p>
    );

  return (
    <div className="container w-[80%] mx-auto my-12">
      <h1 className="text-2xl font-bold mb-6 text-emerald-600">
        Your Wishlist
      </h1>
      <div className="flex flex-wrap gap-4">
        {wishlist.map((product) => (
          <div
            key={product._id}
            className="w-full md:w-1/2 lg:w-1/4 xl:w-1/5 p-2"
          >
            <div className="border rounded-lg shadow-md overflow-hidden relative">
              <Link href={`/products/${product._id}`}>
                <img
                  src={product.imageCover}
                  alt={product.title}
                  className="w-full h-48 object-cover"
                />
              </Link>
              <div className="p-2">
                <h2 className="font-bold">{product.title}</h2>
                <p className="text-emerald-600">{product.category.name}</p>
                <p className="font-semibold">{product.price} EGP</p>
                <p>⭐ {product.ratingsAverage}</p>
              </div>
              <div className="p-2 flex justify-between gap-2">
                <Button
                  onClick={() => toggleWishlist(product)}
                  disabled={loading}
                  className="bg-red-500 hover:bg-red-600 text-white w-full"
                >
                  {isLiked(product._id) ? "Remove" : "Add"}
                </Button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
