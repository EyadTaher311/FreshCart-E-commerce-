import getAllCategories from '@/app/api/allcategories'
import React from 'react'
import CategorySwiper from '../CategorySwiper/CategorySwiper'

export default async function CategorySlider() {
  const response = await getAllCategories()

  
  const categories = Array.isArray(response) ? response : response.data

  if (!categories || !Array.isArray(categories)) {
    return <div>No categories found</div>
  }

  return (
    <div className="my-8">
      <CategorySwiper data={categories} />
    </div>
  )
}
