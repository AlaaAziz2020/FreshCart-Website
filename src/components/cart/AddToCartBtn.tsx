"use client";

import React, { useContext, useState } from "react";
import { Button } from "../ui/button";
import { Plus, ShoppingCart } from "lucide-react";
import { addProductToCart } from "@/actions/cart.action";
import { toast } from "sonner";
import { Spinner } from "../ui/spinner";
import { useSession } from "next-auth/react";
import { CartContext } from "@/provider/cart.provider";

export default function AddToCartBtn({
  prodId,
  isIcon = false,
}: {
  prodId: string;
  isIcon?: boolean;
}) {
  const [isLoading, setIsLoading] = useState(false);

  const { data: session } = useSession();

  const { getCartData } = useContext(CartContext);

  async function addToCart(productId: string) {
    try {
      setIsLoading(true);

      const token = session?.token;

      if (!token) {
        toast.error("Please login first");
        return;
      }

      const response = await addProductToCart(productId);

      toast.success(response.message);

      getCartData();
    } catch (error) {
      toast.error((error as Error).message);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <Button
      disabled={isLoading}
      onClick={() => addToCart(prodId)}
      className={
        isIcon
          ? "w-10 h-10 rounded-full bg-green-600 text-white cursor-pointer flex items-center justify-center hover:bg-green-500 transition p-0"
          : "grow cursor-pointer"
      }
    >
      {isLoading ? (
        <Spinner />
      ) : isIcon ? (
        <Plus size={18} />
      ) : (
        <>
          <ShoppingCart />
          Add To Cart
        </>
      )}
    </Button>
  );
}