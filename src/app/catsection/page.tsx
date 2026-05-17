"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { categoryI } from "@/types/category.type";
import { ArrowLeft, ArrowRight, Flame, Star } from "lucide-react";

export default function CatSection() {
  const [categories, setCategories] = useState<categoryI[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/categories`)
      .then((res) => res.json())
      .then((data) => {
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
    <>
    <main className="pb-17">
<div className="container mx-auto px-6 mt-20 md:mt-20">
  <div className="flex items-center gap-3 mb-6">
  
  <div className="h-8 w-1.5 bg-gradient-to-b from-emerald-500 to-emerald-700 rounded-full"></div>


<h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-2">

  Shop By {""}
  <span className=" text-green-600">
    Category
  </span>
  
</h2>
</div>
        <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-6 gap-4">

          {categories.map((cat) => (
            <Link 
              key={cat._id}
              href={`/categories/${cat._id}`}
            >
              <div className="bg-white rounded-lg p-4 text-center shadow-sm hover:shadow-md transition group cursor-pointer">
<div className="w-[110px] h-[110px] mx-auto overflow-hidden  flex items-center justify-center  p-4 rounded-full ">
  <Image
    src={cat.image}
    width={110}
    height={110}
    alt={cat.name}
    className="w-full h-full object-cover rounded-full"
  />

</div>

                <p className=" text-center font-semibold">
                  {cat.name}
                </p>

              </div>
            </Link>
          ))}

        </div>
      </div>
      

    
    </main>
    {/* Cards */}
    <div className="">
      
<div className="grid grid-cols-1 md:grid-cols-2 gap-6 justify-items-center container mx-auto px-28">
      <div className="relative overflow-hidden rounded-2xl bg-linear-to-br  from-emerald-500 to-emerald-700 p-8 text-white w-full max-w-[650px]" >
    <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2"></div>
    <div className="absolute bottom-0 left-0 w-32 h-32 bg-white/10 rounded-full translate-y-1/2 -translate-x-1/2"></div>
    <div className="relative z-10">
      <div className="inline-flex items-center gap-2 bg-white/20 px-3 py-1 rounded-full text-sm mb-4">
      <Flame className="text-orange-600"/>
      <span>Deal of the Day</span>
      </div>
      <h3 className="text-2xl md:text-3xl font-bold mb-2">Fresh Organic Fruits</h3>
      <p className="text-white/80 mb-4">Get up to 40% off on selected organic fruits</p>
      <div className="flex items-center gap-4 mb-6">
        <div className="text-3xl font-bold">40% OFF</div>
        <div className="text-sm text-white/70">Use code:
         <span className="font-bold text-white">ORGANIC40</span>
         </div>
         </div>
         <Link className="inline-flex items-center gap-2 bg-white text-emerald-600 px-6 py-2 rounded-full font-semibold hover:bg-gray-100 transition-colors" href="/products">Shop Now
        <ArrowRight/>
         </Link>
         </div>
         </div>
         <div className="relative overflow-hidden rounded-2xl bg-linear-to-br from-orange-400 to-rose-500 p-8 text-white w-full max-w-[650px]" >
          <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2"></div>
          <div className="absolute bottom-0 left-0 w-32 h-32 bg-white/10 rounded-full translate-y-1/2 -translate-x-1/2"></div>
          <div className="relative z-10">
            <div className="inline-flex items-center  bg-white/20  py-1 rounded-full
             text-sm mb-4">
              <Star className="text-yellow-600"/>
              
              <span>New Arrivals</span>
            </div>
              <h3 className="text-2xl md:text-3xl font-bold mb-2">Exotic Vegetables</h3>
              <p className="text-white/80 mb-4">Discover our latest collection of premium vegetables</p>
              <div className="flex items-center gap-4 mb-6">
                <div className="text-3xl font-bold">25% OFF</div>
                <div className="text-sm text-white/70">Use code: 
                <span className="font-bold text-white">FRESH25</span>
                </div>
                </div>
                <Link className="inline-flex items-center gap-2 bg-white text-orange-500 px-6 py-2 rounded-full font-semibold hover:bg-gray-100 transition-colors" href="/products?sort=newest">
                Explore Now
                   <ArrowRight  className="text-orange-500"/>
                </Link>
                </div>
                </div>
                </div>
    </div>
    </>
  );
}