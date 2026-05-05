"use client";

import { useContext, useEffect, useState } from "react";
import { OrdersContext } from "@/provider/orders.provider";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { Spinner } from "@/components/ui/spinner";
import Link from "next/link";
import { Card } from "@/components/ui/card";
import { OrderI } from "@/types/order.type";

export default function OrdersPage() {
  const { orders, isLoading, getOrdersData } = useContext(OrdersContext);
  const [openOrderId, setOpenOrderId] = useState("");
  const { data: session, status } = useSession();
  const router = useRouter();

  useEffect(() => {
    if (status === "authenticated") getOrdersData();
  }, [status]);

  if (status === "loading") return <p>Loading...</p>;
  if (!session) return null;

  if (isLoading) {
    return (
      <div className="h-screen flex items-center justify-center flex-col gap-6">
        <Spinner className="size-10 text-green-700" />
        <p className="text-gray-500">Loading Orders...</p>
      </div>
    );
  }

  if (orders.length === 0) {
    return (
      <div className="flex h-screen items-center justify-center flex-col gap-6">
        <Link
          href="/products"
          className="inline-flex h-16 min-w-56 items-center justify-center rounded-2xl border-2 border-black bg-black px-6 text-white"
        >
          Shop Now
        </Link>
        <p>You have no orders yet...</p>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-7xl">
      <h1 className="text-4xl font-bold text-black mb-2">My Orders</h1>
      <p className="text-gray-500 text-sm">{orders.length} orders found</p>

      <div className="flex flex-col gap-6 mt-6">
     {orders.map((order: OrderI) => (
<div key={order._id} className="border rounded-xl p-5">

  {/* Top Card */}
  <div className="flex items-center justify-between">

    {/* Left*/}
    <div className="flex items-center gap-5">

      <div className="w-24 h-24 rounded-xl bg-gray-100 flex items-center justify-center">
        <img
          src={order.cartItems[0]?.product?.imageCover}
          className="w-20 h-20 object-contain"
        />
      </div>

<div>

  {/* STATUS */}
  <span
    className={`text-xs px-3 py-1 rounded-full font-medium ${
      order.isDelivered
        ? "bg-green-100 text-green-600"
        : order.isPaid
        ? "bg-blue-100 text-blue-600"
        : "bg-orange-100 text-orange-600"
    }`}
  >
    {order.isDelivered
      ? "Delivered"
      : order.isPaid
      ? "Paid"
      : "Processing"}
  </span>

  {/* ORDER ID */}
  <h2 className="font-bold text-lg mt-2">
    # {order.id}
  </h2>

  {/* DATE + ITEMS + CITY */}
  <div className="flex gap-4 text-gray-500 text-sm mt-2">
    <span>{new Date(order.createdAt).toLocaleDateString()}</span>
    <span>{order.cartItems.length} items</span>
    <span>{order.shippingAddress?.city}</span>
  </div>

  {/* PRICE */}
  <p className="text-xl font-bold mt-2">
    {order.totalOrderPrice} EGP
  </p>

</div>
    </div>

    {/* Right */}
    <div className="flex flex-col items-end gap-4">

      <div className="bg-gray-100 p-3 rounded-lg">💳</div>

      <button
        onClick={() =>
          setOpenOrderId(openOrderId === order._id ? "" : order._id)
        }
        className={`px-4 py-2 rounded-lg text-sm ${
          openOrderId === order._id
            ? "bg-green-600 text-white"
            : "bg-gray-100"
        }`}
      >
        {openOrderId === order._id ? "Hide" : "Details"}
      </button>

    </div>
  </div>

  {/* Details */}
  {openOrderId === order._id && (
    <div className="mt-6 border-t pt-6">

      <p className="font-bold mb-3">Order Items</p>

      {order.cartItems.map((item) => (
        <div
          key={item.product._id}
          className="flex justify-between items-center mb-3"
        >
          <div className="flex items-center gap-3">
            <img
              src={item.product.imageCover}
              className="w-12 h-12 object-contain"
            />
            <p>{item.product.title}</p>
          </div>

          <p>
            {item.count} × {item.price} EGP
          </p>
        </div>
      ))}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-5">

        <div className="border p-4 rounded-xl">
          <p className="font-bold mb-2">Delivery Address</p>
          <p>{order.shippingAddress?.city}</p>
          <p>{order.shippingAddress?.phone}</p>
        </div>

        <div className="bg-yellow-100 p-4 rounded-xl">
          <p>Subtotal: {order.totalOrderPrice - 100} EGP</p>
          <p>Shipping: 100 EGP</p>
          <p className="font-bold mt-2">
            Total: {order.totalOrderPrice} EGP
          </p>
        </div>

      </div>

    </div>
  )}

</div>
))}
      </div>
    </div>
  );
}
