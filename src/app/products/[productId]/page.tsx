import { productI } from "@/types/product.type";
import React from "react";

import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import Link from "next/link"
import { Heart, ShoppingCart,Eye, Star ,RefreshCw  } from "lucide-react";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import Image from "next/image";

export default async function ProductDetails({
  params,
}: {
  params: Promise<{ productId: string }>;
}) {
  const { productId } = await params;
  console.log(productId);

  const response = await fetch(
    `${process.env.BASE_URL}/products/${productId}`
  );

  const data = await response.json();

  const product: productI = data.data;
  console.log(product);

  return(
   <>
  
  <main>
  <div className=" container  mx-auto my-10 max-w-5xl">
    <Breadcrumb className="pt-5">
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink >
            <Link className="text-lg font-semibold" href="/">Home</Link>
          </BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbLink >
            <Link className="text-lg font-semibold" href="/products">Products</Link>
          </BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbPage className="text-lg font-semibold">{product.title}</BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
    
    {/*cart*/}
                    <Card className="pt-0 h-full grid grid-cols-3">
                                  <div className="relative ">
            <Link href={`/products/${product._id}`}>
                <div className="col-span-1">
 <Image
    src={product.imageCover}
    width={298}
    height={297}
    className="mx-auto h-[220px] w-39  object-cover rounded-none p-0"
    alt={product.title}
  />
                        </div>
 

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
                    
                            <div className="col-span-2">
                                <Link href={`/products/${product._id}`}>
                           
                              <CardHeader className="flex-1">
                    <div className="card-brand text-lg text-gray-500 ">
                      {product.brand.name}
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
                       </Link>
                        </div>
                  


                

                  {/* <CardFooter className="flex items-center justify-between">
                    <Button className="h-10 w-10 rounded-full p-0">
                      <ShoppingCart size={18} />
                    </Button>
                  </CardFooter> */}

                </Card>
    {/*cart*/}

  </div>
  </main>
  </>
  )

}