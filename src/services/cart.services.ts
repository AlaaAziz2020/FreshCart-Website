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
      token: token as string,
      "Content-Type": "application/json",
    },
  });

  const data = await response.json();

  return data;
}