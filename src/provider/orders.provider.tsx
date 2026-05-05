"use client";

import { createContext, useEffect, useState } from "react";
import { getUserOrders } from "@/actions/order.action";
import { useSession } from "next-auth/react";
import { OrderI } from "@/types/order.type";

interface OrdersContextI {
  orders: OrderI[];
  isLoading: boolean;
  getOrdersData: () => void;
}

export const OrdersContext = createContext<OrdersContextI>({
  orders: [],
  isLoading: false,
  getOrdersData: () => {},
});

export default function OrdersProvider({ 
    children 
}:  { 
    children: React.ReactNode
 }) {
  const [orders, setOrders] = useState<OrderI[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const { status } = useSession();

  async function getOrdersData() {
    try {
      setIsLoading(true);
      const response = await getUserOrders();

      // API returns: { data: [...] }
      setOrders(response.data || []);
    } catch (error) {
      console.log(error);
    } finally {
      setIsLoading(false);
    }
  }

  useEffect(() => {
    if (status === "authenticated") {
      getOrdersData();
    }
  }, [status]);

  return (
    <OrdersContext.Provider value={{ orders, isLoading, getOrdersData }}>
      {children}
    </OrdersContext.Provider>
  );
}
