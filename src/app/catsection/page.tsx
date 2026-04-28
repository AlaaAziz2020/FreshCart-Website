import Image from 'next/image';
import React from 'react'
import {categoryI} from "@/types/category.type"
export default async function CatSection() {
  try {
    const response = await fetch(
      "https://ecommerce.routemisr.com/api/v1/categories"
    );

    if (!response.ok) {
      throw new Error("Failed to fetch");
    }

    const data = await response.json();

    return (
      <div>
        {/* اعرضي الداتا هنا */}
      </div>
    );
  } catch (error) {
    console.log("ERROR:", error);

    return (
      <div className="text-center py-10 text-red-500">
        Failed to load categories 😢
      </div>
    );
  }
}
