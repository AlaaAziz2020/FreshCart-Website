"use client"
import { Trash2 } from "lucide-react";
import React, { useEffect, useState } from "react";
import { Card } from "@/components/ui/card";
import { getCart } from "@/actions/cart.action";
import { cartI, cartProductI } from "@/types/cart.type";
import { Button } from "@/components/ui/button";
import CartItem from "@/components/cart/cart.item";
import Loading from "../loading";
import Link from "next/link";
import { Avatar } from "@/components/ui/avatar";
import { Spinner } from "@/components/ui/spinner";


export default function Cart() {
const [products ,setProducts] = useState<cartProductI[]>([]);
const [isLoading,setIsLoading] = useState(false)
  async function getAllProductCart() {
    try {
      setIsLoading(true);  
      const response:cartI = await getCart();
      console.log(response);
      setProducts(response.data.products)
    } catch(error) {
       console.log(error);
      }
      finally{
        setIsLoading(false);
      }
    }
  
  useEffect(()=>{
          // get cart
          getAllProductCart();
  },[])
  if(isLoading){
    return <>
        <div className='h-screen flex items-center justify-center flex-col gap-6'>
            {/* <div className="container mx-auto flex justify-between items-center"> */}

        {/* logo */}
        {/* <div className="nav-logo">

            <div className=" w-10 h-10   text-white  bg-green-500 flex items-center justify-center rounded-lg">
              F
            </div>
            Cart
         
          
        </div> */}

        {/* spinner */}
        <Spinner className="size-10  text-green-700" />
        <p className="text-gray-500  ">...........Loading Products</p>
    </div>

    
    </>
  }
  return (
    <div className="container mx-auto px-4 py-8 max-w-7xl">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-black mb-2">
          Shopping Cart
        </h1>
        <p className="text-gray-500 text-sm">
          1 items in your cart
        </p>
      </div>

      <div className="flex flex-col lg:flex-row gap-6">
        {/* Left Column - Cart Items */}
        <div className="flex-1 space-y-5">
            {products && products.map((product)=> 
            <CartItem key={product._id} item={product} setProducts={setProducts}/> )}          
        </div>
        {/* Right Column - Order Summary */}
<div className="lg:w-96">
  <Card className="p-6 shadow-md">
    <h2 className="font-bold text-black text-xl mb-6">
      Order Summary
    </h2>

    <div className="space-y-4 mb-6">
      {/* Subtotal */}
      <div className="flex justify-between items-center">
        <span className="text-black">
          Subtotal: 10 items
        </span>
        <span className="text-black">
          20000 EGP
        </span>
      </div>

      {/* Shipping */}
      <div className="flex justify-between items-center">
        <span className="text-black">
          Shipping
        </span>
        <span className="text-green-600">
          Free
        </span>
      </div>

      {/* Total */}
      <div className="flex justify-between items-center pt-4 border-t border-gray-200">
        <span className="font-bold text-black">
          Total
        </span>
        <span className="font-bold text-black">
          20000 EGP
        </span>
      </div>
    </div>

    {/* Action Buttons */}
    <div className="space-y-3">
      <Button className="w-full bg-black text-white hover:bg-black/90 h-12 rounded-md">
        Proceed to Checkout
      </Button>
        <Button className="w-full bg-black text-white hover:bg-black/90 h-12 rounded-md">
             Continue Shopping
      </Button>
    </div>
  </Card>
</div>
      </div>
    { /* Clear Cart Button */}
<div className="flex justify-end mt-6">
  <button className="flex cursor-pointer items-center gap-2 text-red-500 hover:underline border border-red-500 rounded px-3 py-1">
    <Trash2 className="w-4 h-4" />
    <span>Clear Cart</span>
  </button>
</div>
    </div>
  );
}