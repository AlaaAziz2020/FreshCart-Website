interface OrderItem {
  count: number;
  price: number;
  product: {
    _id: string;
    title: string;
    imageCover: string;
  };
}

export interface OrderI {
  _id: string;
  id: number;
  createdAt: string;
  totalOrderPrice: number;
  isPaid: boolean;
  isDelivered: boolean;
  cartItems: OrderItem[];
  shippingAddress?: {
    city?: string;
    phone?:number
  };
}