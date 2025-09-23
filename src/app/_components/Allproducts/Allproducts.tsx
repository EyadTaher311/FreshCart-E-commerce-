import getProducts from "@/app/api/products.api";
import React from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import Link from "next/link";
import AddToCartButton from "@/app/_components/AddToCartButton/AddToCartButton";
import { ProductType, Category } from "../../../types/products.t";


const getCategoryName = (category: string | Category): string => {
  return typeof category === "string" ? category : category.name;
};

export default async function AllProducts() {
  const data: ProductType[] = await getProducts();

  return (
    <div className="container w-[80%] mx-auto my-12">
      <div className="flex flex-wrap">
        {data.map((currentProduct) => (
          <div
            className="w-full md:w-1/2 lg:w-1/4 xl:w-1/5 p-2"
            key={currentProduct.id}
          >
            <Card className="gap-2 p-2">
              <Link href={`/products/${currentProduct.id}`}>
                <CardHeader>
                  <CardTitle>
                    <img
                      src={currentProduct.imageCover}
                      alt={currentProduct.title}
                      className="w-full h-48 object-cover"
                    />
                  </CardTitle>
                  <CardDescription className="text-emerald-600">
                    {getCategoryName(currentProduct.category)}
                  </CardDescription>
                </CardHeader>

                <CardContent className="font-bold">
                  <p>{currentProduct.title}</p>
                </CardContent>

                <CardFooter>
                  <div className="flex justify-between w-full">
                    <span>{currentProduct.price} EGP</span>
                    <span>
                      {currentProduct.ratingsAverage}{" "}
                      <i className="fas fa-star text-yellow-500"></i>
                    </span>
                  </div>
                </CardFooter>
              </Link>

              <AddToCartButton productId={currentProduct.id} />
            </Card>
          </div>
        ))}
      </div>
    </div>
  );
}
