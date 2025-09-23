"use client"

import { Button } from "@/components/ui/button"
import { toast } from "sonner"
import  addToCart  from "@/CartActions/addToCart"


export default function AddToCartButton({ productId }: { productId: string }) {
  const handleClick = async (e: React.MouseEvent) => {
    e.preventDefault()   // ❌ stop Link navigation
    e.stopPropagation()  // ❌ stop bubbling up to Card

    const res = await addToCart(productId)

    if (res.success) {
      toast.success(res.message)
    } else {
      toast.error(res.message)
    }
  }

  return (
    <Button
      onClick={handleClick}
      className="bg-emerald-700 hover:bg-black text-white w-full md:w-auto"
    >
      Add To Cart
    </Button>
  )
}
