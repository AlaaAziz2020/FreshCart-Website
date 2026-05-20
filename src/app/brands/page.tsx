import { productI } from "@/types/product.type";
import Image from "next/image";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Heart, ShoppingCart,Eye, Star ,RefreshCw, Tag  } from "lucide-react";
import { Button } from "@/components/ui/button";
import React from "react";
import Link from "next/link";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import { brandI } from "@/types/brand.type";

export default async function Brands() {
  const response = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/brands`);
  const data = await response.json();

    const brands: brandI[] = data.data;

  return (
    
    <main>
        <div className="container mx-auto ">
          <div className="bg-gradient-to-br from-violet-600
           via-violet-500 to-purple-400 px-5 pt-18 pb-18">
   <Breadcrumb className="mb-6 ">
        <BreadcrumbList className="text-white/80 text-sm">

          <BreadcrumbItem className="hover:text-white">
            <Link href="/">Home</Link>
          </BreadcrumbItem>
          <BreadcrumbSeparator className="text-white" >/</BreadcrumbSeparator >
          <BreadcrumbItem>
            <BreadcrumbPage className="text-white font-medium ">
                Brands
            </BreadcrumbPage>
          </BreadcrumbItem>

        </BreadcrumbList>
      </Breadcrumb>

      <div className="flex items-center gap-6">

        <div className="bg-white/20  px-2 rounded-xl shadow-lg">
          <Tag className="w-8 h-12 text-white" />
        </div>

        <div>
          <h1 className="text-3xl font-bold text-white">
            Top Brands
          </h1>

          <p className="text-md text-white/80 mt-1">
            Shop from your favorite brands
          </p>
        </div>

      </div>
          </div>
  
        
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4 mb-15 mt-10">

  {brands.map((brand) => (
  <Link key={brand._id} href={`/products?brand=${brand._id}`}>
    
<div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-pointer text-center">    
  <div className="w-full h-[180px] flex items-center justify-center rounded-xl overflow-hidden bg-gray-50 mb-4">

    <Image
    src={brand.image}
    width={180}
    height={180}
    alt={brand.name}
    className="w-[160px] h-[160px] object-contain hover:scale-105 transition-transform duration-500"
  />
      </div>
       <p className="mt-2 font-medium">
        {brand.name}
      </p>
    </div>
  </Link>
))}

      </div>

    </div>
    </main>
  );
}