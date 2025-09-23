"use client"
import axios , {AxiosError} from "axios"


export default async function getUserCart() {
  try {
    const token = localStorage.getItem("token")

    if (!token) {
      console.warn("⚠️ No token found in localStorage")
      return { status: "error", message: "Please Log In To See Cart" }
    }

    const { data } = await axios.get("https://ecommerce.routemisr.com/api/v1/cart", {
      headers: {
        token, 
      },
    })

    return { status: "success", data }
  } catch (error: unknown) {
    if (error instanceof AxiosError)
    return { status: "error", message: error.response?.data?.message || error.message }
  }
}
