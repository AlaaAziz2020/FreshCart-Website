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
import { categoryI } from "@/types/category.type";

export default async function Categories() {
  const response = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/categories`);
  const data = await response.json();

    const categories: categoryI[] = data.data;

  return (
    <main>
        <div className="container mx-auto p-6">

      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">

      {categories.map((cat) => (
  <Link key={cat._id} href={`/categories/${cat._id}`}>

    <div className="text-center cursor-pointer">

      <Image
        src={cat.image}
        width={120}
        height={120}
        alt={cat.name}
        className="mx-auto rounded-full"
      />

      <p className="mt-2 font-medium">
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