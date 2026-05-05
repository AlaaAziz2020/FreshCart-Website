"use server";

import { getUserToken } from "@/lib/authOptions";
import { ShippDataI } from "@/types/cart.type";

export async function addProductToWishlist(productId: string) {
const token = await getUserToken();
  if (!token) {
    throw new Error("You Are Not AUthorized To Do This Action");
  }
 
  const response = await fetch("https://ecommerce.routemisr.com/api/v1/wishlist", {
    method: "POST",
     body: JSON.stringify({ productId }),
    headers: {
      token: token,
      "Content-Type": "application/json",
    },
  });

  const data = await response.json();

  return data;
}
export async function getLoggedUserWishlist() {
const token = await getUserToken();
  if (!token) {
    throw new Error("Unauthenticated User");
  }

  const response = await fetch("https://ecommerce.routemisr.com/api/v1/wishlist", {
    method: "GET",
    headers: {
      token: token,
      "Content-Type": "application/json",
    },
  });

  const data = await response.json();

  return data;
}
export async function removeProductFromWishlist(productId: string) {
const token = await getUserToken();
  if (!token) {
    throw new Error("Unauthenticated User");
  }

  const response = await fetch(`https://ecommerce.routemisr.com/api/v1/wishlist/${productId}`, {
    method: "DELETE",
    headers: {
      token: token,
      "Content-Type": "application/json",
    },
  });

  const data = await response.json();

  return data;
}
export async function updateProductFromWishlist(productId: string , count : number) {
const token = await getUserToken();
  if (!token) {
    throw new Error("Unauthenticated User");
  }

  const response = await fetch(`https://ecommerce.routemisr.com/api/v1/wishlist/${productId}`, {
    method: "PUT",
    body: JSON.stringify({ count } ),
    headers: {
      token: token,
      "Content-Type": "application/json",
    },
  });

  const data = await response.json();

  return data;
}

export async function clearWishlist() {
const token = await getUserToken();
  if (!token) {
    throw new Error("Unauthenticated User");
  }

  const response = await fetch("https://ecommerce.routemisr.com/api/v1/wishlist", {
    method: "DELETE",
    headers: {
      token: token,
      "Content-Type": "application/json",
    },
  });

  const data = await response.json();

  return data;
}
