import { productI } from "@/types/product.type";
import Image from "next/image";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Heart, ShoppingCart,Eye, Star ,RefreshCw  } from "lucide-react";
import { Button } from "@/components/ui/button";
import React from "react";
import Link from "next/link";

export default async function Products() {
  const response = await fetch(`${process.env.BASE_URL}/products`, {
    method: "GET",
  });

  const data = await response.json();
  const products: productI[] = data.data;

  return (
    <main>
      <div className="container mx-4  pt-8 ">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 
        xl:grid-cols-5 gap-3 ">
          
          {products.map((product) => (
            
            <React.Fragment key={product._id}>
              
              {/* <div className="w-72 h-full"> */}
                
                <Card className="pt-0 h-full">
                  
          <div className="relative ">
            <Link href={`/products/${product._id}`}>
  <Image
    src={product.imageCover}
    width={298}
    height={297}
    className="mx-auto h-[220px] w-39  object-cover rounded-none p-0"
    alt={product.title}
  />

  <div className="absolute right-3 top-3 rounded-full bg-white p-2 shadow cursor-pointer">
    <Heart className="hover:text-red-500" size={18} />
  </div>
  </Link>
  <div className="absolute bottom-33 right-2 rounded-full bg-white p-2  shadow cursor-pointer ">
          <RefreshCw  className="hover:text-green-500" size={18} />
  </div>
   <div className="absolute top-24 right-2  rounded-full bg-white p-2 shadow cursor-pointer ">
    <Eye className="hover:text-green-500" size={18} />
  </div> 

</div>

                  <CardHeader className="flex-1">
                    <div className="text-xs text-gray-500">
                      {product.category.name}
                    </div>
                    

                    <CardTitle className="line-clamp-2 font-meduim">
                      {product.title}
                    </CardTitle>

                 <div className="flex gap-2">
  <div className="flex gap-1 items-center">
    {[0, 1, 2, 3, 4].map((star, index) => {
      const filledStars = index < Math.floor(product.ratingsAverage);

      return (
        <React.Fragment key={index}>
          <Star
            size={16}
            className={
              filledStars
                ? "text-yellow-500 fill-yellow-500"
                : "text-gray-500 fill-gray-500"
            }
          />
        </React.Fragment>
      );
    })}
  </div>

  <span className="text-sm text-gray-500">
    {product.ratingsAverage}
  </span>
</div>
                  </CardHeader>

                  <CardContent>
                    <p className="text-lg font-bold">
                      {product.price} EGP
                    </p>
                  </CardContent>

                  {/* <CardFooter className="flex items-center justify-between">
                    <Button className="h-10 w-10 rounded-full p-0">
                      <ShoppingCart size={18} />
                    </Button>
                  </CardFooter> */}

                </Card>

              {/* </div> */}

            </React.Fragment>

          ))}

        </div>
      </div>
    </main>
  );
}