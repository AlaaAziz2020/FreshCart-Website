"use client";

import axios from "axios";
import React, { useEffect, useState } from "react";

export default function Wishlist() {
  const [wishlist, setWishlist] = useState([]);

//   useEffect(() => {
//     const token = localStorage.getItem("token");

//     axios
//       .get(`${process.env.NEXT_PUBLIC_BASE_URL}/wishlist`, {
//         headers: { token },
//       })
//       .then((res) => {
//         setWishlist(res.data.data);
//       })
//       .catch((err) => console.log(err));
//   }, []);
useEffect(() => {
  const token = localStorage.getItem("token");

  axios
    .get(`${process.env.NEXT_PUBLIC_BASE_URL}/wishlist`, {
      headers: { token },
    })
    .then((res) => {
      console.log(res.data); 
      setWishlist(res.data.data);
    })
    .catch((err) => console.log(err));
}, []);
  return (
    <div className="p-10">
      <h2 className="text-2xl font-bold mb-5">My Wishlist</h2>

      {wishlist.length === 0 ? (
        <p>No items yet</p>
      ) : (
        wishlist.map((item) => (
          <div key={item._id} className="border p-4 mb-3">
            <p>{item.title}</p>
          </div>
        ))
      )}
    </div>
  );
}