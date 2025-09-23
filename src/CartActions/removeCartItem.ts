"use client"
import axios from "axios"
import AxiosError from "axios"

export default async function clearCart() {
  const token = localStorage.getItem("token")
  try {
    const { data } = await axios.delete("https://ecommerce.routemisr.com/api/v1/cart", {
      headers: { token: token || "" },
    })
    return data
  } catch (error: unknown) {
    if (error instanceof AxiosError)

    throw error
  }
}
