"use client";

import { getLoggedUserCart } from "@/actions/cart.action";
import { cartI } from "@/types/cart.type";
import { useSession } from "next-auth/react";
import React, { createContext, useEffect, useState } from "react";

interface CartContextI {
  noOfCartItems: number;
  isCartLoading: boolean,
  getCartData:()=> void,
  totalCartPrice:number,
  cartId:number
}

export const CartContext = createContext<CartContextI>({
  noOfCartItems: 0,
  isCartLoading:false,
  getCartData :()=>{},
  totalCartPrice:0,
  cartId:0
    

});


export default function CartContextProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [noOfCartItems, setnoOfCartItems] = useState(0);
  const [isCartLoading , setIsCartLoading] = useState(false)
  const [totalCartPrice, setTotalCartPrice] = useState(0);
  const [cartId , setcartId] = useState(0)
const {data : session , status} = useSession();
console.log(status);
  async function getCartData() {
    try {
        setIsCartLoading(true)
      const response: cartI = await getLoggedUserCart();
      console.log(response);
      const totalItems = response.data.products.reduce((acc, counter)=>
        acc + counter.count , 0)
    

    //   if (response?.numOfCartItems !== undefined) {
        setnoOfCartItems(totalItems);
        setTotalCartPrice(response.data.totalCartPrice)
       setcartId(response.cartId)
    } catch (error) {
      console.log(error);
    }
    finally {
        setIsCartLoading(false)
    }
  }

useEffect(() => {
  if (status === "unauthenticated") return;
  if (status === "authenticated") {
    getCartData();
  }
}, [status]);

  return (
    <>
     <CartContext.Provider value={{ noOfCartItems,isCartLoading , getCartData,totalCartPrice, cartId }}>
      {children}
  
    </CartContext.Provider>
    </>
   
  );
}