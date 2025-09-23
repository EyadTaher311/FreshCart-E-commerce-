"use client";

import React, { useState, useEffect } from "react";
import AddToCartButton from "@/app/_components/AddToCartButton/AddToCartButton";
import { toast } from "sonner";
import Link from "next/link";

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

interface ProductType {
  _id: string;
  title: string;
  description: string;
  imageCover: string;
  price: number;
  ratingsAverage: number;
  category: {
    _id: string;
    name: string;
  };
}

interface ProductDetailsClientProps {
  params: {
    id: string;
  };
}

export default function ProductDetailsClient({ params }: ProductDetailsClientProps) {
  const [product, setProduct] = useState<ProductType | null>(null);
  const [related, setRelated] = useState<ProductType[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProduct = async () => {
      setLoading(true);
      try {
        const res = await fetch(
          `https://ecommerce.routemisr.com/api/v1/products/${params.id}`,
          { cache: "no-store" }
        );

        if (!res.ok) throw new Error("Failed to fetch product details");

        const { data } = await res.json();
        setProduct(data);

        const relatedRes = await fetch(
          `https://ecommerce.routemisr.com/api/v1/products`,
          { cache: "no-store" }
        );

        if (!relatedRes.ok) throw new Error("Failed to fetch related products");

        const relatedData = await relatedRes.json();

        setRelated(
          relatedData.data
            .filter(
              (p: ProductType) =>
                p.category._id === data.category._id && p._id !== data._id
            )
            .slice(0, 4)
        );
      } catch (err) {
        if (err instanceof Error) {
          toast.error(err.message || "Error loading product");
        } else {
          toast.error("Unexpected error occurred");
        }
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [params.id]);

  if (loading) return <p className="text-center mt-10 text-emerald-600">Loading...</p>;
  if (!product) return <p className="text-center mt-10 text-red-600">Product not found</p>;

  return (
    <div className="container w-[80%] mx-auto my-12">
      <div className="flex flex-col md:flex-row gap-8">
        <div className="md:w-1/2">
          <img
            src={product.imageCover}
            alt={product.title}
            className="rounded-md w-full"
          />
        </div>

        <div className="md:w-1/2 flex flex-col">
          <h1 className="text-3xl font-bold mb-4">{product.title}</h1>
          <p className="text-emerald-600 font-medium mb-2">{product.category.name}</p>
          <p className="mb-4">{product.description}</p>
          <p className="text-xl font-semibold mb-2">{product.price} EGP</p>
          <p className="mb-6">⭐ {product.ratingsAverage}</p>
          <AddToCartButton productId={product._id} />
        </div>
      </div>

      {related.length > 0 && (
        <div className="mt-12">
          <h2 className="text-2xl font-bold mb-6">Related Products</h2>
          <div className="flex flex-wrap gap-4">
            {related.map((rel) => (
              <div key={rel._id} className="w-full md:w-1/2 lg:w-1/4 xl:w-1/5">
                <Link href={`/products/${rel._id}`} className="block group relative">
                  <Card className="gap-2 p-2 h-full flex flex-col cursor-pointer transition-transform group-hover:scale-105">
                    <CardHeader className="relative">
                      <CardTitle>
                        <img
                          src={rel.imageCover}
                          alt={rel.title}
                          className="rounded-md object-cover w-full h-[150px]"
                        />
                      </CardTitle>
                      <CardDescription className="text-emerald-600">
                        {rel.category.name}
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="font-bold flex-1">
                      <p>{rel.title}</p>
                    </CardContent>
                    <CardFooter className="flex flex-col gap-2">
                      <div className="flex justify-between w-full">
                        <span>{rel.price} EGP</span>
                        <span>⭐ {rel.ratingsAverage}</span>
                      </div>
                      <AddToCartButton productId={rel._id} />
                    </CardFooter>
                  </Card>
                </Link>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
