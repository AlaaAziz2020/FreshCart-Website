import { brandI } from "@/types/brand.type";
import React from "react";

import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import Link from "next/link";
import { Heart, ShoppingCart, Eye, Star, RefreshCw } from "lucide-react";
import { Card, CardContent,CardHeader,CardTitle } from "@/components/ui/card"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  // CarouselNext,
  // CarouselPrevious,
} from "@/components/ui/carousel"

import Image from "next/image";

export default async function brandDetails({
  params,
}: {
  params: Promise<{ brandId: string }>;
}) {
  const { brandId } = await params;
  console.log(brandId);

  const response = await fetch(
    `${process.env.NEXT_PUBLIC_BASE_URL}/brands/${brandId}`
  );

  const data = await response.json();
      if (!data.data) {
  throw new Error("No data");
}

  const brand: brandI = data.data;
  console.log("brand",brand);

 return (
    <main>
{/* {brand && (
  <div className="bg-gradient-to-r from-green-600 to-green-400 py-16">
    <div className="container mx-auto flex items-center gap-6 px-6 text-white">
   <Breadcrumb className="pb-3">
      <BreadcrumbList>

        <BreadcrumbItem>
          <BreadcrumbLink >
            <Link className="text-lg font-semibold" href="/">Home</Link>
          </BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbLink >
            <Link className="text-lg font-semibold" href="/brands">Brands</Link>
          </BreadcrumbLink>
        </BreadcrumbItem>

      </BreadcrumbList>
    </Breadcrumb>
      <div className="bg-white p-4 rounded-xl shadow-lg">
        <Image
          src={brand.image}
          width={80}
          height={80}
          alt={brand.name}
        />
      </div>

      <div>
        <h1 className="text-3xl font-bold text-red-500">
  TEST
</h1>
        <h1 className="text-3xl font-bold">
          {brand.name}
        </h1>
        <p className="text-white/90">
          Shop {brand.name} products
        </p>
      </div>

    </div>
  </div>
)} */}
{brand && (
  <div className="bg-gradient-to-r from-green-600 to-green-400 py-16">
    <div className="container mx-auto px-6 text-white ">

      {/*  Breadcrumb */}
      <Breadcrumb className="mb-6 ">
        <BreadcrumbList>

          <BreadcrumbItem>
            <BreadcrumbLink >
              <Link href="/" className="text-black text-sm">
                Home
              </Link>
            </BreadcrumbLink >
          </BreadcrumbItem>

          <BreadcrumbSeparator className="text-black" />

          <BreadcrumbItem>
            <BreadcrumbLink >
              <Link href="/brands" className="text-black text-sm">
                Brands
              </Link>
            </BreadcrumbLink>
          </BreadcrumbItem>

          <BreadcrumbSeparator className="text-white" />

          <BreadcrumbItem>
            <BreadcrumbPage className="text-white text-sm font-semibold">
              {brand.name}
            </BreadcrumbPage>
          </BreadcrumbItem>

        </BreadcrumbList>
      </Breadcrumb>

      <div className="flex items-center gap-6">

        <div className="bg-white p-4 rounded-xl shadow-lg">
          <Image
            src={brand.image}
            width={80}
            height={80}
            alt={brand.name}
          />
        </div>

        <div>
          <h1 className="text-3xl font-bold">
            {brand.name}
          </h1>
          <p className="text-white/90">
            Shop {brand.name} products
          </p>
        </div>

      </div>

    </div>
  </div>
)}
      <div className="max-w-5xl mx-auto py-10">

        <Card className="grid grid-cols-1 md:grid-cols-2 mt-10 gap-6 p-6">
          {/* image */}
          <div>
            <Carousel>
              <CarouselContent>
                <CarouselItem>
                  <Image
                    src={brand.image}
                    width={500}
                    height={500}
                    className="w-full object-cover rounded-lg"
                    alt={brand.name}
                  />
                </CarouselItem>
              </CarouselContent>
            </Carousel>
          </div>

          {/* details */}
          <div className="flex flex-col justify-center">
            <CardHeader className="space-y-3">
              <CardTitle className="text-2xl">{brand.name}</CardTitle>

              <p className="text-gray-500">
                Explore products from this brand
              </p>
            </CardHeader>

            <CardContent>
              {/* <button className="bg-black text-white py-3 rounded-lg mt-3 w-full flex items-center justify-center gap-2">
                <ShoppingCart size={18} />
                View Products
              </button> */}
              <Link href={`/products?brand=${brand._id}`}>
  <button className="bg-black text-white py-3 rounded-lg mt-3 w-full flex items-center justify-center gap-2">
    <ShoppingCart size={18} />
    View Products
  </button>
</Link>
            </CardContent>
          </div>
        </Card>
      </div>
    </main>
  );
}