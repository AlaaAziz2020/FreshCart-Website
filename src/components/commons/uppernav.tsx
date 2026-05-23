"use client"
import React from "react";
import { Phone, Mail, User,UserPlus, SquareArrowRightExit, User2 } from "lucide-react";
import uppercar from "@/components/ui/upper-car.svg"
import Image from "next/image";
import arrivalicon from "@/components/ui/arrivals-icon.svg"
import  phoneicon  from "@/components/ui/phone-icon.svg";
import emailicon from "@/components/ui/email-icon.svg"
import signinicon from "@/components/ui/signin-icon.svg"
import signupicon from "@/components/ui/signup-icon.svg"
import Link from "next/link";
import { useSession } from "next-auth/react";


export default function Uppernav() {
  const { data: session } = useSession();
  return (
    // <div className="  pb-3 pt-4  px-5">
    //   <div className="container flex justify-between items-center">

    //     {/* LEFT SIDE */}
    //     <div className="flex items-center gap-6 ">

    //       <div className="flex items-center gap-2">
           
    //         <Image className="w-3" src={uppercar} alt=""  />
    //         <span className="text-[13px] fw-bold text-gray-600">Free Shipping on Orders 500 EGP</span>
    //       </div>

    //       <div className="flex items-center gap-2">
    //         {/* <Gift className="text-green-600" size={16} /> */}
    //         <Image src={arrivalicon} alt=" " />
    //         <span className="text-[13px] fw-bold text-gray-600">New Arrivals Daily</span>
    //       </div>

    //     </div>

    //     {/* Right Side */}
    //     <div className="flex items-center gap-6  hover:text-green-500 cursor-pointer">

    //       <div className="flex items-center gap-2 hover:text-green-500">
            
    //            <Image  src={phoneicon} alt=" " />
    //         <span className="text-[13px] fw-bold text-gray-600">+1 (800) 123-4567</span>
    //       </div>

    //       <div className="flex items-center gap-2">
    //            <Image src={emailicon} alt=" " />
           
    //         <span className="text-[13px] fw-bold text-gray-600">support@freshcart.com</span>
    //       </div>

    //       <div className="flex items-center gap-2 cursor-pointer ">
    //         {/* <User size={16} /> */}
    //         <Image src={signinicon} alt=" " />
    //         <span className="text-[13px] fw-bold text-gray-600">Sign In</span>
    //       </div>

    //       <div className="flex items-center gap-2 cursor-pointer">
    //         <Image src={signupicon} alt=" " />
    //        <span className="text-[13px] fw-bold text-gray-600"> Sign Up </span>
    //       </div>

    //     </div>

    //   </div>
    // </div>
    <div className="pb-3 pt-4 px-5 border-b">
  <div className="container mx-auto flex justify-between items-center flex-wrap gap-4">

    {/* LEFT SIDE */}
    <div className="flex items-center gap-4 flex-wrap">

      <div className="flex items-center gap-2">
        <Image className="w-3" src={uppercar} alt="" />
        <span className="text-[13px] font-semibold text-gray-600 whitespace-nowrap">
          Free Shipping on Orders 500 EGP
        </span>
      </div>

      <div className="flex items-center gap-2">
        <Image src={arrivalicon} alt="" />
        <span className="text-[13px] font-semibold text-gray-600 whitespace-nowrap">
          New Arrivals Daily
        </span>
      </div>

    </div>

    {/* RIGHT SIDE */}
    <div className="flex items-center gap-4 flex-wrap">

  <div className="flex items-center gap-2 cursor-pointer group">
  {/* <Image
    className="transition duration-300 group-hover:opacity-70"
    src={phoneicon}
    alt=""
  /> */}
  <Phone className="w-3 text-gray-600 transition group-hover:text-green-600" />

<span
 className="text-[13px] font-semibold text-gray-600 whitespace-nowrap transition group-hover:text-green-500">
  +1 (800) 123-4567
</span>
</div>

      <div className="flex items-center gap-2 cursor-pointer group border-r px-4">
        {/* <Image src={emailicon} alt="" /> */}
        <Mail className="w-4 text-gray-600 transition group-hover:text-green-600" />
        {/* <span className="text-[13px] font-semibold text-gray-600 whitespace-nowrap">
          support@freshcart.com
        </span> */}
        <span
 className="text-[13px] font-semibold text-gray-600 whitespace-nowrap transition group-hover:text-green-500  ">
  support@freshcart.com
</span>
        
      </div>

      <div className="flex items-center gap-2 cursor-pointer group ">
        {/* <Image src={signinicon} alt="" /> */}
          {!session && <>
      <Link  href="/signin" className="flex ">
          <User className="w-4 text-gray-600 transition group-hover:text-green-600"  />
        <span 
        className="text-[13px] font-semibold transition group-hover:text-green-500 p-1">
          Sign In
        </span>
      </Link>
    </>}
      </div>
      

      <div className="flex items-center gap-2 cursor-pointer group">
        {session && <>
        <p className="text-sm hover:text-green-600 flex">
           <User2 className="px-1"/> {`welcome ${session.user?.name}`}</p>
        </>}
        </div>
              <div className="flex items-center gap-2 cursor-pointer group">

        {/* <Image src={signupicon} alt="" /> */}
         {!session && <>
              <Link href="/signup" className="flex items-center gap-1">

        <UserPlus className=" text-[13px] font-semibold transition group-hover:text-green-500 w-4" />
                

        <span className="text-[13px] font-semibold text-gray-600 whitespace-nowrap group-hover:text-green-500">
          Sign Up
        </span>
        </Link>
        </>}
                 { session && <>

                 <Link href="/signup" className="flex items-center gap-1">

       <SquareArrowRightExit className=" text-[13px] font-semibold transition group-hover:text-green-500 w-4" />
  

        <span className="text-[13px] font-semibold text-gray-600 whitespace-nowrap group-hover:text-green-500">
          Sign out
        </span>
        </Link>
        </>}
      </div>

    </div>

  </div>
</div>
  );
}