"use server";

import { getUserToken } from "@/lib/authOptions";

export async function getProductReviews(productId:string) {
//   const token = await getUserToken();
//   if (!token) throw new Error("Unauthenticated User");

  const response = await fetch(
    `${process.env.NEXT_PUBLIC_BASE_URL}/products/${productId}/reviews`,
    {
      headers: {
        "Content-Type": "application/json",
      },
    }
  );

  return response.json();
}
// export async function getReviewsDetails(productId: string) {
//   const token = await getUserToken();
//   if (!token) throw new Error("Unauthenticated User");

//   const response = await fetch(
//     `${process.env.NEXT_PUBLIC_BASE_URL}/reviews/${productId}`,
//     {
//       headers: {
//         token,
//         "Content-Type": "application/json",
//       },
//     }
//   );

//   return response.json();
// }

export async function getAllReviews() {
  const token = await getUserToken();

  const response = await fetch(
    `${process.env.NEXT_PUBLIC_BASE_URL}/reviews`,
    {
      headers: {
        token: token || "",
        "Content-Type": "application/json",
      },
    }
  );

  return response.json();
}

export async function getRemoveReviews(reviewId:string) {
  const token = await getUserToken();
  if (!token) throw new Error("Unauthenticated User");

  const response = await fetch(
    `${process.env.NEXT_PUBLIC_BASE_URL}/reviews/${reviewId}`,
    {
        method:"DELETE",
      headers: {
        token,
        "Content-Type": "application/json",
      },
    }
  );

  // return response.json();
   if (!response.ok) {
    throw new Error("Failed to delete review");
  }

  return { message: "success" };

}
export async function getUpdateReview(reviewId: string,
   reviewData: {  review: string , rating: number }) {
  const token = await getUserToken();
  if (!token) throw new Error("Unauthenticated User");

  const response = await fetch(
    `${process.env.NEXT_PUBLIC_BASE_URL}/reviews/${reviewId}`,
    {
      method: "PUT",
            body: JSON.stringify(reviewData),
      headers: {
        token,
        "Content-Type": "application/json",
      },
    }
  );

  console.log(response);

  const data = await response.json();

  console.log(data);

  return data;

  return response.json();
}




export async function getCreateReview( productId: string,reviewData: {review: string , rating: number }
) {
  const token = await getUserToken();
  if (!token) throw new Error("Unauthenticated User");

  const response = await fetch(
    `${process.env.NEXT_PUBLIC_BASE_URL}/products/${productId}/reviews`,
    {
      method: "POST",
        body: JSON.stringify(reviewData),
      headers: {
        token,
        "Content-Type": "application/json",
      },
    
    }
  );

  return response.json();
}

