import Image from "next/image";
import { productI } from "@/types/product.type";
import Link from "next/link";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Plus, Heart, ShoppingCart,Eye, Star ,RefreshCw  } from "lucide-react";
import WishlistButton from "@/components/Wishlistbutton/page";
import { addProductToCart } from "@/actions/cart.action";

export default async function Products({
    searchParams,
}: {
  searchParams: Promise<{ brand?: string }>;
}) {
  const response = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/products`, {
    method: "GET",
  });
const { brand } = await searchParams;
  const data = await response.json();
const allProducts: productI[] = data.data;

const products = brand
  ? allProducts.filter((p) => p.brand?._id === brand)
  : allProducts;
  
  console.log("brand:", brand);
  let brandInfo = null;

if (brand) {
  const brandRes = await fetch(
    `${process.env.BASE_URL}/brands/${brand}`
  );
  const brandData = await brandRes.json();
  brandInfo = brandData.data;
}
// async function addToWishlist(id) {
//   try {
//     const token = localStorage.getItem("token");

//     const res = await fetch(
//       `${process.env.NEXT_PUBLIC_BASE_URL}/wishlist`,
//       {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//           token,
//         },
//         body: JSON.stringify({
//           productId: id,
//         }),
//       }
//     );

//     const data = await res.json();
//     console.log(data);

//     alert("Added to wishlist ");

//   } catch (err) {
//     console.log(err);
//   }
// }

  return (
    <main>
      <div className="container mx-auto pt-8">
        {brandInfo && (
  <div className="bg-gradient-to-r from-green-500 to-green-400 text-white py-12 px-6 mb-8">
    <div className="max-w-6xl mx-auto flex items-center gap-6">

      <div className="bg-white p-4 rounded-xl shadow-lg">
    <Link href="">
    <Image
      src={brandInfo.imageCover}
      width={1000}
      height={1000}
      className="w-full h-[190px] object-contain"
      alt="product"
    />
  </Link>
      </div>

      <div>
        <h1 className="text-3xl font-bold">
          {brandInfo.name}
        </h1>
        <p className="text-sm opacity-90">
          Shop {brandInfo.name} products
        </p>
      </div>

    </div>
  </div>
)}
        
        {/* grid */}
<div className="grid gap-6 grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">

  {products.map((product) => (
    <div key={product._id}>
      <Link href={`/products/${product._id}`}>
     <Card  className="relative cursor-pointer m-auto">

  <Image
    src={product.imageCover}
    width={1000}
    height={1000}
    className="w-full h-[190px] object-contain"
    alt="product"
  />
{/* icons */}
<div className="absolute top-3 right-3 flex flex-col gap-2">

{/* <div
  onClick={(e) => {
    e.preventDefault(); 
    addToWishlist(product._id);
  }}
  className="bg-white rounded-full p-2 shadow cursor-pointer"
> */}
  {/* <Heart className="text-gray-600 hover:text-red-500" size={18} /> */}
  <WishlistButton id={product._id} />

  <div className="bg-white rounded-full p-2 shadow cursor-pointer">
    <RefreshCw className="text-gray-600 hover:text-green-500" size={18} />
  </div>

  <div className="bg-white rounded-full p-2 shadow cursor-pointer ">
    <Eye className="text-gray-600 hover:text-green-500" size={18} />
  </div>

</div>

  {/* HEADER */}
  <CardHeader className="space-y-1">

    <div className="text-gray-400 text-sm">
      {product.category?.name}
    </div>

    <CardTitle className="text-lg font-medium line-clamp-1">
      {product.title}
    </CardTitle>

    {/*  rating */}
    <div className="flex gap-1 items-center">
      {[0, 1, 2, 3, 4].map((_, index) => (
        <Star
          key={index}
          size={16}
          className={
            index < Math.floor(product.ratingsAverage)
              ? "text-yellow-500 fill-yellow-500"
              : "text-yellow-300"
          }
        />
      ))}

      <span className="text-sm text-gray-500">
        {product.ratingsAverage} ({product.ratingsQuantity})
      </span>
    </div>

  </CardHeader>

  {/* price */}
  <CardContent className="flex items-center justify-between">

    <p className="text-lg font-semibold">
      {product.price} EGP
    </p>

    <button className="flex h-10 w-10 items-center justify-center rounded-full bg-green-700 text-white hover:bg-green-600">
      <Plus />
    </button>

  </CardContent>

</Card>
</Link>

    </div>
  ))}

</div>
      </div>
    </main>
  );
}