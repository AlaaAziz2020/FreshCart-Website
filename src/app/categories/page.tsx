"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { categoryI } from "@/types/category.type";
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "@/components/ui/breadcrumb";
import { Box, Layers, Layers2, Tag } from "lucide-react";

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
      <div className="container mx-auto ">
<div className="bg-gradient-to-r from-green-500 to-green-400  text-white py-12 px-6 mb-8">
 <div className="max-w-6xl mx-5">
      {/* <Breadcrumb className="mb-6">
        <BreadcrumbList className="text-white/70 text-sm">

          <BreadcrumbItem>
            <Link className="hover:text-white transition-all" href="/">Home</Link>
          </BreadcrumbItem>

                    <BreadcrumbSeparator className="text-white" >/</BreadcrumbSeparator >

          <BreadcrumbItem>
            <BreadcrumbPage className="text-white font-medium ">
               Categories
            </BreadcrumbPage>
          </BreadcrumbItem>

        </BreadcrumbList>
      </Breadcrumb> */}
         <Breadcrumb className="mb-6">
        <BreadcrumbList className="text-white/70 text-sm">

          <BreadcrumbItem>
            <Link className="hover:text-white transition-all" href="/">Home</Link>
          </BreadcrumbItem>

                    <BreadcrumbSeparator className="text-white" >/</BreadcrumbSeparator > 
          <BreadcrumbItem>
            <BreadcrumbPage className="text-white font-medium ">
               Categories
            </BreadcrumbPage>
          </BreadcrumbItem>

        </BreadcrumbList>
      </Breadcrumb>

      {/* <div className="flex items-center gap-6">

        <div className="bg-white/20  px-2 rounded-xl shadow-lg">
          <Layers className="w-8 h-12 text-white" />
        </div>

        <div>
          <h1 className="text-3xl font-bold">
            All Categories
          </h1>

          <p className="text-md text-white/80 mt-2">
            Browse our wide range of product categories
          </p>
        </div>

      </div> */}
           <div className="flex items-center gap-6">

        <div className="bg-white/20  px-2 rounded-xl shadow-lg">
          <Layers2 className="w-8 h-12 text-white" />
        </div>

        <div>
          <h1 className="text-3xl font-bold">
                All Categories
          </h1>

          <p className="text-md text-white/80 mt-2">
            Browse our wide range of product categories
              
          </p>
        </div>

      </div>

    </div>
  
  </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 mt-8 mb-10">

          {categories.map((cat) => (
            <Link key={cat._id} href={`/categories/${cat._id}`}>
<div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-pointer">
<div className="w-full h-[220px] flex items-center justify-center rounded-xl overflow-hidden bg-gray-50 mb-4">                  <Image
                    src={cat.image}
                    width={200}
                    height={200}
                    alt={cat.name}
className="w-full h-full object-contain hover:scale-105 transition-transform duration-500"                  />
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
