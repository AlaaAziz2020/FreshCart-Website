// import Image from "next/image";
// import Link from "next/link";
// import { productI } from "@/types/product.type";
// import {
//   Card,
//   CardContent,
//   CardHeader,
//   CardTitle,
// } from "@/components/ui/card";
// import { Plus, Star } from "lucide-react";

// export default async function ProductByBrands({
//   params,
// }: {
//   params: { brandId: string };
// }) {

// const response = await fetch(`${process.env.BASE_URL}/products`);

//   const data = await response.json();
// const products: productI[] = data.data.filter(
//   (p: productI) => p.brand?._id === params.brandId
// );
//   return (
//     <main>
//       <div className="container mx-auto pt-8">

//         <div className="grid gap-6 grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">

//           {products.map((product) => (
//             <div key={product._id}>
//               <Link href={`/products/${product._id}`}>
//                 <Card className="cursor-pointer m-auto transition hover:shadow-lg">

//                   <Image
//                     src={product.imageCover}
//                     width={1000}
//                     height={1000}
//                     className="w-full h-[190px] object-contain"
//                     alt="product"
//                   />

//                   <CardHeader className="space-y-1">
//                     <div className="text-gray-400 text-sm">
//                       {product.category?.name}
//                     </div>

//                     <CardTitle className="text-lg font-medium line-clamp-1">
//                       {product.title}
//                     </CardTitle>

//                     <div className="flex gap-1 items-center">
//                       {[0, 1, 2, 3, 4].map((_, index) => (
//                         <Star
//                           key={index}
//                           size={16}
//                           className={
//                             index < Math.floor(product.ratingsAverage)
//                               ? "text-yellow-500 fill-yellow-500"
//                               : "text-yellow-300"
//                           }
//                         />
//                       ))}

//                       <span className="text-sm text-gray-500">
//                         {product.ratingsAverage} ({product.ratingsQuantity})
//                       </span>
//                     </div>
//                   </CardHeader>

//                   <CardContent className="flex items-center justify-between">
//                     <p className="text-lg font-semibold">
//                       {product.price} EGP
//                     </p>

//                     <button className="flex h-10 w-10 items-center justify-center rounded-full bg-green-700 text-white hover:bg-green-600">
//                       <Plus />
//                     </button>
//                   </CardContent>

//                 </Card>
//               </Link>
//             </div>
//           ))}

//         </div>

//       </div>
//     </main>
//   );
// }