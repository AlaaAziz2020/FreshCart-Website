"use client";

import { ArrowLeft, Heart, ShoppingCart, Trash2 } from "lucide-react";
import React, { useEffect, useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Spinner } from "@/components/ui/spinner";
import Image from "next/image";
import { wishlistI } from "@/types/wishlist.type";
import { useSession } from "next-auth/react";
import { clearWishlist, getLoggedUserWishlist, removeProductFromWishlist } from "@/actions/wishlist.action";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { useContext } from "react";
import { WishlistContext } from "@/provider/wishlist.provider";
export default function Wishlist() {
  const [products, setProducts] = useState<wishlistI[]>([]);
  const { getWishlistData } = useContext(WishlistContext);
  const [isWishlistLoading, setIsWishlistLoading] = useState(false);
  const { data: session, status } = useSession();
  const router = useRouter();



useEffect(() => {
  if (status === "loading") return;

  if (!session) {
    router.push("/signin");
  } else {
    getWishlist(); 
  }
}, [session, status]); 
  async function getWishlist() {
    try {
      setIsWishlistLoading(true);
      // const token = localStorage.getItem("token");
          const response = await getLoggedUserWishlist();
            console.log(response);

      setProducts(response.data || []);
    } catch (err) {
      console.log(err);
    } finally {
      setIsWishlistLoading(false);
    }
  }


 async function removeItem(id: string) {
    const oldProducts = products;

  try {


    setProducts((prev) => prev.filter((item) => item._id !== id));
        await removeProductFromWishlist(id); 
        toast.success("Product Removed From Wishlist Successfully ");
        getWishlistData();

  } catch (err) {
    console.log(err);
        setProducts(oldProducts);
toast.error("Something Wrong Went");
  }
  
}
  if (isWishlistLoading) {
    return (
      <div className="h-screen flex items-center justify-center flex-col gap-6">
        <Spinner className="size-10 text-green-700" />
        <p className="text-gray-500">Loading Wishlist...</p>
      </div>
    );
  }

  if (products.length === 0) {
    return (
      <div className="flex h-screen items-center justify-center flex-col gap-6">
        <Link
          href="/products"
          className="inline-flex h-16 min-w-56 items-center justify-center rounded-2xl border-2 border-black bg-black px-6 text-white"
        >
          Shop Now
        </Link>

        <p>Your Wishlist is Empty </p>
      </div>
    );
  }
  return (
    <div >
      <div className="container mx-auto px-4 mt-5">

        {/* breadcrumb */}
        <div className="flex items-center gap-2 text-sm text-gray-500 mb-5">
          <Link href="/">Home</Link>
          <span>/</span>
          <span className="text-black font-medium">Wishlist</span>
        </div>

        {/* title */}
        <div className="flex items-center gap-4 mb-10">
          <div className="w-12 h-12 rounded-xl bg-red-50 flex items-center justify-center">
            <Heart className="text-red-500 fill-red-500" />
          </div>

          <div>
            <h1 className="text-2xl font-bold pt-3">My Wishlist</h1>

            <p className="text-gray-600 text-sm mt-1">
              {products.length} item saved
            </p>
          </div>
        </div>

        {/* table header */}
        <div className="hidden md:grid grid-cols-12 bg-gray-50 border 
        rounded-t-3xl px-8 py-4 text-gray-500 font-medium">
          <p className="col-span-6">Product</p>
          <p className="col-span-2 text-center">Price</p>
          <p className="col-span-2 text-center">Status</p>
          <p className="col-span-2 text-center">Actions</p>
        </div>

        {/* products */}
        <div className="bg-white border border-t-0 rounded-b-3xl overflow-hidden">

          {products.map((product) => (
            <div
              key={product._id}
              className="grid grid-cols-12 items-center gap-6 px-8 py-6 border-b last:border-0"
            >

              {/* product */}
              <div className="flex items-center gap-4 col-span-6">
                <div className="w-24 h-24 border rounded-2xl p-2 bg-[#f9f9f9]">
                  <Image
                    src={product.imageCover}
                    width={100}
                    height={100}
                    alt={product.title}
                    className="w-full h-full object-contain"
                  />
                </div>

                <div>
                  <h3 className="font-semibold text-lg">
                    {product.title}
                  </h3>

                  <p className="text-gray-500 text-sm">
                    Women's Fashion
                  </p>
                </div>
              </div>

              {/* price */}
              <div className="flex justify-center col-span-2">
                <p className="font-semibold text-md">
                  {product.price} EGP
                </p>
              </div>

              {/* status */}
<div className="flex justify-center col-span-2">
                  <span className="bg-green-50 text-green-700 text-xs px-4 py-2 rounded-full font-medium">
                  ● In Stock
                </span>
              </div>

              {/* actions */}
<div className="flex justify-end items-center gap-3 col-span-2">
                <button className="bg-green-600 hover:bg-green-700 text-white text-sm px-5 py-2 rounded-lg flex items-center gap-2 transition">
                  <ShoppingCart size={18} />
                  Add To Cart
                </button>

                <button
                  onClick={() => removeItem(product._id)}
                  className="w-10 h-10 rounded-xl border flex items-center justify-center hover:bg-red-50 transition"
                >
                  <Trash2 className="text-gray-400 hover:fill-red-300 hover:text-red-500" />
                </button>

              </div>
            </div>
          ))}
        </div>

        {/* continue shopping */}
        <Link
          href="/products"
          className="mb-9 pt-8  flex text-gray-500 hover:text-green-600 text-sm font-medium transition-colors"
        >
          <ArrowLeft className="px-1 pb-1 mx-1 "/>
            Continue Shopping
        </Link>
      </div>
    </div>
  );
}