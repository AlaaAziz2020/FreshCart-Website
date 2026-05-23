"use client"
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
import { ArrowLeft, Folder, Tag } from "lucide-react";
import { useParams } from "next/navigation";
import CartItem from "@/components/cart/cart.item";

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

export default  function CategoryDetails(){
//   params,
// }: {
//   params: { categoryId: string };
// }) {
const params = useParams();
const categoryId = params.categoryId as string;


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
console.log(category?.image)
  return (
    <main>
      <div className="bg-gradient-to-r from-green-500 to-green-400 py-16 text-white">
<div className="container mx-auto max-w-7xl">
            <Breadcrumb className="mb-4">
            <BreadcrumbList className="text-white/80">
              <BreadcrumbItem>
                <BreadcrumbLink className="hover:text-white">
                  <Link href="/">Home</Link>
                </BreadcrumbLink>
              </BreadcrumbItem>

<BreadcrumbSeparator className="text-white">
  /
</BreadcrumbSeparator>
              <BreadcrumbItem>
                <BreadcrumbLink className="hover:text-white">
                  <Link href="/categories">Categories</Link>
                </BreadcrumbLink>
              </BreadcrumbItem>

<BreadcrumbSeparator className="text-white">
  /
</BreadcrumbSeparator>
              <BreadcrumbItem>
                <BreadcrumbPage className="text-white font-semibold">{category?.name}</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>

             <div className="flex gap-6">

          <div className="bg-white/20 p-4 rounded-xl shadow-lg w-[80px] h-[80px] flex items-center justify-center">
  {category?.image && (
  <Image
    src={category?.image}
    width={60}
    height={60}
    alt={category?.name || "category"}
  />)}
</div>


        <div className="">
          <h1 className="text-3xl text-white font-medium">
            {category?.name}
          </h1>

          <p className="text-md text-white/80 mt-2">
             Choose a subcategory to browse products


          </p>
        </div>

      </div>
        </div>
      </div>

<div className="container mx-auto py-8 px-4  ">
          <div className="flex  mb-3">
   <Link href="/categories" className="text-gray-600 text-sm hover:text-green-600  flex gap-2 mb-5">
        <ArrowLeft className="w-5 "/>
              Back to Categories
        </Link>
        </div>
     
        <h2 className="mb-4 text-xl font-semibold">{subCategory.length} Subcategories in Supermarket</h2>

        {subCategory.length === 0 ? (
          <p className="text-gray-500">No subcategories found.</p>
        ) : (
          <div className="grid grid-cols-2 grid-cols-3 lg:grid-cols-4 gap-8 mt-8 ">
            {subCategory.map((sub) => (
<Link key={sub._id}
 href={`/products?subcategory=${sub._id}`}>

<div className="group bg-white rounded-lg border border-gray-100 p-8 shadow-sm hover:shadow-xl hover:border-green-200 transition-all duration-300 hover:-translate-y-1 h-[180px] w-full flex flex-col">

  <div className="w-12 h-12 rounded-xl bg-green-100 flex items-center justify-center mb-6 ">
    <Folder className="w-7 h-9 text-green-600" />
  </div>

  <p className="font-semibold text-gray-700 text-lg hover:text-green-600">
    {sub.name}
  </p>
</div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
