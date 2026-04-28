 "use client";

import { useEffect, useState } from "react";
import { Heart } from "lucide-react";

export default function WishlistButton({ id }) {
  const [isInWishlist, setIsInWishlist] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) return;

    fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/wishlist`, {
      headers: { token },
    })
      .then((res) => res.json())
      .then((data) => {
        const exists = data.data.some((item) => item._id === id);
        setIsInWishlist(exists);
      });
  }, [id]);

  async function toggleWishlist() {
    try {
      const token = localStorage.getItem("token");
      if (!token) return alert("Please login first");

     const res= await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/wishlist`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          token,
        },
        body: JSON.stringify({
          productId: id,
        }),
      });
      const data = await res.json();
console.log("ADD:", data);

      setIsInWishlist(!isInWishlist);
    } catch (err) {
      console.log(err);
    }
  }

  return (
    <div
      onClick={(e) => {
        e.preventDefault();
        toggleWishlist();
      }}
      className="bg-white rounded-full p-2 shadow cursor-pointer"
    >
      <Heart
        size={18}
        className={
          isInWishlist
            ? "text-red-500 fill-red-500"
            : "text-gray-600 hover:text-red-500"
        }
      />
    </div>
  );
}
