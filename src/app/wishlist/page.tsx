"use client";

import { Trash2 } from "lucide-react";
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
export default function Wishlist() {
  const [products, setProducts] = useState<wishlistI[]>([]);
  const [isLoading, setIsLoading] = useState(false);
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
      setIsLoading(true);
      // const token = localStorage.getItem("token");
          const response = await getLoggedUserWishlist();
            console.log(response);

      setProducts(response.data || []);
    } catch (err) {
      console.log(err);
    } finally {
      setIsLoading(false);
    }
  }


 async function removeItem(id: string) {
    const oldProducts = products;

  try {


    setProducts((prev) => prev.filter((item) => item._id !== id));
        await removeProductFromWishlist(id); 
        toast.success("Product Removed From Wishlist Successfully ");

  } catch (err) {
    console.log(err);
        setProducts(oldProducts);
toast.error("Something Wrong Went");
  }
  
}
  if (isLoading) {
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
    <div className="container mx-auto px-4 py-8 max-w-7xl">

      {/* Header */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-black mb-2">
          My Wishlist 
        </h1>
        <p className="text-gray-500 text-sm">
          {products.length} items in your wishlist
        </p>
      </div>

      {/* Products */}
      <div className="space-y-5">
        {products.map((product) => (
          <Card
            key={product._id}
            className="p-4 flex items-center justify-between"
          >
            {/* left */}
            <div className="flex items-center gap-4">
              <Image
                src={product.imageCover}
                width={80}
                height={80}
                alt={product.title}
                className="object-contain"
              />

              <div>
                <p className="font-semibold">{product.title}</p>
                <p className="text-gray-500 text-sm">
                  {product.price} EGP
                </p>
              </div>
            </div>

            {/* right */}
            <div className="flex items-center gap-3">
              
              {/* remove */}
              <button onClick={() => removeItem(product._id)}>
                <Trash2 className="text-red-500 cursor-pointer" />
              </button>

            </div>
          </Card>
        ))}
      </div>

    </div>
  );
}