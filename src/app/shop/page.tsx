"use client";
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import React, { useEffect } from 'react'


export default function Shop() {
    const { data: session, status } = useSession();
    const router = useRouter();
 
       useEffect(() => {
      if (status === "loading") return;
  
      if (!session) {
        router.push("/signin");
      }
    }, [session, status]);
  
    if (status === "loading") return <p>Loading...</p>;
  
    if (!session) return null;
  return (
    <div>Shop</div>
  )
}
