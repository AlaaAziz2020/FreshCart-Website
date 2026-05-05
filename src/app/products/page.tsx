"use client";
import Image from "next/image";
import { productI } from "@/types/product.type";
import Link from "next/link";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Plus, Heart, ShoppingCart,Eye, Star ,RefreshCw, Box  } from "lucide-react";
import { addProductToCart } from "@/actions/cart.action";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import AddToWishlistBtn from "../wishlist/AddToWishlistBtn";

export default async function Products({
    searchParams,
}: {
searchParams: Promise<{ brand?: string; subcategory?: string; category?: string }>;}) {

const { brand, subcategory, category } = await searchParams;
  const response = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/products`);
  const data = await response.json();

  const allProducts: productI[] = data.data;

  const products = subcategory
  
  ? allProducts.filter((p) => p.subcategory?._id === subcategory)
  : brand
  ? allProducts.filter((p) => p.brand?._id === brand)
  : category
  ? allProducts.filter((p) => p.category?._id === category)
  : allProducts;
  

  let brandInfo = null;
  let categoryInfo = null;

if (category) {
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_BASE_URL}/categories/${category}`
  );
  const data = await res.json();
  categoryInfo = data.data;
}

  if (brand) {
    const brandRes = await fetch(
      `${process.env.NEXT_PUBLIC_BASE_URL}/brands/${brand}`
    );
    const brandData = await brandRes.json();
    brandInfo = brandData.data;
  }

  return (
    <main>
      <div className="container mx-auto pt-8">
        
        {brandInfo && (
  <div className="bg-gradient-to-r from-green-500 to-green-400  text-white py-12 px-6 mb-8">
   <div className="max-w-6xl mx-auto">

 <Breadcrumb className="mb-6">
  <BreadcrumbList className="text-white/80 text-sm">

              <BreadcrumbItem>
                <BreadcrumbLink>
                  <Link href="/" className="text-gray-100 text-sm hover:text-white hover:font-bold transition-colors">
                    Home
                  </Link>
                </BreadcrumbLink>
              </BreadcrumbItem>

              <BreadcrumbSeparator className="text-white" />

              <BreadcrumbItem>
                <BreadcrumbLink>
                  <Link href="/brands" className="text-gray-100 text-sm hover:text-white hover:font-bold transition-colors">
                    Brands
                  </Link>
                </BreadcrumbLink>
              </BreadcrumbItem>

              <BreadcrumbSeparator className="text-white" />

              <BreadcrumbItem>
                <BreadcrumbPage className="text-white text-sm font-semibold">
                  {brandInfo.name}
                </BreadcrumbPage>
              </BreadcrumbItem>

            </BreadcrumbList>
          </Breadcrumb>
          </div>
    <div className="max-w-6xl mx-auto flex items-center gap-6">

      <div className="bg-white p-4 rounded-xl shadow-lg flex items-center justify-center w-[80px] h-[80px]">
      {/* Breadcrumb */}
        
  <Image
    src={brandInfo.image}
    width={60}
    height={60}
    className="object-contain"
    alt={brandInfo.name}
  />
</div>
      <div>
        <h1 className="text-3xl font-bold">
          {brandInfo.name}
        </h1>
        <p className="text-sm opacity-90">
          Shop {brandInfo.name} products
        </p>
      </div>

    </div>
  </div>
)}

     {categoryInfo && (
  <div className="bg-gradient-to-r from-green-500 to-green-400 text-white py-12 px-6 mb-8">
    
    <div className="max-w-6xl mx-auto">

      <Breadcrumb className="mb-6">
        <BreadcrumbList className="text-white/80 text-sm">

          <BreadcrumbItem>
            <Link href="/">Home</Link>
          </BreadcrumbItem>

          <BreadcrumbSeparator />

          <BreadcrumbItem>
            <Link href="/categories">Categories</Link>
          </BreadcrumbItem>

          <BreadcrumbSeparator />

          <BreadcrumbItem>
            <BreadcrumbPage>
              {categoryInfo.name}
            </BreadcrumbPage>
          </BreadcrumbItem>

        </BreadcrumbList>
      </Breadcrumb>

    </div>

    <div className="max-w-6xl mx-auto flex items-center gap-6">

      <div className="bg-white p-4 rounded-xl shadow-lg w-[80px] h-[80px] flex items-center justify-center">
        <Image
          src={categoryInfo.image}
          width={60}
          height={60}
          alt={categoryInfo.name}
        />
      </div>

      <div>
        <h1 className="text-3xl font-bold">
          {categoryInfo.name}
        </h1>
        <p className="text-sm opacity-90">
          Browse products in {categoryInfo.name}
        </p>
      </div>

    </div>
  </div>
)}   
        {/* grid */}
{products.length > 0 ? (
  <div className="grid gap-6 grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
    
    {products.map((product) => (
      <div key={product._id}>
        <Link href={`/products/${product._id}`}>
          <Card className="relative cursor-pointer m-auto">

            <Image
              src={product.imageCover}
              width={1000}
              height={1000}
              className="w-full h-[190px] object-contain"
              alt="product"
            />

            {/* <div className="absolute top-3 right-3 flex flex-col gap-2">
              <WishlistButton id={product._id} />
            </div> */}
            <div className="absolute top-3 right-3 flex flex-col gap-2">

  <AddToWishlistBtn prodId={product._id} />
    {/* <div className="bg-white rounded-full p-2 shadow cursor-pointer">
    <Heart className="text-gray-600 hover:text-red-500" size={18} />
  </div> */}


  <div className="bg-white rounded-full p-2 shadow cursor-pointer">
    <RefreshCw className="text-gray-600 hover:text-green-500" size={18} />
  </div>

  <div className="bg-white rounded-full p-2 shadow cursor-pointer">
    <Eye className="text-gray-600 hover:text-green-500" size={18} />
  </div>

</div>

            <CardHeader className="space-y-1">
              <div className="text-gray-400 text-sm">
                {product.category?.name}
              </div>

              <CardTitle className="text-lg font-medium line-clamp-1">
                {product.title}
              </CardTitle>
            </CardHeader>

            <CardContent className="flex items-center justify-between">
              <p className="text-lg font-semibold">
                {product.price} EGP
              </p>
            </CardContent>

          </Card>
        </Link>
      </div>
    ))}

  </div>
) : (
  <div className="flex flex-col items-center justify-center py-20 text-center">
    
    <div className="w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center mb-4">
      <Box />
    </div>

    <h2 className="text-xl font-semibold mb-2">
      No Products Found
    </h2>

    <p className="text-gray-500 mb-6">
      No products match your current filters.
    </p>

    <Link href="/products">
      <button className="bg-green-600 text-white px-6 py-2 rounded-full hover:bg-green-500">
        View All Products
      </button>
    </Link>

  </div>
)}
</div>
    </main>
  );
}