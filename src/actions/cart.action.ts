"use server";

import { getUserToken } from "@/lib/authOptions";
import { ShippDataI } from "@/types/cart.type";

export async function addProductToCart(productId: string) {
const token = await getUserToken();
  if (!token) {
    throw new Error("You Are Not AUthorized To Do This Action");
  }
 
  const response = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/cart`,
      // ("https://ecommerce.routemisr.com/api/v1/cart", 
    {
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
export async function getLoggedUserCart() {
const token = await getUserToken();
  if (!token) {
    throw new Error("Unauthenticated User");
  }

  const response = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/cart`, {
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

  const response = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/cart/${productId}`, {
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

  const response = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/cart/${productId}`, {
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

export async function clearCart() {
const token = await getUserToken();
  if (!token) {
    throw new Error("Unauthenticated User");
  }

  const response = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/cart`, {
    method: "DELETE",
    headers: {
      token: token,
      "Content-Type": "application/json",
    },
  });

  const data = await response.json();

  return data;
}
export async function cashCheckout(cartData: ShippDataI, cartId: number) {
  const token = await getUserToken();

  if (!token) {
    throw new Error("You are Not Authorized to do this Action");
  }

  const response = await fetch(
    `https://ecommerce.routemisr.com/api/v2/orders/${cartId}`,
    {
      method: "POST",
      body: JSON.stringify(cartData),
      headers: {
        token: token as string,
        "content-type": "application/json",
      },
    }
  );

  const data = await response.json();
  return data;
}