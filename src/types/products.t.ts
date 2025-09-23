export interface ProductType{
   name: string
  id: string
  ratingsAverage: number
  price: number
  title: string
  category: string
  imageCover: string | Blob | undefined
  results: number
  metadata: Metadata
  data: Daum[]
 
}

export interface Metadata {
  currentPage: number
  numberOfPages: number
  limit: number
  nextPage: number
}

export interface Daum {
  id: string
  _id: string
  title: string
  slug: string
  description: string
  quantity: number
  price: number
  priceAfterDiscount?: number
  sold?: number
  images: string[]
  imageCover: string
  category: string | Category   
  brand: Brand
  subcategory: Subcategory[]
  availableColors?: string[]
  ratingsAverage: number
  ratingsQuantity: number
  createdAt: string
  updatedAt: string
}


export interface Subcategory {
  _id: string
    name: string | { en: string } 
  slug: string
  category: string
}

export interface Category {
  _id: string
  name: string
  slug: string
  image: string
}

export interface Brand {
  _id: string
  name: string
  slug: string
  image: string
}
