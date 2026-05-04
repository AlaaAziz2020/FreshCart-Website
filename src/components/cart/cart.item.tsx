"use client";

import React, { useContext, useEffect, useState } from 'react'
import { Card } from "@/components/ui/card";
import { cartProductI } from '@/types/cart.type';
import Image from 'next/image';
import { removeProductFromCart, updateProductFromCart } from "@/actions/cart.action";
import { toast } from 'sonner';
import { Spinner } from '../ui/spinner';
import { Trash } from 'lucide-react';
import { CartContext } from '@/provider/cart.provider';



export default function CartItem({
  item,
  setProducts
}: {
  item: cartProductI,
  setProducts: (products: cartProductI[]) => void
}) {

  const [isLoading, setIsLoading] = useState(false);
  const [isLoadingUpdateInc, setIsLoadingUpdateInc] = useState(false);
    const [isLoadingUpdateDec, setIsLoadingUpdateDec] = useState(false);
  const [productCounter, setProductCounter] = useState(0);
  const [productCount , setProductCount] = useState(0);
    const {getCartData} = useContext(CartContext)
  

  useEffect(() => {
    setProductCounter(productCount)
  }, [item])
    useEffect(() => {
    setProductCount(item.count)
  }, [item])

  async function removeProduct(prodId: string) {
    try {
      setIsLoading(true)
      const response = await removeProductFromCart(prodId);

      toast.success("Product removed from cart");

        if (response?.data?.products) {
      setProducts(response.data.products);
      getCartData()
    } else {
      setProducts([]); 
    }
    } catch (error) {
      console.log(error);
      toast.error((error as Error).message);
    } finally {
      setIsLoading(false)
    }
  }

  async function updateCart(prodId: string, count: number) {
    try {
      if (count > productCounter) {
  setIsLoadingUpdateInc(true);
} else {
  setIsLoadingUpdateDec(true);
}
      // setIsLoadingUpdate(true)
      const response = await updateProductFromCart(prodId, count);

      toast.success("cart updated");

      setProducts(response.data.products)
        getCartData()
    } catch (error) {
      console.log(error);
      toast.error((error as Error).message);
    } finally {
       setIsLoadingUpdateInc(false);
       setIsLoadingUpdateDec(false)
    }
  }

  return (
    <Card className="p-6 shadow-md">
      <div className="flex gap-6">

        {/* Image */}
        <div className="w-24 h-24 bg-gray-200 rounded relative overflow-hidden">
          <Image
            src={item.product.imageCover}
            alt="Product"
            fill
            className="object-cover rounded"
          />
        </div>

        {/* Info */}
        <div className="flex-1 flex flex-col justify-between">
          <div>
            <h3 className="font-bold text-lg">{item.product.title}</h3>
            <p className="text-gray-500 text-sm">
              {item.product.brand.name} {item.product.category.name}
            </p>
          </div>

          {/* Counter */}
          <div className="flex items-center gap-4">
            <div className="flex border rounded">

              <button
                disabled={isLoadingUpdateDec}
                onClick={() => productCount > 1 && updateCart(item.product._id, productCount - 1)}
                className="px-3 py-1"
              >
                {isLoadingUpdateDec ? <Spinner /> : "-"}
              </button>

              <span className="px-4">{productCount}</span>

              <button
                disabled={isLoadingUpdateInc}
                onClick={() => updateCart(item.product._id, productCount + 1)}
                className="px-3 py-1"
              >
                {isLoadingUpdateInc ? <Spinner /> : "+"}
              </button>

            </div>
          </div>
        </div>

        {/* Price + Remove */}
        <div className="flex flex-col items-end justify-between">
          <div className="font-bold text-black flex flex-col justify-end text-lg mb-2">

          
          <p className="text-gray-500 text-sm">Price {item.price} /Item EGP</p>
          <p className="lg">Total {item.price * productCount} EGP</p>

</div>
          <button disabled={isLoading}
            onClick={() => removeProduct(item.product._id)}
            className="text-red-500 border px-3 py-1 rounded "
          >
            {isLoading ? <Spinner /> : <Trash  />}
          </button>
        </div>
</div>
    </Card>
  );
}