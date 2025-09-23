"use client"

import axios from 'axios'

const BASE_URL = 'https://ecommerce.routemisr.com/api/v1/cart'

export default async function clearCart() {
  try {
    const res = await axios.delete(BASE_URL)
    return res.data
  } catch (error) {
    throw error
  }
}