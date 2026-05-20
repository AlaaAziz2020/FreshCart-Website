"use client";

import React, { useState,useEffect, useContext } from "react";
import Link from "next/link";
import Image from "next/image";
import freshcart from "@/components/ui/freshcart-logo.svg";
import { Input } from "@/components/ui/input";
import searchicon from "@/components/ui/Search-icon.svg";
// import logout from "@/components/ui/logout-icon.svg"
import supporticon from "@/components/ui/support-icon.svg"
import { ShoppingCart, UserRound, Menu, X, Heart,User } from "lucide-react";
 import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { useSession } from "next-auth/react";

import { CartContext } from "@/provider/cart.provider";
import { Spinner } from "../ui/spinner";
import { categoryI } from "@/types/category.type";


export default  function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
const [categories, setCategories] = useState<categoryI[]>([]);
  const {noOfCartItems , isLoading} = useContext(CartContext)
 const [showFixedNav, setShowFixedNav] = useState(false);
const [lastScrollY, setLastScrollY] = useState(0);

  useEffect(() => {
  fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/categories`)
    .then(res => res.json())
    .then(data => setCategories(data.data));
}, []);
const {data : session , status} =useSession();
// console.log(session , status , "session and status") ;
useEffect(() => {
  const handleScroll = () => {
    if (window.scrollY > 80) {
      setShowFixedNav(true);
    } else {
      setShowFixedNav(false);
    }

    setLastScrollY(window.scrollY);
  };

  window.addEventListener("scroll", handleScroll);

  return () => window.removeEventListener("scroll", handleScroll);
}, []);  
  return (
    <>
    {/*navbar*/}
<div className=" w-full z-50 bg-white">

   
{/* <nav className="bg-white border-t px-5 sticky top-0  w-full z-50 shadow-sm">   */}
  <nav
  className={`bg-white border-t px-5 w-full z-50 shadow-sm transition-all duration-300 ${
    showFixedNav
      ? "fixed top-0 left-0"
      : "relative"
  }`}
>
     <div className="container flex items-center gap-6 justify-between p-5 border-b-amber-50 ">

          {/* logo */}
          <Link href="/" className="flex items-center gap-5 pl-5">
            <Image className="w-35"  src={freshcart} alt="logo"/>
          </Link>

          {/* search input */}
          <div className="hidden md:flex relative w-150 mt-3 " >
            <Input
              className="w-full h-13 rounded-full  "
              placeholder="Search for products, brands and more...."
            />
            <Image
              src={searchicon}
              alt="search"
              className="absolute right-2 top-1/2 -translate-y-1/2 bg-green-600  rounded-full mx-2   w-10 pt-3  pb-3 h-10"
         
              
            />
          </div>
          <div className="hidden md:flex items-center gap-4 pt-2 text-gray-700 font-medium">

  <Link href="/" className="hover:text-green-600">Home</Link>

  <Link href="/products" className="hover:text-green-600">Shop</Link>

  {/* <Link href="/categories" className="flex items-center gap-1 cursor-pointer hover:text-green-600">
    Categories
  </Link> */}
   {/* {session && <>
  <p>{`Welcome ${session.user?.name}`}</p>
  </>}
  */}
  <DropdownMenu>
  <DropdownMenuTrigger 
    className="hover:text-green-600 cursor-pointer">
      Categories
  </DropdownMenuTrigger>
  <DropdownMenuContent>
    <DropdownMenuGroup>
<DropdownMenuLabel  className="text-gray-500 text-sm">
 <Link href="/categories"> All Categories</Link>
</DropdownMenuLabel>

    {/* <DropdownMenuItem className="hover:bg-green-50 rounded-md cursor-pointer">
       <Link href="/categories">

  Electronics
  </Link>
</DropdownMenuItem> */}


{/* <DropdownMenuItem className="hover:bg-green-50 rounded-md cursor-pointer w-64">
         <Link href="/categories">

  Women's Fashion
  </Link>
</DropdownMenuItem>

<DropdownMenuItem className="hover:bg-green-50 rounded-md cursor-pointer">
         <Link href="/categories">

  Men's Fashion
  </Link>
</DropdownMenuItem>


<DropdownMenuItem className="hover:bg-green-50 rounded-md cursor-pointer">
         <Link href="/categories">

  Beauty & Health
  </Link>
</DropdownMenuItem> */}
{categories.map((cat) => (
  <DropdownMenuItem
    key={cat._id}
    className="hover:bg-green-50 rounded-md cursor-pointer"
  >
    <Link href={`/products?category=${cat._id}`} className="w-full">
      {cat.name}
    </Link>
  </DropdownMenuItem>
))}
    </DropdownMenuGroup>
  </DropdownMenuContent>
</DropdownMenu>

  <Link href="/brands" className="hover:text-green-600">Brands</Link>

</div>

{/* SUPPORT */}
<div className="hidden md:flex items-center gap-2">
  <div className="pt-3 pb-3 px-3 bg-green-50  rounded-full cursor-pointer">
    <Image className="w-4" src={supporticon} alt="" />
  </div>
  <div className="border-r border-gray-200 px-3 cursor-pointer flex flex-col">
    <p className=" text-[12px] text-gray-400 ">Support</p>
    <div className="flex flex-row">
          <p className="text-xs  pt-1 font-semibold text-gray-700">
      24/7</p>
      <p className="text-xs  pt-1 font-semibold text-gray-700"> Help</p>
    </div>
  
  </div>
</div>

      {/* icons */}
<div className="flex justify-between items-center gap-7 cursor-pointer">
<Link href="/wishlist">
  <Heart className="hidden md:block cursor-pointer w-6 text-gray-500" />

</Link>

              {session && ( <>
                            <Link href="/cart" className="cursor-pointer relative ">
  <ShoppingCart />

  <Badge className="absolute start-full bottom-full -translate-x-1/2 translate-y-1/2">
      { isLoading? <Spinner/> : noOfCartItems} 

   
  </Badge>
  
</Link>
</>)}

  {/* Sign in */}
  <button className="hidden md:flex justify-center gap-1  bg-green-600 text-white font-bold h-11 pt-2  pb-3  w-30  rounded-full cursor-pointer">
    <User className="w-4 pt-1" />
    <Link href="/signin">
   
    <span className="text-sm pt-1">Sign In</span>
     </Link>
  </button>

  {/* MENU BUTTON */}
  <button
    className="md:hidden bg-green-600 text-white p-2 rounded-full"
    onClick={() => setIsOpen(true)}
  >
    <Menu />
  </button>

</div>
        </div>
      </nav>
          {/*Navbar*/}


      {/* SIDEBAR */}
      {isOpen && (
        <div className="fixed inset-0 z-50">

          {/* OVERLAY */}
          <div
            className="absolute inset-0 bg-black/40"
            onClick={() => setIsOpen(false)}
          ></div>

          {/* MENU */}
          {/* <div className="absolute left-0 top-0 h-full w-[320px] bg-black p-4 flex flex-col gap-6"> */}
<div className="absolute right-0 top-0 h-full w-[320px] bg-white p-4 flex flex-col gap-6 overflow-y-auto">
              <div className="flex justify-between items-center ">
              <Image src={freshcart} alt="logo" width={120} />
              <button onClick={() => setIsOpen(false)}>
                <X />
              </button>
            </div>

            {/* SEARCH */}
            <div className="relative">
              <Input
                className="w-full h-10 rounded-full pr-12"
                placeholder="Search products..."
              />
              <Image
                src={searchicon}
                alt="search"
                className="absolute right-2 top-1/2 -translate-y-1/2 bg-green-600 p-2 rounded-full"
                width={18}
                height={18}
              />
            </div>

            {/* Links */}
            <div className="flex flex-col gap-5 text-lg">
              <Link href="/home">Home</Link>
              <Link href="/products">Shop</Link>
              <Link href="/categories">Categories</Link>
              <Link href="/brands">Brands</Link>
            </div>

            <hr />

            {/* wishlist and cart*/}
            <div className="flex flex-col  gap-6">
              <Link href="/wishlist" className="flex items-center  gap-5 ">
                <Heart /> Wishlist
              </Link>

              {/* <Link href="/cart" className="flex items-center gap-2">
                <ShoppingCart /> Cart
              </Link> */}
              {session && ( <>
                            <Link href="/cart" className="cursor-pointer relative ">
  <ShoppingCart />

  <Badge className="absolute start-full bottom-full -translate-x-1/2 translate-y-1/2">
      { isLoading? <Spinner/> : noOfCartItems} 

   
  </Badge>
  
</Link>

</>)}
              

            </div>

            <hr />

            {/* BUTTONS */}
            {/* <div className="flex gap-3">
              <button className=" w-4 bg-green-600 text-white px-4 py-2 rounded-lg w-full">
                Sign In
              </button>

              <button className="border border-green-600 text-green-600 px-4 py-2 rounded-lg w-full">
                Sign Up
              </button>
            </div> */}

            {/* Support */}
            <div className="bg-gray-100 p-4 rounded-lg">
              <p className="text-sm">Need Help?</p>
              <p className="text-green-600 text-sm">Contact Support</p>
            </div>

          </div>
        </div>
        
      )}
       </div>
    </>
  );
}