"use client";
import { getProductReviews, getCreateReview, getUpdateReview, getRemoveReviews } from "@/actions/review.action";
import React, { useEffect, useRef, useState } from "react";
import axios from "axios";
import { Pen, PenIcon, Star, Trash } from "lucide-react";
import { reviewI } from "@/types/review.type";
import { useSession } from "next-auth/react";

export default function Reviews({ productId }: { productId: string }) {
  const [reviews, setReviews] = useState<reviewI[]>([]);
  const [editReview, setEditReview] = useState<string | null>(null);
  const [comment, setComment] = useState("");
  const [rating, setRating] = useState(0);
const { data: session } = useSession();
const formRef = useRef<HTMLDivElement>(null);
  // display reviews
 async function displayReviews() {
  const data = await getProductReviews(productId);
 
setReviews(data?.data || []);}

  useEffect(() => {
    displayReviews();
  }, []);

//


  // handleSubmit
async function handleSubmit() {
  try {
    const response = await getCreateReview(productId, {
      review: comment,
      rating: rating,
    });

    console.log(response);

    setComment("");
    setRating(0);
    displayReviews();
  } catch (err) {
    console.log(err);
  }
}

// updatehandle
async function handleUpdate() {
  if (!editReview) return;

  try {
    await getUpdateReview(editReview, {
      review: comment,
      rating,
    });

    setEditReview(null);
    setComment("");
    setRating(0);
    displayReviews();
  } catch (err) {
    console.log(err);
  }
}

  // average
  const avgRating =
    reviews.length > 0
      ? reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length
      : 0;
console.log(session);
  //  distribution
  const distribution = [5, 4, 3, 2, 1].map((star) => {
    
    const count = reviews.filter((r) => r.rating === star).length;
    return {
      star,
      percent: reviews.length ? (count / reviews.length) * 100 : 0,
    };
  });

  return (
    <div className="mt-12 border rounded-xl p-6 bg-white mb-12">
      <h2 className="text-2xl font-semibold mb-4">Reviews</h2>

      {/* Summary */}
      <div className="flex items-center gap-6">
        <div className="text-5xl font-bold">{avgRating.toFixed(1)}</div>

        <div>
          <div className="flex text-yellow-500 text-xl">
            {Array.from({ length: 5 }).map((_, i) => (
              <span key={i}>{i < Math.round(avgRating) ? "★" : "☆"}</span>
            ))}
          </div>
          <p className="text-gray-500 text-sm">
            Based on {reviews.length} reviews
          </p>
        </div>
      </div>

      {/* Distribution */}
      <div className="mt-6 space-y-2">
        {distribution.map((item) => (
          <div key={item.star} className="flex items-center gap-3">
            <span className="w-10 text-sm">{item.star} star</span>

            <div className="flex-1 bg-gray-200 h-2 rounded-full">
         <div
  className="bg-yellow-400 h-2 rounded-full"
  style={{
    width: `${item.percent}%`,
    minWidth: item.percent > 0 ? "5px" : "0px",
  }}
/>
            </div>

            <span className="text-sm">{item.percent.toFixed(0)}%</span>
          </div>
        ))}
      </div>

      {/* Reviews List */}
      <div className="mt-8 space-y-6">
  {reviews.map((rev) => {
    console.log("SESSION ID:", session?.user?.id);
    console.log("REVIEW USER ID:", rev.user?._id);
//           <div key={rev._id} className="border-b pb-4">
//             <div className="flex items-center justify-between">
//               <h4 className="font-semibold">{rev.user?.name}</h4>
//               <span className="text-gray-400 text-sm">
//                 {new Date(rev.createdAt).toLocaleDateString()}
//               </span>
//             </div>

//             <div className="text-yellow-500">
//               {Array.from({ length: 5 }).map((_, i) => (
//                 <span key={i}>{i < rev.rating ? "★" : "☆"}</span>
//               ))}
//             </div>

//             <p className="text-gray-700 mt-2">{rev.review}</p>
//             <button
//   onClick={() => {
//     setComment(rev.review);
//     setRating(rev.rating);
//     setEditReview(rev._id);
//   }}
//   className="bg-blue-500 text-white px-3 py-1 rounded mt-2"
// >
//   Edit
// </button>
//           </div>
return(
<div key={rev._id} className="border-b pb-4">
  
  <div className="flex items-center justify-between">
    <h4 className="font-semibold">{rev.user?.name}</h4>
    <span className="text-gray-400 text-sm">
      {new Date(rev.createdAt).toLocaleDateString()}
    </span>
  </div>

  <div className="text-yellow-500">
    {Array.from({ length: 5 }).map((_, i) => (
      <span key={i}>{i < rev.rating ? "★" : "☆"}</span>
    ))}
  </div>

  <p className="text-gray-700 mt-2">{rev.review}</p>
{session?.user?.id === rev.user?._id && (
<div className="flex gap-2 mt-2 ">    
    {/*  Edit */}
    
<button
onClick={() => {
  console.log("EDIT REVIEW ID:", rev._id);

  setComment(rev.review);
  setRating(rev.rating);
  setEditReview(rev._id);

  formRef.current?.scrollIntoView({
    behavior: "smooth",
  });
}}
 
  className="flex items-center justify-center bg-green-600 text-black  w-25 rounded 
   cursor-pointer"
>

  <PenIcon className="pt-1  text-white w-4 mx-1" />
        <span className="text-white text-md p-1">
   Edit
   </span>
</button>


    <button
onClick={async () => {
  try {
    const response = await getRemoveReviews(rev._id);

    console.log(response);

    if (response.message === "success") {
      await displayReviews();
    }
  } catch (error) {
    console.log(error);
  }
}}
      
      className="bg-red-600  px-3 py-1 rounded flex cursor-pointer"
    >
      <Trash className="pt-1 text-white w-4 mx-2" />

      <span className="text-white text-md p-1">
        Delete
        </span>
    </button>

  </div>
)}
</div>

);
})}
</div>

      {/* Write Review */}
<div ref={formRef} className="mt-10 space-y-4">
          <h3 className="text-lg font-semibold">Write a Review</h3>

        {/* Rating */}
        <div className="flex gap-2">
          {[1, 2, 3, 4, 5].map((num) => (
            <span
              key={num}
              onClick={() => setRating(num)}
              className={`cursor-pointer text-2xl ${
                num <= rating ? "text-yellow-500" : "text-gray-300"
              }`}
            >
              <Star />
            </span>
          ))}
        </div>

        {/* Comment */}
        <textarea
          className="w-full border p-3 rounded-lg"
          placeholder="Write your review..."
          value={comment}
          onChange={(e) => setComment(e.target.value)}
        />

        {/* Button */}
        {/* <button
          onClick={handleSubmit}
          className="bg-green-600 text-white px-4 py-2 rounded-lg cursor-pointer"
        >
          Submit Review
        </button> */}
        {editReview ? (
          
  <button
    onClick={handleUpdate}
    className="bg-green-700 text-white px-4 py-2 rounded-lg "
  >
    Save Changes
  </button>
) : (
  <button
    onClick={handleSubmit}
    className="bg-green-600 text-white px-4 py-2 rounded-lg cursor-pointer"
  >
    Submit Review
  </button>
)}

        
      
      </div>
    </div>
  );
}
