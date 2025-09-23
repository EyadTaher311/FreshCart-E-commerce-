"use client"

import axios, { AxiosError } from "axios"


export default async function updateCartItemQuantity(productId: string, count: number) {
  const token = localStorage.getItem("token")
  try {
    const { data } = await axios.put(
      `https://ecommerce.routemisr.com/api/v1/cart/${productId}`,
      { count }, 
      {
        headers: { token: token || "" },
      }
    )
    return data
  } catch (error: unknown) {
    if (error instanceof AxiosError)
    throw error
  }
}
