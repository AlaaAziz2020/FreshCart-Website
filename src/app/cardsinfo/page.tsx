import React from 'react'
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
import Image from 'next/image'
import greenshipping from "@/components/ui/green-shipping.svg"
import greenreturn from "@/components/ui/green-return.svg"
import greensecure from "@/components/ui/green-secure.svg"
import greensupport from "@/components/ui/green-support.svg"

export default function CardsInfo() {
  return (
    <>
    
          {/* last cards */}
      <div className='home-cards  py-4  bg-emerald-50'>
        <div className='container mx-auto px-8 '>
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 transition-transform duration-400">
          {/*col 1 */}
 <div >
<Card className="bg-emerald-50 p-4 border-0   ring-0">
        <CardHeader className='flex flex-col '>
        {/* <Van className="text-blue-600" /> */}
      <div className="flex flex-nowrap gap-3">
        <span className='bg-emerald-100 rounded-xl p-3'>
        <Image className='w-6' src={greenshipping}  alt="" />
        </span>
    <div className="flex flex-col gap-2 pt-2">

      <h3 className="text-sm  font-semibold leading-none">
        Free Shipping
      </h3>
      <p className="text-gray-600 text-xs leading-none pt-1">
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
<Card className="bg-emerald-50 p-4 border-0   ring-0">
      <CardHeader className='flex flex-col  '>
        {/* <Van className="text-blue-600" /> */}
      <div className="flex flex-nowrap gap-3">
        <span className='bg-emerald-100 rounded-xl p-3'>
        <Image className='w-6' src={greenreturn}  alt="" />
        </span>

    <div className="flex flex-col gap-1 pt-1">

      <h3 className="text-sm text-gray-800 font-semibold leading-none">
       Easy Returns
      </h3>
      <p className="text-gray-600 text-xs leading-none pt-1">
        14-day return policy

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
                <div className="w-full border-0">
<Card className="bg-emerald-50 p-4 border-0   ring-0">
      <CardHeader className='flex flex-col  border-0'>
        {/* <Van className="text-blue-600" /> */}
      <div className="flex flex-nowrap gap-3 border-0">
        <span className='bg-emerald-100 rounded-xl p-3'>
        <Image className='w-4' src={greensecure}  alt="" />
        </span>
    <div className="flex flex-col gap-1 pt-1">

      <h3 className="text-sm text-gray-800 font-semibold leading-none">
        Secure Payment
      </h3>

      <p className="text-gray-600 text-xs leading-none pt-1">
        100% secure checkout

      </p>

    </div>
    </div>
      

        <CardDescription>
        </CardDescription>
      </CardHeader>

    </Card>
    </div>

            {/*col 3 */}
            {/*col 4 */}
<div className="w-full">
<Card className="bg-emerald-50 p-4 border-0   ring-0">
      <CardHeader className='flex flex-col  '>
        {/* <Van className="text-blue-600" /> */}
      <div className="flex flex-nowrap gap-3">
        <span className='bg-emerald-100 rounded-xl p-3'>
        <Image className='w-4' src={greensupport}  alt="" />
        </span>
    <div className="flex flex-col gap-1 pt-1">

      <h3 className="text-sm font-semibold leading-none text-gray-800">
       24/7 Support
      </h3>

      <p className="text-gray-600 text-xs leading-none pt-1">
Contact us anytime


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
