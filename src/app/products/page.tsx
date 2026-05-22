import Image from "next/image";
import { productI } from "@/types/product.type";
import Link from "next/link";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Plus, Heart, ShoppingCart,Eye, Star ,RefreshCw, Box, Tag  } from "lucide-react";
import { addProductToCart } from "@/actions/cart.action";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import AddToWishlistBtn from "../wishlist/AddToWishlistBtn";
import AddToCartBtn from "@/components/cart/AddToCartBtn";

export default async function Products({
    searchParams,
}: {
searchParams: Promise<{ brand?: string; subcategory?: string; category?: string }>;}) {

const { brand, subcategory, category } = await searchParams;
  const response = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/products`);
  const data = await response.json();

  const allProducts: productI[] = data.data;

  const products = subcategory
  
  ? allProducts.filter((p) => p.subcategory?._id === subcategory)
  : brand
  ? allProducts.filter((p) => p.brand?._id === brand)
  : category
  ? allProducts.filter((p) => p.category?._id === category)
  : allProducts;
  

  let brandInfo = null;
  let categoryInfo = null;

if (category) {
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_BASE_URL}/categories/${category}`
  );
  const data = await res.json();
  categoryInfo = data.data;
}

  if (brand) {
    const brandRes = await fetch(
      `${process.env.NEXT_PUBLIC_BASE_URL}/brands/${brand}`
    );
    const brandData = await brandRes.json();
    brandInfo = brandData.data;
  }

  return (
    <main >
      <div className="container  ">
        
        {brandInfo && (
<div className="mx-auto px-15 bg-gradient-to-r from-green-500 to-green-400 text-white py-12  mb-8 ">
    
    <div className="max-w-6xl  ">

      <Breadcrumb className="mb-6 ">
        <BreadcrumbList className="text-white/80 text-sm">

          <BreadcrumbItem className="hover:text-white ">
            <Link href="/">Home</Link>
          </BreadcrumbItem>

          <BreadcrumbSeparator className="text-white " >
             /
          </BreadcrumbSeparator >
          <BreadcrumbItem className="hover:text-white text-white ">
          <Link href="/brands">Brands</Link>
          </BreadcrumbItem>

   {/* <BreadcrumbSeparator className="text-white" >
             /
          </BreadcrumbSeparator >
          <BreadcrumbItem>
            <BreadcrumbPage className="text-white">
              {brandInfo.name}
            </BreadcrumbPage>
      
          </BreadcrumbItem> */}

        </BreadcrumbList>
      </Breadcrumb>
          {/* <div className="flex items-center gap-6">

        <div className="bg-white/20  px-2 rounded-xl shadow-lg">
          <Tag className="w-8 h-12 text-white" />
        </div>

        <div>
          <h1 className="text-3xl font-bold">
            Top Brands
          </h1>

          <p className="text-md text-white/80 mt-2">
            Shop from your favorite brands
          </p>
        </div>

      </div> */}

    </div>

    <div className="max-w-6xl flex items-center gap-6">

      <div className="bg-white/20 p-4 rounded-xl shadow-lg w-[80px] h-[80px] flex items-center justify-center">
        <Image
          src={brandInfo.image}
          width={60}
          height={60}
          alt={brandInfo.name}
        />
      </div>

      <div>
        <h1 className="text-3xl font-bold">
          {brandInfo.name}
        </h1>
        <p className="text-sm opacity-90">
          Browse products in {brandInfo.name}
        </p>
      </div>

    </div>
  </div>

)}

     {categoryInfo && (
  <div className="bg-gradient-to-r from-green-500 to-green-400 text-white py-12 px-6 mb-8 pt-18">
    
    <div className="max-w-6xl ">

      <Breadcrumb className="mb-6">
        <BreadcrumbList className="text-white/80 text-sm">

          <BreadcrumbItem className="hover:text-white ">
            <Link href="/">Home</Link>
          </BreadcrumbItem>

          <BreadcrumbSeparator className="text-white" >
             /
          </BreadcrumbSeparator >
          <BreadcrumbItem className="hover:text-white ">
            <Link href="/categories">Categories</Link>
          </BreadcrumbItem>

   <BreadcrumbSeparator className="text-white" >
             /
          </BreadcrumbSeparator >
          <BreadcrumbItem>
            <BreadcrumbPage className="text-white">
              {categoryInfo.name}
            </BreadcrumbPage>
      
          </BreadcrumbItem>

        </BreadcrumbList>
      </Breadcrumb>

    </div>

    <div className="max-w-6xl flex items-center gap-6">

      <div className="bg-white/20 p-4 rounded-xl shadow-lg w-[80px] h-[80px] flex items-center justify-center">
        <Image
          src={categoryInfo.image}
          width={60}
          height={60}
          alt={categoryInfo.name}
        />
      </div>

      <div>
        <h1 className="text-3xl font-bold">
          {categoryInfo.name}
        </h1>
        <p className="text-sm opacity-90">
          Browse products in {categoryInfo.name}
        </p>
      </div>

    </div>
  </div>
)}   
{!brandInfo && !categoryInfo && (
  <div className="bg-gradient-to-r from-green-600 to-green-400 text-white py-14  mb-18">

    <div className="max-w-6xl mx-5">

      <Breadcrumb className="mb-6">
        <BreadcrumbList className="text-white/80 text-sm">

          <BreadcrumbItem>
            <Link href="/">Home</Link>
          </BreadcrumbItem>

                    <BreadcrumbSeparator className="text-white" >
 /

          </BreadcrumbSeparator >

          <BreadcrumbItem>
            <BreadcrumbPage className="text-white">
              All Products
            </BreadcrumbPage>
          </BreadcrumbItem>

        </BreadcrumbList>
      </Breadcrumb>

      <div className="flex items-center gap-6">

        <div className="bg-white/20  px-2 rounded-xl shadow-lg">
          <Box className="w-8 h-12 text-white" />
        </div>

        <div>
          <h1 className="text-3xl font-bold">
            All Products
          </h1>

          <p className="text-md text-white/80 mt-2">
            Explore our complete product collection
          </p>
        </div>

      </div>

    </div>

  </div>
)}
        {/* grid */}
{products.length > 0 ? (
  <div className="mx-2 mb-9">

  <div className="grid gap-6 grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 px-2 pl-2">
    
    {products.map((product) => (
      <div key={product._id}>
<Card className="relative rounded-sm border border-gray-200 py-2 overflow-hidden hover:shadow-lg transition-all duration-300 cursor-pointer ">            
          <Link href={`/products/${product._id}`}>

  {product.priceAfterDiscount && (
<div className="absolute top-3 left-5 bg-red-500 text-white text-xs px-2 py-1 rounded-sm font-bold z-10">    
  -{Math.round(
     
    ((product.price - product.priceAfterDiscount) /product.price) *100
     )}%
  </div>
)}
<div className=" h-[206px] flex items-center justify-center overflow-hidden pt-0">
  <Image
    src={product.imageCover}
    width={300}
    height={300}
    className="h-[221px] w-auto object-contain transition duration-300 hover:scale-105"
    alt="product"
  />
</div>
            {/* <Image
              src={product.imageCover}
              width={1000}
              height={1000}
              className="w-full h-[190px] object-contain"
              alt="product"
            /> */}

            {/* <div className="absolute top-3 right-3 flex flex-col gap-2">
              <WishlistButton id={product._id} />
            </div> */}
            <div className="absolute top-3 right-3 flex flex-col gap-2">

  <AddToWishlistBtn prodId={product._id} />
    {/* <div className="bg-white rounded-full p-2 shadow cursor-pointer">
    <Heart className="text-gray-600 hover:text-red-500" size={18} />
  </div> */}


  <div className="bg-white rounded-full p-2 shadow cursor-pointer">
    <RefreshCw className="text-gray-600 hover:text-green-500" size={18} />
  </div>

  <div className="bg-white rounded-full p-2 shadow cursor-pointer">
    <Eye className="text-gray-600 hover:text-green-500" size={18} />
  </div>

</div>

            <CardHeader className="space-y-1">
              <div className="text-green-600 text-sm font-medium">
                {product.category?.name}
              </div>
              <CardTitle className="text-lg font-medium line-clamp-1">
                {product.title}
              </CardTitle>
              <div className="flex items-center gap-1 pt-1">

  {[...Array(5)].map((_, i) => (
    <Star
      key={i}
      size={15}
      className={`${
        i < Math.round(product.ratingsAverage)
          ? "fill-yellow-400 text-yellow-400"
          : "text-gray-300"
      }`}
    />
  ))}

  <span className="text-xs text-gray-700 ml-1">
    {product.ratingsAverage} ({product.ratingsQuantity})
  </span>

</div>
            </CardHeader>
            </Link>
            
       <CardContent className="flex items-center justify-between mb-2 ">

  <div className="space-y-1">
    <div className="flex items-center gap-2 ">
  <span className="text-lg font-bold text-gray-800 ">
    {product.priceAfterDiscount || product.price} EGP
  </span>

  {product.priceAfterDiscount && (
    <span className="text-gray-400 line-through text-lg">
      {product.price} EGP
    </span>
  )}
</div>
  </div>

  {/* <button className="w-10 h-10 rounded-full bg-green-600 text-white cursor-pointer flex items-center justify-center hover:bg-green-500 transition">
    
    <Plus/>
    
  
  </button> */}
{/* <button
  className="w-10 h-10 rounded-full bg-green-600 text-white cursor-pointer 
  flex items-center justify-center hover:bg-green-500 transition"
>
  <Plus size={18} />
</button> */}
<AddToCartBtn
  prodId={product._id}
  isIcon={true}
/>

</CardContent>

          </Card>
      </div>
    ))}

  </div>
  </div>
  
) : (
  <div className="flex flex-col items-center justify-center py-20 text-center">
    
    <div className="w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center mb-4">
      <Box />
    </div>

    <h2 className="text-xl font-semibold mb-2">
      No Products Found
    </h2>

    <p className="text-gray-500 mb-6">
      No products match your current filters.
    </p>

    <Link href="/products">
      <button className="bg-green-600 text-white px-6 py-2 rounded-full hover:bg-green-500">
        View All Products
      </button>
    </Link>

  </div>
)}
</div>

    </main>
  );
}