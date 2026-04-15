import Image from 'next/image';
import React from 'react'
import {categoryI} from "@/types/category.type"
export default async function CatSection() {

    const response = await fetch (`https://ecommerce.routemisr.com/api/v1/categories`  ,{
        method: "GET"
    })

    console.log(response);
    const data = await response.json()
    console.log(data)
    const categories: categoryI[] = data.data
    console.log(categories)
  return (
    <>
    <div className="container mx-auto px-6 py-10">

      <h2 className="text-2xl font-bold mb-6">
        Shop By Category
      </h2>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">

        {categories.map((cat) => (
          <div key={cat._id} className="bg-white p-4 rounded-xl shadow-sm text-center hover:shadow-md transition">

            <Image
              src={cat.image}
              alt={cat.name}
              width={80}
              height={80}
              className="mx-auto rounded-full"
            />

            <p className="mt-3 text-sm font-medium">
              {cat.name}
            </p>

          </div>
        ))}

      </div>

    </div>
    </>
  )
}
