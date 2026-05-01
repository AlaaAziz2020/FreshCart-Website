"use server";

import { getUserToken } from "@/lib/authOptions";

export async function addProductToCart(productId: string) {
const token = await getUserToken();
  if (!token) {
    throw new Error("Unauthenticated User");
  }
 
  const response = await fetch("https://ecommerce.routemisr.com/api/v1/cart", {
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
export async function getCart() {
const token = await getUserToken();
  if (!token) {
    throw new Error("Unauthenticated User");
  }

  const response = await fetch("https://ecommerce.routemisr.com/api/v1/cart", {
    method: "GET",
    headers: {
      token: token,
      "Content-Type": "application/json",
    },
  });

  const data = await response.json();

  return data;
}
export async function removeProductFromCart(productId: string) {
const token = await getUserToken();
  if (!token) {
    throw new Error("Unauthenticated User");
  }

  const response = await fetch(`https://ecommerce.routemisr.com/api/v1/cart/${productId}`, {
    method: "DELETE",
    headers: {
      token: token,
      "Content-Type": "application/json",
    },
  });

  const data = await response.json();

  return data;
}
export async function updateProductFromCart(productId: string , count : number) {
const token = await getUserToken();
  if (!token) {
    throw new Error("Unauthenticated User");
  }

  const response = await fetch(`https://ecommerce.routemisr.com/api/v1/cart/${productId}`, {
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
