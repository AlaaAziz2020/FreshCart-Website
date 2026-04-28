import { productI } from "@/types/product.type";
import Image from "next/image";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Heart, ShoppingCart,Eye, Star ,RefreshCw  } from "lucide-react";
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
        <div className="container mx-auto p-6">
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
        
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">

  {brands.map((brand) => (
  <Link key={brand._id} href={`/products?brand=${brand._id}`}>
    
    <div className="text-center cursor-pointer">
      <Image
        src={brand.image}
        width={120}
        height={120}
        alt={brand.name}
        className="mx-auto rounded-full"
      />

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