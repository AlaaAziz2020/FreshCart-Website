import type { Metadata } from "next";
import { Exo } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/commons/navbar";
import Footer from "@/components/commons/footer";
import Uppernav from "@/components/commons/uppernav";
import { Toaster } from "sonner";
import AuthProvider from "@/provider/auth.provider";
import CartContextProvider from "@/provider/cart.provider";
import OrdersProvider from "@/provider/orders.provider";
import CardsInfo from "./cardsinfo/page";
import WishlistContextProvider from "@/provider/wishlist.provider";

const exo = Exo({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "FreshCart",
  description: "Ecommerce App",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${exo.className} antialiased`}>
        <AuthProvider>
           <OrdersProvider>
          <CartContextProvider>
            <WishlistContextProvider>
        <Uppernav/>
        <Navbar />
        <div className="">
            {children}
        </div>
          <CardsInfo/>
        <Toaster position="top-center" richColors/>
        <Footer />
        </WishlistContextProvider>
        </CartContextProvider>
        
       </OrdersProvider>
        </AuthProvider>
      </body>
    </html>
  );
}