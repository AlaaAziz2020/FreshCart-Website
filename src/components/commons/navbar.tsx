"use client";

import React, { useState,useEffect, useContext } from "react";
import Link from "next/link";
import Image from "next/image";
import freshcart from "@/components/ui/freshcart-logo.svg";
import { Input } from "@/components/ui/input";
import searchicon from "@/components/ui/Search-icon.svg";
// import logout from "@/components/ui/logout-icon.svg"
import supporticon from "@/components/ui/support-icon.svg"
import { ShoppingCart, UserRound, Menu, X, Heart,User, CircleUser, ArrowRight, SquareArrowRightExit, PackageOpen, User2, HeartIcon, Book, FileUser, Search } from "lucide-react";
 import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { signOut, useSession } from "next-auth/react";

import { CartContext } from "@/provider/cart.provider";
import { Spinner } from "../ui/spinner";
import { categoryI } from "@/types/category.type";
import { WishlistContext } from "@/provider/wishlist.provider";


export default  function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
const [categories, setCategories] = useState<categoryI[]>([]);
    const { noOfCartItems,isCartLoading} = useContext(CartContext);

const {noOfWishlistItems,isWishlistLoading} = useContext(WishlistContext);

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
function handleLogout() {
signOut({callbackUrl:"/signin"})
} 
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
    <Image className="w-5" src={supporticon} alt="" />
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
{/* <Link href="/wishlist">
  <Heart className="hidden md:block cursor-pointer w-6 text-gray-500" />

</Link> */}
<div className="relative">
               

  <Link href="/wishlist">
    <Heart className="hidden md:block cursor-pointer w-6 text-gray-500" />
  </Link>
 {session && ( <>
  <Badge className="absolute start-full bottom-full -translate-x-1/2 translate-y-1/2 text-white bg-red-500">
    {isWishlistLoading ? <Spinner /> : noOfWishlistItems}
  </Badge>

</>)}
</div>


           
          <Link href="/cart" className="cursor-pointer relative ">
  <ShoppingCart />
   {session && ( <>
  <Badge className="absolute start-full bottom-full -translate-x-1/2 translate-y-1/2 bg-green-700 text-white">
      { isCartLoading? <Spinner/> : noOfCartItems} 

  </Badge>

  </>)}
</Link>



  {/* Sign in */}
  { !session && (<>
  
  <button className="hidden md:flex justify-center gap-1  bg-green-600 text-white font-bold h-11 pt-2  pb-3  w-30  rounded-full cursor-pointer">
    <User className="w-4 pt-1" />
    
    <Link href="/signin">
   
    <span className="text-sm pt-1">Sign In</span>
     </Link>
  </button>
  </>)}
<DropdownMenu>
  <DropdownMenuTrigger>
    <CircleUser className="cursor-pointer w-7 h-10 text-gray-700 relative" />
  </DropdownMenuTrigger>

  {/* <DropdownMenuContent className="w-40 h-40 text-sm text-gray-600">

    <DropdownMenuGroup>

      <DropdownMenuLabel className="">
         <Link href="#"
          className="flex items-center gap-3  text-sm text-gray-400 hover:text-green-600 hover:bg-green-50 transition-colors" >
            <User2 className="w-4"/>
              My Profile
            </Link>
      </DropdownMenuLabel>

     {session ? (
        <>
          <DropdownMenuItem className="">
            <Link className=" flex items-center gap-3  hover:text-green-500  text-md text-gray-400 hover:bg-green-50" href="/orders">
            <PackageOpen/> 
              My Orders
            </Link>
          </DropdownMenuItem>
            <DropdownMenuItem >
            <Link className="flex items-center gap-3" href="/wishlist">
            <HeartIcon/>
              My Wishlist
            </Link>
          </DropdownMenuItem>
              <DropdownMenuItem >
            <Link className="flex items-center gap-3" href="/checkout">
            <FileUser />
              Addresses
            </Link>
          </DropdownMenuItem>
 <DropdownMenuSeparator></DropdownMenuSeparator>
          <DropdownMenuItem className="text-red-500">
          <SquareArrowRightExit />
            Signout
          </DropdownMenuItem>
        </>
      ) : (
        <>
          <Link href="/signin">
            <DropdownMenuItem>
              Login
            </DropdownMenuItem>
          </Link>

          <Link href="/signup">
            <DropdownMenuItem>
              Register
            </DropdownMenuItem>
          </Link>
        </>
      )}

    </DropdownMenuGroup>

  </DropdownMenuContent> */}
  <DropdownMenuContent
  className="w-80 rounded-3xl p-2 overflow-hidden space-y-1 max-h-full  border  shadow-2xl"
>
  <div className="flex items-center gap-3 p-5 border-b">
    <div className="w-12 h-12 rounded-full bg-green-50 flex items-center justify-center">
      <User className="w-6 h-6 text-green-600" />
    </div>

    <div>
      <h3 className="font-semibold text-gray-800">
        {session?.user?.name }
      </h3>

      <p className="text-sm text-gray-400">
        {session?.user?.email}
      </p>
    </div>
  </div>

  <div className="p-2">

    <DropdownMenuItem className="hover:bg-green-200">
      <Link
        href="#"
        className="flex items-center gap-3 rounded-xl px-3 py-3 cursor-pointer "
      >
        <User2 className="w-5 h-5 text-gray-500" />
        My Profile
      </Link>
    </DropdownMenuItem>

    <DropdownMenuItem className="hover:bg-green-200">
      <Link
        href="/orders"
        className="flex items-center gap-3 rounded-xl px-3 py-3 cursor-pointer"
      >
        <PackageOpen className="w-5 h-5 text-gray-500" />
        My Orders
      </Link>
    </DropdownMenuItem>

    <DropdownMenuItem className="hover:bg-green-200">
      <Link
        href="/wishlist"
        className="flex items-center gap-3 rounded-xl px-3 py-3 cursor-pointer"
      >
        <HeartIcon className="w-5 h-5 text-gray-500" />
        My Wishlist
      </Link>
    </DropdownMenuItem>

    <DropdownMenuItem className="hover:bg-green-200">
      <Link
        href="/checkout"
        className="flex items-center gap-3 rounded-xl px-3 py-3 cursor-pointer"
      >
        <FileUser className="w-5 h-5 text-gray-500" />
        Addresses
      </Link>
    </DropdownMenuItem>

    <DropdownMenuSeparator className="my-2" />

    <DropdownMenuItem onClick={()=>handleLogout()} className="text-red-500 hover:bg-red-50 rounded-xl px-3 py-3 cursor-pointer">
      <SquareArrowRightExit/>
      Sign Out
    </DropdownMenuItem>

  </div>
</DropdownMenuContent>
</DropdownMenu>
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
            <div className="relative ">
              <Input
                className="w-full h-10 rounded-lg pr-12"
                placeholder="Search products..."
              />
              {/* <Image
                src={searchicon}
                alt="search"
                className="absolute right-2 top-1/2 -translate-y-1/2 bg-green-600 p-1  rounded-full"
                width={20}
                height={18}
              /> */}
              <div className=" w-7 h-7 pt-1  absolute right-2 top-1/2 -translate-y-1/2 bg-green-600  rounded-sm">
 <Search size={18}
  className="text-white m-auto "/>
              </div>
             
            </div>

            {/* Links */}
            <div className="flex flex-col gap-5 text-lg">
              <Link href="/home" onClick={() => setIsOpen(false)}>Home</Link>
              <Link href="/products" onClick={() => setIsOpen(false)}>Shop</Link>
              <Link href="/categories" onClick={() => setIsOpen(false)}>Categories</Link>
              <Link href="/brands" onClick={() => setIsOpen(false)}>Brands</Link>
            </div>

            <hr />

            {/* wishlist and cart*/}
         <div className="flex flex-col gap-6 ">
  <Link
  href="/wishlist"
  className="flex items-center gap-4 relative"
  onClick={() => setIsOpen(false)}
>
    {/* <Heart className="w-6 h-10 text-red-400 bg-red-100 " /> */}
<div className="w-12 h-12 rounded-full bg-red-100 flex items-center justify-center">
  <Heart className="w-5 h-5 text-red-500" />
</div>

<span className="text-lg font-medium text-gray-600">
  Wishlist
</span>
    {session && (
      <Badge className="absolute start-full left-9 bottom-full -translate-x-1/2 translate-y-1/2 text-white bg-red-400">
        {isWishlistLoading ? <Spinner /> : noOfWishlistItems}
      </Badge>
    )}
  </Link> 
  <Link href="/cart" className="flex items-center gap-4 relative" 
  onClick={() => setIsOpen(false)}>
<div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center">
    <ShoppingCart className="w-10 h-6  text-green-600 bg-green-100" />
</div>
<span className="text-lg font-medium text-gray-600">
 Cart
</span>
    {session && (
      <Badge className="absolute  start-full left-9 bottom-full -translate-x-1/2 translate-y-1/2 bg-green-700 text-white">
        {isCartLoading ? <Spinner /> : noOfCartItems}
      </Badge>
    )}
  </Link>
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
       <div className="space-y-1">
              <div className="grid grid-cols-2 gap-3 pt-1">
              <Link className="flex items-center justify-center gap-2 px-4 py-3 
              rounded-xl bg-green-600 text-white font-semibold hover:bg-green-700 
              transition-all" 
              href="/signin" onClick={() => setIsOpen(false)}>Sign In
              </Link>
              <Link className="flex items-center justify-center gap-2 px-4 py-3 rounded-xl border-2 
              border-primary-600 text-green-600 font-semibold hover:bg-green-50 
              transition-all" 
              href="/signup" onClick={() => setIsOpen(false)}>Sign Up</Link>
            </div>
            </div>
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