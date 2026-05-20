"use client";

import { useEffect, useState } from "react";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import Link from "next/link";
import Image from "next/image";
import { Tag } from "lucide-react";

type SubCategory = {
  _id: string;
  name: string;
  category: string;
};

type Category = {
  _id: string;
  name: string;
  image: string;
};

export default function CategoryDetails({
  params,
}: {
  params: { categoryId: string };
}) {
  const { categoryId } = params;

  const [category, setCategory] = useState<Category | null>(null);
  const [subCategory, setSubcategory] = useState<SubCategory[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadData() {
      const catRes = await fetch(
        `${process.env.NEXT_PUBLIC_BASE_URL}/categories/${categoryId}`
      );
      const catData = await catRes.json();
      setCategory(catData.data);

      const subRes = await fetch(
  `${process.env.NEXT_PUBLIC_BASE_URL}/categories/${categoryId}/subcategories`
      );
      const subData = await subRes.json();
      setSubcategory(subData.data || []);

      setLoading(false);
    }

    loadData();
  }, [categoryId]);

  if (loading) {
    return (
      <div className="text-center py-10 text-xl font-semibold">Loading...</div>
    );
  }

  return (
    <main>
      <div className="bg-gradient-to-r from-green-500 to-green-400 py-16 text-white">
<div className="container mx-auto max-w-7xl">
            <Breadcrumb className="mb-4">
            <BreadcrumbList className="text-white/80">
              <BreadcrumbItem>
                <BreadcrumbLink>
                  <Link href="/">Home</Link>
                </BreadcrumbLink>
              </BreadcrumbItem>

<BreadcrumbSeparator className="text-white">
  /
</BreadcrumbSeparator>
              <BreadcrumbItem>
                <BreadcrumbLink>
                  <Link href="/categories">Categories</Link>
                </BreadcrumbLink>
              </BreadcrumbItem>

<BreadcrumbSeparator className="text-white">
  /
</BreadcrumbSeparator>
              <BreadcrumbItem>
                <BreadcrumbPage>{category?.name}</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>

             <div className="flex items-center gap-6">

        <div className="bg-white/20  px-2 rounded-xl shadow-lg">
          <Tag className="w-8 h-12 text-white" />
        </div>

        <div>
          <h1 className="text-3xl font-bold">
            Top Brands
          </h1>

          <p className="text-md text-white/80 mt-2">
            Shop from your favorite brands
          </p>
        </div>

      </div>
        </div>
      </div>

      <div className="container mx-auto max-w-7xl py-8">
        <h2 className="mb-4 text-xl font-semibold">Subcategories</h2>

        {subCategory.length === 0 ? (
          <p className="text-gray-500">No subcategories found.</p>
        ) : (
          <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4 gap-8 mt-8">
            {subCategory.map((sub) => (
<Link href={`/products?subcategory=${sub._id}`}>
                <div className="rounded-lg border p-6 shadow hover:shadow-lg hover:-translate-y-1 transition-all duration-300 cursor-pointer bg-white">
                  <p className="font-semibold text-gray-700">{sub.name}</p>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
