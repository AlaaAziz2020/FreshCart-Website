"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { categoryI } from "@/types/category.type";

export default function Categories() {
  const [categories, setCategories] = useState<categoryI[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/categories`)
      .then((res) => res.json())
      .then((data) => {
        console.log(data);
        setCategories(data.data);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <div className="container mx-auto p-6 text-center text-xl font-semibold">
        Loading...
      </div>
    );
  }

  return (
    <main>
      <div className="container mx-auto p-6">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">

          {categories.map((cat) => (
            <Link key={cat._id} href={`/categories/${cat._id}`}>
              <div className="bg-white rounded-xl shadow p-4 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 cursor-pointer">

                <div className="w-full h-[140px] flex items-center justify-center">
                  <Image
                    src={cat.image}
                    width={200}
                    height={200}
                    alt={cat.name}
                    className="object-contain w-full h-full rounded-md"
                  />
                </div>

                <p className="mt-3 text-center font-semibold">
                  {cat.name}
                </p>

              </div>
            </Link>
          ))}

        </div>
      </div>
    </main>
  );
}
