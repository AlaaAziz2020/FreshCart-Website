"use client";

import { getLoggedUserWishlist } from "@/actions/wishlist.action";
import { wishlistI } from "@/types/wishlist.type";
import { useSession } from "next-auth/react";
import React, { createContext, useEffect, useState } from "react";

interface WishlistContextI {
  noOfWishlistItems: number;
  isWishlistLoading: boolean,
  getWishlistData:()=> void,
}

export const WishlistContext = createContext<WishlistContextI>({
  noOfWishlistItems: 0,
  isWishlistLoading:false,
  getWishlistData :()=>{},
    
});


export default function WishlistContextProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [noOfWishlistItems, setnoOfWishlistItems] = useState(0);
  const [ isWishlistLoading , setIsWishlistLoading] = useState(false)
const {data : session , status} = useSession();
console.log(status);
  async function getWishlistData() {
    try {
                setIsWishlistLoading(true)

        const response = await getLoggedUserWishlist();
      console.log(response);

    

    //   if (response?.numOfCartItems !== undefined) {
        setnoOfWishlistItems(response.count);
    } catch (error) {
      console.log(error);
    }
    finally {
        setIsWishlistLoading(false)
    }
  }

useEffect(() => {
  if (status === "unauthenticated") return;
  if (status === "authenticated") {
    getWishlistData();
  }
}, [status]);

  return (
    <>
     <WishlistContext.Provider value={{ noOfWishlistItems, isWishlistLoading , getWishlistData }}>
      {children}
  
    </WishlistContext.Provider>
    </>
   
  );
}