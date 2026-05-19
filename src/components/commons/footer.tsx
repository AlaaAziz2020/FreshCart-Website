import Image from 'next/image'
import Link from 'next/link'
import React from 'react'
import footerlogo from "@/components/ui/footer-logo.png"
import facebook from "@/components/ui/facebook.svg"
import twitter from "@/components/ui/twitter.svg"
import instagram from "@/components/ui/instagram.svg"
import youtube from "@/components/ui/youtube.svg"
import { CreditCard, Mail, MapPin, Phone} from "lucide-react";

export default function Footer() {
  return (
    <>
      {/* footer */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-12 gap-4 footer bg-gray-900 text-white   ">
    <div className="lg:col-span-4 px-6 pt-12">
      <Link className="inline-block mb-6" href="/">
    <div className="bg-white rounded-md px-4 py-2 ">
      <Image alt="" src={footerlogo} />
        </div>
        </Link>
      <p className="text-gray-400 mb-6 text-sm leading-relaxed">
        FreshCart is your one-stop destination for quality products. From fashion to electronics, we bring you the best 
        brands at competitive prices with a seamless shopping experience.
        </p>
   <div className="space-y-3 mb-6">
    <Link href="tel:+18001234567" className="flex items-center gap-3 text-gray-400 
    hover:text-green-400
     transition-colors text-sm">
       <Phone className=" text-green-500  w-4"/>
   <span className='hover:text-green-400'>

   +1 (800) 123-4567
   </span>
   </Link>
     <Link href="tel:+18001234567" className="flex items-center gap-3 text-gray-400 
    hover:text-green-400
     transition-colors text-sm">
       <Mail className="text-green-500  w-4"/>
   <span className='hover:text-green-400'>
       support@freshcart.com

   </span>
   </Link>
     <Link href="tel:+18001234567" className="flex items-center gap-3 text-gray-400 
    hover:text-green-400
     transition-colors text-sm">
       <MapPin className="text-green-500   w-4"/>
   <span className='hover:text-green-400 '>
       123 Commerce Street, New York, NY 10001

   </span>
   </Link>
   </div>
        {/* social links */}
        <div className="flex items-center gap-3 pb-15">
          <Link href="#" className="w-12 h-10 rounded-full bg-gray-800 flex items-center justify-center
           text-gray-400 hover:bg-green-400 hover:text-white transition-all">
             <Image alt="" src={facebook} />
              </Link>
              <Link href="#" className="w-12 h-10 rounded-full bg-gray-800 flex items-center 
              justify-center text-gray-400 hover:bg-green-600 transition-all  ">
                       <Image  alt="" src={twitter} />
                 </Link>
                 <Link href="#" className="w-12 h-10 rounded-full bg-gray-800 flex items-center
                  justify-center text-gray-400 hover:bg-green-600 hover:text-white
                   transition-all">
                                               <Image alt="" src={instagram} />

                     </Link>
                     <Link href="#" className="w-12 h-10 rounded-full bg-gray-800 flex items-center
                      justify-center text-gray-400 hover:bg-green-600 hover:text-white 
                      transition-all">
                                  <Image alt="" src={youtube} />

        </Link>
        </div>
   </div>

   {/* col 2*/} 
<div className="lg:col-span-2 pt-14 ">
  <h3 className="font-semibold text-lg mb-5">
    Shop
    </h3>
    <ul className="space-y-3 ">
      <li>
        <Link className="text-gray-400 hover:text-green-400 transition-colors text-sm" 
        href="/products">All Products
        </Link>
        </li>
        <li>
          <Link className="text-gray-400 hover:text-green-400 transition-colors text-sm" 
          href="/categories">Categories</Link>
          </li>
          <li>
            <Link className="text-gray-400 hover:text-green-400 transition-colors text-sm" 
            href="/brands">Brands</Link>
            </li>
            <li>
              <Link className="text-gray-400 hover:text-green-400 transition-colors text-sm" 
            href="">Electronics
            </Link>
            </li>
            <li>
              <Link className="text-gray-400 hover:text-green-400 transition-colors text-sm" 
              href="">Men's Fashion
              </Link>
              </li>
              <li>
                <Link className="text-gray-400 hover:text-green-400 transition-colors text-sm" 
                href="">Women's Fashion
</Link>
</li>
</ul>
</div>
   {/* col 2*/} 

{/* col3 */}
 <div className="lg:col-span-2 pt-14">
  <h3 className="font-semibold text-lg mb-5">Account</h3>
  <ul className="space-y-3">
    <li>
    <Link className="text-gray-400 hover:text-green-400 transition-colors text-sm" href="/profile">
    My Account
    </Link>
    </li>
    <li>
      <Link className="text-gray-400 hover:text-green-400 transition-colors text-sm" 
      href="/profile/orders">Order History
      </Link>
      </li>
      <li>
        <Link className="text-gray-400 hover:text-green-400 transition-colors text-sm"
         href="/wishlist">Wishlist
         </Link>
         </li>
         <li>
          <Link className="text-gray-400 hover:text-green-400 transition-colors text-sm"
           href="/cart">Shopping Cart</Link>
           </li>
           <li>
            <Link className="text-gray-400 hover:text-green-400 transition-colors text-sm"
             href="/login">Sign In
             </Link>
             </li>
             <li>
              <Link className="text-gray-400 hover:text-green-400 transition-colors text-sm"
               href="/register">
                Create Account
                </Link>
                </li>
                </ul>
        </div>
            {/* col 3 */}

    {/* col 4 */}

     <div className="lg:col-span-2 pt-14">
        <h3 className="font-semibold text-lg mb-5">Support</h3>
        <ul className="space-y-3">
          <li>
            <Link className="text-gray-400 hover:text-green-400 transition-colors text-sm" 
            href="/contact">Contact Us
            </Link>
            </li>
            <li>
              <Link className="text-gray-400 hover:text-green-400 transition-colors text-sm"
               href="/help">Help Center
               </Link></li>
               <li>
                <Link className="text-gray-400 hover:text-green-400 transition-colors text-sm" 
                href="/shipping">Shipping Info</Link></li>
                <li>
                <Link className="text-gray-400 hover:text-green-400 transition-colors text-sm"
                 href="/returns">Returns &amp; Refunds</Link></li>
                 <li>
                  <Link className="text-gray-400 hover:text-green-400 transition-colors text-sm"
                   href="/track-order">
                    Track Order</Link></li>
                    </ul>
                    </div>
        {/* col 4 */}

        {/* col 5 */}
        <div className="lg:col-span-2 pt-14" >
          <h3 className="font-semibold text-lg mb-5">Legal</h3>
          <ul className="space-y-3">
            <li>
              <Link className="text-gray-400 hover:text-green-400 transition-colors text-sm"
               href="#">Privacy Policy
               </Link></li>
               <li>
                <Link className="text-gray-400 hover:text-green-400 transition-colors text-sm" 
                href="#">Terms of Service</Link>
                </li>
                <li>
                  <Link className="text-gray-400 hover:text-green-400 transition-colors text-sm" 
                  href="#">Cookie Policy
                  </Link>
        </li>
        </ul>
        </div>
        {/* col 5 */}

   
</div>
<div className="border-t border-gray-800 bg-gray-900">
  <div className="container mx-auto px-4 py-6">
  <div className="flex flex-col md:flex-row justify-between items-center gap-4">
    <p className="text-gray-500 text-sm text-center md:text-left">© 2026FreshCart. All rights reserved.
      </p><div className="flex items-center gap-4">
        <div className="flex items-center gap-2 text-gray-500 text-sm">
       <CreditCard className='w-5' />
          <span>Visa</span>
          </div>
          <div className="flex items-center gap-2 text-gray-500 text-sm">
 <CreditCard className='w-5' />
              <span>Mastercard</span>
              </div>
              <div className="flex items-center gap-2 text-gray-500 text-sm">
          <CreditCard className='w-5' />
                 <span>PayPal</span>
                 </div>
                 </div>
                 </div>
                 </div>
</div>
      {/* footer */}
      </>
  )
}
