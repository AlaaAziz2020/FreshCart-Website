import Link from 'next/link'
import React from 'react'
import { Avatar } from "@/components/ui/avatar";
import { Spinner } from "@/components/ui/spinner"
export default function Loading() {
  return (
    <div className='h-screen flex items-center justify-center'>
            <div className="container mx-auto flex justify-between items-center">

        {/* logo */}
        <div className="nav-logo">
          <Link
            href="/"
            className="text-3xl font-bold flex items-center gap-2"
          >
            <Avatar className="text-white rounded-lg bg-black flex items-center justify-center">
              S
            </Avatar>
            ShopMart
          </Link>
        </div>
    </div>
            <Spinner />

    </div>
  )
}
