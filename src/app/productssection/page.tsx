import React from 'react'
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

    import AddToWishlistBtn from "../wishlist/AddToWishlistBtn";
export default async function ProductsSection() {

  const response = await fetch(
    `${process.env.NEXT_PUBLIC_BASE_URL}/products`
  );

  const data = await response.json();

  const products: productI[] = data.data   ;

  return (
    <div className="container mx-auto px-6 py-14">

      <div className="flex items-center gap-3 mb-8">

        <div className="h-8 w-1.5 bg-gradient-to-b from-emerald-500 to-emerald-700 rounded-full"></div>

        <h2 className="text-2xl md:text-3xl font-bold text-gray-800">
          Featured
          <span className="text-green-600"> Products</span>
        </h2>

      </div>
        {/* grid */}
{products.length > 0 ? (
  <div className="grid gap-6 grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
    
    {products.map((product) => (
      <div key={product._id}>
        <Link href={`/products/${product._id}`}>
<Card className="relative cursor-pointer m-auto overflow-hidden border-0 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 rounded-2xl">
            <Image
              src={product.imageCover}
              width={1000}
              height={1000}
className="w-full h-[220px] object-contain p-4 group-hover:scale-105 transition duration-300"              alt="product"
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
  );
}