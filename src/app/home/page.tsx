import React from 'react'
import Image  from 'next/image'
import homebanner from "@/components/ui/home-slider.png"
import shippingicon from "@/components/ui/blueicon-icon.svg"
import paymentcard from "@/components/ui/payment-card.svg"
import returnscard from "@/components/ui/returns-card.svg"
import supportcard from "@/components/ui/support-card.svg"
import { Van} from "lucide-react";

import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"
import Catsection from '../catsection/page'
import Categories from '@/app/categories/page'

export default function Home() {
  return (
    <>
    {/*Slider */}
   <Carousel className="w-full mt-3 ">
    <CarouselContent className=''>
        {[1, 2, 3].map((_, index) => (
            <CarouselItem key={index}>
            <div className="relative w-full h-[400px] ">
              <Image
                  src={homebanner}
                  alt="banner"
                  fill
                  className="object-cover"
                  priority
                />
                
               <div className=" absolute inset-0 bg-green-500/70 flex items-center">
                  <div className="container px-15 text-white">

                    <h1 className="banner-text text-sm md:text-3xl font-bold mb-4 leading-tight">
                      Fresh Products Delivered <br />
                      to your Door
                    </h1>

                    <p className="banner-text text-lg mb-6">
                      Get 20% off your first order
                    </p>

                    <div className=" banner-text flex gap-2">
                      <button className="bg-white text-green-600 px-6 py-2 rounded-lg font-semibold cursor-pointer transition-transform duration-400 hover:scale-110">
                        Shop Now
                      </button>

                      <button className="border border-white/50 bg-transparent px-6 py-2 rounded-lg cursor-pointer transition-transform duration-400 hover:scale-110 font-bold">
                        View Deals
                      </button>
                    </div>

                  </div>

                </div>

              </div>
        
          </CarouselItem>
        ))}
      </CarouselContent >
           <CarouselPrevious className="left-4 text-green-400 w-14 h-13  cursor-pointer transition-transform duration-300 transform hover:scale-110  " />
        <CarouselNext className="right-4 text-green-400 w-14 h-13  cursor-pointer transition-transform duration-300 transform hover:scale-110 " />
  
    </Carousel>
      {/*Silder*/}


      {/* cards */}
      <div className='home-cards bg-gray-50 py-8'>
        <div className='container mx-auto px-8'>
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 transition-transform duration-400">
          {/*col 1 */}
 <div className="w-full">
  <Card className="p-4 rounded-xl shadow-sm hover:shadow-md transition">
      <CardHeader className='flex flex-col '>
        {/* <Van className="text-blue-600" /> */}
      <div className="flex flex-nowrap gap-3">
        <span className='bg-blue-50 rounded-full p-3'>
        <Image className='w-6' src={shippingicon}  alt="" />
        </span>
    <div className="flex flex-col gap-2 pt-2">

      <h3 className="text-sm text-gray-800 font-semibold leading-none">
        Free Shipping
      </h3>
      <p className="text-gray-500 text-xs leading-none">
        On orders over 500 EGP
      </p>

    </div>
    </div>
      

        <CardDescription>
          {/* This card uses the small size variant. */}
        </CardDescription>
      </CardHeader>

    </Card>
    </div>
            {/*col 1 */}
        {/*col 2 */}
<div className="w-full">
  <Card className="p-4 rounded-xl shadow-sm hover:shadow-md transition">
      <CardHeader className='flex flex-col  '>
        {/* <Van className="text-blue-600" /> */}
      <div className="flex flex-nowrap gap-3">
        <span className='bg-emerald-50 rounded-full p-3'>
        <Image className='w-6' src={paymentcard}  alt="" />
        </span>
    <div className="flex flex-col gap-1 pt-1">

      <h3 className="text-sm text-gray-800 font-semibold leading-none">
        Secure Payment
      </h3>

      <p className="text-gray-500 text-xs leading-none">
        100% secure transactions
      </p>

    </div>
    </div>
      

        <CardDescription>
          {/* This card uses the small size variant. */}
        </CardDescription>
      </CardHeader>

    </Card>
    </div>
        {/*col 2 */}
                {/*col 3 */}
<div className="w-full">
  <Card className="p-4 rounded-xl shadow-sm hover:shadow-md transition">
      <CardHeader className='flex flex-col  '>
        {/* <Van className="text-blue-600" /> */}
      <div className="flex flex-nowrap gap-3">
        <span className='bg-orange-50 rounded-full p-3'>
        <Image className='w-6' src={returnscard}  alt="" />
        </span>

    <div className="flex flex-col gap-1 pt-1">

      <h3 className="text-sm text-gray-800 font-semibold leading-none">
       Easy Returns
      </h3>
      <p className="text-gray-500 text-xs leading-none">
        On orders over 500 EGP
      </p>
    </div>
    </div>
        <CardDescription>
          {/* This card uses the small size variant. */}
        </CardDescription>
      </CardHeader>

    </Card>
    </div>
            {/*col 3 */}
            {/*col 4 */}
<div className="w-full">
  <Card className="p-4 rounded-xl shadow-sm hover:shadow-md transition">
      <CardHeader className='flex flex-col  '>
        {/* <Van className="text-blue-600" /> */}
      <div className="flex flex-nowrap gap-3">
        <span className='bg-purple-50 rounded-full p-3'>
        <Image className='w-6' src={supportcard}  alt="" />
        </span>
    <div className="flex flex-col gap-1 pt-1">

      <h3 className="text-sm font-semibold leading-none text-gray-800">
        Free Shipping
      </h3>

      <p className="text-gray-500 text-xs leading-none">
        On orders over 500 EGP
      </p>

    </div>
    </div>
      

        <CardDescription>
          {/* This card uses the small size variant. */}
        </CardDescription>
      </CardHeader>

    </Card>
    </div>
                {/*col 4 */}

</div>

        </div>
      </div>
      {/* cards */ }
      {/* cat section */}
      <Catsection/> 
      {/* <Categories/> */}
      {/* cat section */}

    </>
  )
}
