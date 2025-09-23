"use client"
import React from "react"
import { Swiper, SwiperSlide } from "swiper/react"
import "swiper/css/bundle"
import { Autoplay } from "swiper/modules"
import { CategoryType } from "./../../../types/categories.t"
import Image from "next/image"

export default function CategorySwiper({ data }: { data: CategoryType[] }) {
  return (
    <div className="w-[80%] mx-auto my-6">
      <Swiper
        spaceBetween={10}
        slidesPerView={7}
        modules={[Autoplay]}
        autoplay={{ delay: 2000 }}
        breakpoints={{
          320: { slidesPerView: 2, spaceBetween: 10 },
          640: { slidesPerView: 3, spaceBetween: 10 },
          1024: { slidesPerView: 5, spaceBetween: 15 },
          1280: { slidesPerView: 7, spaceBetween: 20 },
        }}
      >
        {data.map((category: CategoryType) => (
          <SwiperSlide key={category._id} className="flex flex-col items-center">
            <div className="relative w-full h-[150px]">
              <Image
                src={category.image}
                alt={category.name}
                fill
                className="object-cover rounded-lg"
              />
            </div>
            <p className="text-center font-bold mt-2">{category.name}</p>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  )
}
