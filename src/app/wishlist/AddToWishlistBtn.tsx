"use client";

import React, { useState } from "react";
import { Heart } from "lucide-react";
import { addProductToWishlist } from "@/actions/wishlist.action";
import { toast } from "sonner";
import { Spinner } from "@/components/ui/spinner";
import { useSession } from "next-auth/react";

export default function AddToWishlistBtn({ prodId }: { prodId: string }) {
  const [isLoading, setIsLoading] = useState(false);
  const [isAdded, setIsAdded] = useState(false);
  const { data: session } = useSession();

  async function addToWishlist(productId: string) {
    try {
      setIsLoading(true);

      const token = session?.token;
        
      if (!token) {
        toast.error("Please login first");
        return;
      }

      const response = await addProductToWishlist(productId);

      toast.success(response.message);
       setIsAdded(true)
    } catch (error) {
      toast.error((error as Error).message);
    } finally {
      setIsLoading(false);
    }
  }

  return (
 <div
      onClick={(e) => {
        e.preventDefault();
        addToWishlist(prodId);
      }}
      className="bg-white rounded-full p-2 shadow cursor-pointer"
    >
      {isLoading ? (
        <Spinner />
      ) : (
        <Heart
          size={18}
          className={
            isAdded
              ? "text-red-500 fill-red-500" 
              : "text-gray-600 hover:text-red-500"
          }
        />
      )}
    </div>
  );
}