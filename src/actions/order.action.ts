"use server";

import { getUserToken } from "@/lib/authOptions";

export async function getUserOrders() {
  const token = await getUserToken();
  if (!token) throw new Error("Unauthenticated User");

  const response = await fetch(
    `${process.env.NEXT_PUBLIC_BASE_URL}/orders`,
    {
      headers: {
        token,
        "Content-Type": "application/json",
      },
    }
  );

  return response.json();
}
export async function getOrderDetails(orderId: string) {
  const token = await getUserToken();
  if (!token) throw new Error("Unauthenticated User");

  const response = await fetch(
    `${process.env.NEXT_PUBLIC_BASE_URL}/orders/${orderId}`,
    {
      headers: {
        token,
        "Content-Type": "application/json",
      },
    }
  );

  return response.json();
}
