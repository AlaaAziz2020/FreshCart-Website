import React from 'react'
import Image  from 'next/image'
import homebanner from "@/components/ui/home-slider.png"
import shippingicon from "@/components/ui/blueicon-icon.svg"
import paymentcard from "@/components/ui/payment-card.svg"
import returnscard from "@/components/ui/returns-card.svg"
import supportcard from "@/components/ui/support-card.svg"
import { Apple, ArrowRight, Leaf, Mail, Play, Star, Tag, Van} from "lucide-react";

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
import CatSection from '../app/catsection/page'
import ProductsSection from './productssection/page'
import { Field, FieldDescription } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import Link from 'next/link'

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
      <CatSection/>
      <ProductsSection />
      {/*newsettler section */}
       <div className="container mx-auto px-8 py-16 bg-linear-to-b ">
      
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 p-8 lg:p-14 shadow-lg shadow-emerald-100 rounded-2xl bg-emerald-50 bg-linear-to-b from-white to-emerald-50">
      
          {/* left */}
      <div className="lg:col-span-3 bg-linear-to-br   rounded-3xl bg-linear-to-br from-emerald-50 via-white to-teal-50 rounded-[2.5rem] border border-emerald-100/50 shadow-2xl shadow-emerald-500/10 overflow-hidden p-8 lg:p-12 relative overflow-hidden border  space-y-8">
            <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2"></div>
      
            <div className="absolute bottom-0 left-0 w-32 h-32 bg-white/10 rounded-full translate-y-1/2 -translate-x-1/2"></div>
      
            <div className="relative z-10">
            
      <div className="flex items-center gap-4 mb-6">
      
        <span className="w-12 h-12 bg-emerald-500 rounded-xl flex items-center justify-center shadow-lg shadow-emerald-200">
          <Mail className="w-6 h-6 text-white" />
        </span>
      
        <div>
          <p className="text-xs font-semibold text-emerald-600 uppercase ">
            Newsletter
          </p>
      
          <p className="text-gray-500 text-xs">
            50,000+ subscribers
          </p>
        </div>
      
      </div>
      
           <div>
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 ">Get the Freshest Updates
              <span className="text-emerald-600"> Delivered Free</span>
              </h2>
              <p className="text-gray-600 mt-1 text-lg mb-4 pt-2 ">Weekly recipes, seasonal offers & exclusive member perks.</p>
           </div>
      
           <div className="flex flex-wrap gap-3">
            <div className="flex items-center gap-2.5 bg-white/80  border border-emerald-100 px-4 py-2.5 rounded-full shadow-sm">
            <div className="w-7 h-8  bg-green-100 rounded-full flex items-center justify-center">
              <Leaf className='text-green-800 p-1'/>
                 </div>
               
                 <span className="text-xs font-medium text-gray-700">Fresh Picks Weekly</span>
                   
                 </div>
                 <div className="flex items-center gap-2 bg-white/80  border border-emerald-100 px-6  rounded-full shadow-sm">
                 <div className="w-7 h-7 bg-green-100 rounded-full flex items-center justify-center">
                        <Van className='text-green-800 p-1'/>
                  </div>
                  <span className="text-xs font-medium text-gray-700">Free Delivery Codes</span>
                  </div>
                  <div className="flex items-center gap-2.5 bg-white/80 backdrop-blur-sm border border-emerald-100 px-4 py-2.5 rounded-full shadow-sm">
                  <div className="w-7 h-7 bg-green-100 rounded-full flex items-center justify-center">
            <Tag className='text-green-800 p-1'/>
           </div>
           <span className="text-xs font-medium text-gray-700">Members-Only Deals</span>
           </div>
             <Field>
              <div className='flex gap-5'>
         <Input className='py-6 bg-white border-2 border-gray-300 px-8 pl-4 rounded-xl' 
              id="input-field-username"
              type="text"
              placeholder="you@example.com"
            />
            <button type="submit" 
            className="flex items-center  text-sm justify-center  px-5 py-4 rounded-2xl font-semibold transition-all duration-300 shadow-lg bg-linear-to-r from-emerald-600 to-emerald-500 hover:from-emerald-500 hover:to-teal-500 text-white shadow-emerald-500/30 hover:shadow-emerald-500/40 hover:scale-[1.02] cursor-pointer" >
              <span className='px-3'>
                Subscribe  
              </span>
             <ArrowRight className='mx-1 w-4'/>
            </button>
              </div>
         
            <FieldDescription className='flex gap-3'>
       <span className='pt-1 text-gray-500 text-xs'>✨ Unsubscribe anytime. No spam, ever.</span>
       
      </FieldDescription>
      
          </Field>
           </div>
      
            </div>
      
          </div>
      
          {/* RIGHT */}
          <div className="lg:col-span-2 bg-gray-900 rounded-3xl p-8 text-white relative overflow-hidden">
      
            <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/20 rounded-full blur-3xl"></div>
      
            <div className="relative space-y-6">
              <span className="bg-emerald-500/20 text-emerald-400 border-2 border-emerald-500/20 px-5 py-2 rounded-full text-xs font-semibold  mb-5">
                📱 MOBILE APP
              </span>
           
      
              <h3 className="text-2xl font-bold mb-4 pt-6">
                Shop Faster on Our App
              </h3>
      
              <p className="text-gray-400 text-sm mb-8">
                Get app-exclusive deals & 15% off your first order.
              </p>
      
              <div className="space-y-4 ">
      
                <Link
                  href="#"
                  className="flex items-center gap-4 bg-white/10 hover:bg-white/15 transition p-4 w-full rounded-2xl"
                >
                  <div className='flex gap-3'>
                           <div className='mt-2 '>
                      <Apple className="text-white fill-white w-5" />
                    </div>
                    <div className=''>
               
         <p className="text-[10px] text-gray-400 uppercase ">
                      Download on
                    </p>
      
                    <h4 className="text-sm font-semibold">
                      App Store
                    </h4>
                    </div>
                 
                  </div>
                </Link>
      
                <Link
                  href="#"
                  className="flex items-center gap-4 bg-white/10 hover:bg-white/15 transition p-4 rounded-2xl"
                >
                                       <div className='mt-2 '>
      
                  <Play />
                  </div>
                  <div>
      
                    <p className="text-xs text-gray-400">
                      Get it on
                    </p>
      
                    <h4 className="font-semibold">
                      Google Play
                    </h4>
                  </div>
                 
                </Link>
         
       <div className="flex items-center  pt-2 text-sm ">
                    <span className="text-yellow-400">
                      <Star className="text-yellow-500 fill-yellow-500 w-3" />
                      </span>
                       <span className="text-yellow-400">
                      <Star className="text-yellow-500 fill-yellow-500 w-3" />
                      </span>
                       <span className="text-yellow-400">
                      <Star className="text-yellow-500 fill-yellow-500 w-3" />
                      </span>
                       <span className="text-yellow-400">
                      <Star className="text-yellow-500 fill-yellow-500 w-3" />
                      </span>
                       <span >
                      <Star className="text-yellow-500 fill-yellow-500 w-3" />
                      </span>
                      
                  <span className="text-gray-400 px-2">4.9 • 100K+ downloads</span>
                  </div>
              </div>
              </div>
              </div>
      
            </div>
      
          </div>
        
      {/* cat section */}
          {/* last cards */}
      <div className='home-cards  py-8  bg-emerald-50'>
        <div className='container mx-auto px-8 '>
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 transition-transform duration-400">
          {/*col 1 */}
 <div >
<Card className="bg-emerald-50 p-4 rounded-xl shadow-sm hover:shadow-md transition">
        <CardHeader className='flex flex-col '>
        {/* <Van className="text-blue-600" /> */}
      <div className="flex flex-nowrap gap-3">
        <span className='bg-blue-50 rounded-full p-3'>
        <Image className='w-6' src={shippingicon}  alt="" />
        </span>
    <div className="flex flex-col gap-2 pt-2">

      <h3 className="text-sm  font-semibold leading-none">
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
  <Card className="p-4 rounded-xl shadow-sm hover:shadow-md transition ">
      <CardHeader className='flex flex-col  '>
        {/* <Van className="text-blue-600" /> */}
      <div className="flex flex-nowrap gap-3">
        <span className='bg-purple-50 rounded-full p-3'>
        <Image className='w-6' src={supportcard}  alt="" />
        </span>
    <div className="flex flex-col gap-1 pt-1 bg-primary-50">

      <h3 className="text-sm font-semibold leading-none text-gray-800">
        Free Shipping
      </h3>1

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
      {/* last cards */ }

    </>
  )
}
