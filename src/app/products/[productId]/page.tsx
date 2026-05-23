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
import { Button } from "@/components/ui/button";
import { Carousel, CarouselContent, CarouselItem } from "@/components/ui/carousel";
import { addProductToCart } from "@/actions/cart.action";
import AddToCartBtn from "@/components/cart/AddToCartBtn";
import Reviews from "@/app/reviews/page";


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
  async function addToCart(productId:string){
    const response = await addProductToCart(productId);
    console.log(response)
}

  return(
   <>
  
  <main>
  <div className=" container  mx-auto  max-w-5xl ">
    <Breadcrumb className="pb-5 mt-7">
      <BreadcrumbList>

        <BreadcrumbItem>
          <BreadcrumbLink 
             className="text-lg font-semibold" href="/">Home
          </BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbLink 
            className="text-lg font-semibold" href="/products">Products
          </BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbPage className="text-lg font-semibold">{product.title}</BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
    
    {/*cart*/}
                    <Card className=" grid grid-cols-3 gap-6 p-6 rounded-2xl shadow-sm">
                                  <div className="relative ">
            <Link href={`/products/${product._id}`}>
                <div className="col-span-1">
                  <Carousel>
                    <CarouselContent>
                      {product.images.map((img,index)=><React.Fragment key={index}>
     <CarouselItem>
       <Image
    src={img}
    width={298}
    height={270}
    className="mx-auto  w-75 px-3  object-cover rounded-none pb-7 h-80"
    alt={product.title}
  />

                      </CarouselItem>
                      </React.Fragment>
                      )}
                 
                    </CarouselContent>
                  </Carousel>

                        </div>

  </Link>
</div>
                            <div className="col-span-2 space-y-2">
                                <Link href={`/products/${product._id}`}>
                           
                              <CardHeader className="flex-1 pt-5 pb-5">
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
                : "text-yellow-500"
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
                                {/* <CardFooter className="gap-2 bg-transparent border-0 pb-0  "> */}
                     {/* <CardFooter onClick={()=>addToCart(product._id)} className="grow cursor-pointer p-5"> 
                      <ShoppingCart  className="w-100"/>
                      <p className="text-sm font-bold">Add To Cart</p>
                      <AddToCartBtn prodId={product._id} />
                     {/* </CardFooter>  */}
                  {/* </CardFooter>   */}
                  <CardFooter className="gap-2 bg-transparent border-0 pb-0">
  <AddToCartBtn prodId={product._id} />
</CardFooter>
                        </div>
          
                </Card>
            
    {/*card*/}
    <Reviews productId={product._id}/>
   

  </div>
  </main>
  </>
  )

}