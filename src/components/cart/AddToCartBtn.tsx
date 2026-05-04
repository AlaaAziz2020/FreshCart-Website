"use client";

import React, { useContext, useState } from "react";
import { Button } from "../ui/button";
import { ShoppingCart } from "lucide-react";
import { addProductToCart } from "@/actions/cart.action";
import { toast } from "sonner";
import { Spinner} from "../ui/spinner";
import { useSession } from "next-auth/react";
import { CartContext } from "@/provider/cart.provider";

export default function AddToCartBtn({ prodId }: { prodId: string }) {
  const [isLoading, setIsLoading] = useState(false);
  const { data: session } = useSession();
  const {getCartData} = useContext(CartContext)

  async function addToCart(productId: string) {
    try {
      setIsLoading(true);

      const token = session?.token;

      if (!token) {
        toast.error("Please login first");
        return;
      }

      const response = await addProductToCart(productId);
      console.log(response);
            console.log("REMOVE RESPONSE:", response);


      toast.success(response.message);
      getCartData()
    
    } catch (error) {
      // throw error
      toast.error((error as Error).message);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <Button
      disabled={isLoading}
      onClick={() => addToCart(prodId)}
      className="grow cursor-pointer"
    >
      {isLoading ? <Spinner /> : <ShoppingCart />}
      Add To Cart
    </Button>
  );
}