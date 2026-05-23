"use client";
import React from "react";
import { useForm, Controller } from "react-hook-form";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {registerSchema, registerTypeSchema} from "@/schemas/auth.schemas"
import {zodResolver} from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import googleicon from "@/components/ui/google-icon.svg"
import facebookicon from "@/components/ui/facebook-icon.svg"
import greensecure from "@/components/ui/green-secure.svg"
import commentimg from "@/components/ui/comment-img.png"
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field"
import axios from "axios";
import { registerUser } from "@/services/auth.services";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import Link from "next/link";
import Image from "next/image";
import { Star, Truck, UserPlus } from "lucide-react";


export default function SignUp() {
  const router = useRouter()
  const form = useForm({
    resolver:zodResolver(registerSchema),
    defaultValues: {
      name:"",
      email: "",
      password: "",
      rePassword: "",
      phone:"",
        terms:false,
    },
  });
// async function handleRegister (data : any) {
//   console.log(form);
//     try {
//     const res = await axios.post(
//       `${process.env.NEXT_PUBLIC_BASE_UR}/auth/signup`,
//       data
//     );

//     console.log("REGISTER SUCCESS:", res.data);

//   } catch (err: any) {
//     console.log(err.response?.data || err);
//   }

// }
async function handleRegister(data: registerTypeSchema) {
  console.log(data);
  const response = await registerUser(data);
  console.log(response);
  if(response.message === "success"){
    // login 
    router.push("/signin")
    // toast
    toast.success("user Reister Successfully");
  }else{
    toast.error("user Register failed");
  

  }
  
}

  return (
  //   <main className="mt-30">
  //  <div className="max-w-5xl mx-auto">
  //     <Card className="p-10">
  //       <h2 className="text-2xl font-bold my-4">Register Now and Start Shopping</h2>

  //       <form className="space-y-4" onSubmit={form.handleSubmit(handleRegister)}>
  //         <Controller
  //           name="name"
  //           control={form.control}
  //           render={({ field, fieldState }) => (
  //             <Field data-invalid={fieldState.invalid}> 
  //               <FieldLabel htmlFor={field.name}>Name</FieldLabel>
  //               <Input
  //                 {...field}
  //                 id={field.name}
  //                 type="text"
  //                 aria-invalid={fieldState.invalid}
  //                 placeholder="Enter Name"
  //                 autoComplete="off"
  //               />
         
  //               {fieldState.invalid && (
  //                   <FieldError errors={[fieldState.error]} />
  //               )}
  //             </Field>
  //           )}
  //         />
  //            <Controller
  //           name="email"
  //           control={form.control}
  //           render={({ field, fieldState }) => (
  //             <Field data-invalid={fieldState.invalid}> 
  //               <FieldLabel htmlFor={field.name}>Email</FieldLabel>
  //               <Input
  //                 {...field}
  //                 id={field.name}
  //                 type="email"
  //                 aria-invalid={fieldState.invalid}
  //                 placeholder="Enter Your Email"
  //                 autoComplete="off"
  //               />
         
  //               {fieldState.invalid && (
  //                   <FieldError errors={[fieldState.error]} />
  //               )}
  //             </Field>
  //           )}
  //         />
  //                <Controller
  //           name="password"
  //           control={form.control}
  //           render={({ field, fieldState }) => (
  //             <Field data-invalid={fieldState.invalid}> 
  //               <FieldLabel htmlFor={field.name}>Password</FieldLabel>
  //               <Input
  //                 {...field}
  //                 id={field.name}
  //                 type="password"
  //                 aria-invalid={fieldState.invalid}
  //                 placeholder="Enter Your Password"
  //                 autoComplete="off"
  //               />
         
  //               {fieldState.invalid && (
  //                   <FieldError errors={[fieldState.error]} />
  //               )}
  //             </Field>
  //           )}
  //         />
  //                      <Controller
  //           name="rePassword"
  //           control={form.control}
  //           render={({ field, fieldState }) => (
  //             <Field data-invalid={fieldState.invalid}> 
  //               <FieldLabel htmlFor={field.name}>Confirm Password</FieldLabel>
  //               <Input
  //                 {...field}
  //                 id={field.name}
  //                 type="password"
  //                 aria-invalid={fieldState.invalid}
  //                 placeholder="Enter Your Confirm Password"
  //                 autoComplete="off"
  //               />
         
  //               {fieldState.invalid && (
  //                   <FieldError errors={[fieldState.error]} />
  //               )}
  //             </Field>
  //           )}
  //         />
  //                            <Controller
  //           name="phone"
  //           control={form.control}
  //           render={({ field, fieldState }) => (
  //             <Field data-invalid={fieldState.invalid}> 
  //               <FieldLabel htmlFor={field.name}>Phone</FieldLabel>
  //               <Input
  //                 {...field}
  //                 id={field.name}
  //                 type="text"
  //                 aria-invalid={fieldState.invalid}
  //                 placeholder="Enter Your Phone Number"
  //                 autoComplete="off"
  //               />
         
  //               {fieldState.invalid && (
  //                   <FieldError errors={[fieldState.error]} />
  //               )}
  //             </Field>
  //           )}
  //         />
  //             <Button className="w-full my-7 cursor-pointer" type="submit" >
  //           Register
  //         </Button>
  //         </form>


      

      
  //     </Card>
  //   </div>
  //   </main>
<main className="bg-[#f9fafb] min-h-screen pt-10 pb-0">
<div className="container max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 px-4">    
    {/* Left Section */}
    <div>
      <h1 className="text-4xl leading-[58px] font-bold">
        Welcome to <span className="text-green-600">FreshCart</span>
      </h1>

      <p className="text-lg mt-2 mb-4">
        Join thousands of happy customers who enjoy fresh groceries
        delivered right to their doorstep.
      </p>

      <ul className="space-y-6 my-8">
        <li className="flex items-start gap-4">
          <div className="size-12 bg-green-200 text-green-600 rounded-full flex justify-center items-center">
          <Star className="fill-green-800"/>
          </div>

          <div>
            <h2 className="text-md font-semibold">
              Premium Quality
            </h2>

            <p className="text-gray-700  text-sm">
              Premium quality products sourced from trusted suppliers.
            </p>
          </div>
        </li>
         <li className="flex items-start gap-4">
          <div className="size-12 bg-green-200 text-green-600 rounded-full flex justify-center items-center">
          <Truck className="text-green-800 fill-green-400"/>
          </div>

          <div>
            <h2 className="text-md font-semibold">
              Fast Delivery

            </h2>

            <p className="text-gray-700  text-sm">
             Same-day delivery available in most areas.
            </p>
          </div>
        </li>
            <li className="flex items-start gap-4">
          <div className="size-12 bg-green-200 text-green-600 rounded-full flex justify-center items-center">
          <Image src={greensecure} alt="" />
          </div>

          <div>
            <h2 className="text-md font-semibold">
              Secure Shopping
            </h2>

            <p className="text-gray-700  text-sm">
             Your data and payments are completely secure.
            </p>
          </div>
        </li>
      </ul>

     <div className="review bg-white shadow-sm p-4 rounded-md">
      <div className="author flex items-center gap-4 mb-4">
        <Image src={commentimg} alt="" className="size-12 rounded-full" />
        <div>
          <h3>Sarah Johnson</h3>
          <div  className="flex items-center gap-1 rating  text-xs">
           <Star size={15} className="text-yellow-300 fill-yellow-300" />
           <Star size={15} className="text-yellow-300 fill-yellow-300" />
           <Star size={15} className="text-yellow-300 fill-yellow-300" />
           <Star size={15} className="text-yellow-300 fill-yellow-300" />
           <Star size={15} className="text-yellow-300 fill-yellow-300" />
                      </div>
                      </div>
                      </div>
                      <blockquote>
                  <p className="italic text-gray-600">"FreshCart has transformed my shopping 
                    experience. The quality of the products is outstanding, and the delivery is 
                    always on time. Highly recommend!"</p>
     </blockquote></div>
    </div>

    {/* Right Section */}
<div className="bg-white rounded-2xl shadow-lg px-12 py-10 max-w-[590px] mx-auto">      
      <h2 className="text-center text-gray-700 text-3xl font-semibold mb-2">
        Create Your Account
      </h2>

      <p className="text-center text-gray-600 font-semibold">
        Start your fresh journey with us today
      </p>

      {/* Social Buttons */}
      {/* <div className="register-options flex gap-2 items-center grow my-10"> */}
        
      <div className="grid grid-cols-2 gap-3 my-10">

  <button
    type="button"
    className="w-full h-[40px] rounded-md border border-gray-300 bg-white
     hover:bg-gray-200 flex items-center justify-center gap-2 text-sm 
     font-medium text-gray-700 transition-all"
  >
    <Image src={googleicon} alt="google" className="" />
    <span>Google</span>
  </button>

  <button
    type="button"
    className="w-full h-[40px] rounded-md border border-gray-300 bg-white hover:bg-gray-200 flex items-center justify-center gap-2 text-sm font-medium text-gray-700 transition-all"
  >
    <Image src={facebookicon} alt="facebook" className="" />
    <span>Facebook</span>
  </button>

</div>

        {/* <div>
          <button
            type="button"
            className="btn bg-transparent border w-50 border-gray-300 hover:bg-gray-100 flex justify-center items-center"
          >
            <Image src={facebookicon} alt="" />
            <span>Facebook</span>
          </button>
        </div> */}


      {/* Form */}
      <form
        className="space-y-7"
        onSubmit={form.handleSubmit(handleRegister)}
      >

        {/* Name */}
        <div className="flex flex-col gap-2">
          {/* <label>Name*</label> */}

          {/* <input
            id="name"
className="w-full h-[35px] px-4 border border-gray-300 rounded-md outline-none focus:ring-2 focus:ring-green-500"            placeholder="Ali"
            aria-invalid="false"
            type="text"
            name="name"
          /> */}
          <Controller
  name="name"
  control={form.control}
  render={({ field, fieldState }) => (
    <div className="flex flex-col gap-2">
      <label htmlFor={field.name}>Name*</label>

      <input
        {...field}
        id={field.name}
        type="text"
        placeholder="Ali"
        aria-invalid={fieldState.invalid}
        className="w-full h-[35px] px-4 border border-gray-300 rounded-md outline-none focus:ring-2 focus:ring-green-500"
      />

      {fieldState.invalid && (
        <p className="text-red-500 text-sm">
          {fieldState.error?.message}
        </p>
      )}
    </div>
  )}
/>
        </div>

        {/* Email */}
        <div className="flex flex-col gap-2">
          {/* <label>Email*</label>

          <input
            id="email"
            className="w-full h-[35px] px-4 border border-gray-300 rounded-md"
            placeholder="ali@example.com"
            type="email"
            name="email"
          /> */}
          <Controller
  name="email"
  control={form.control}
  render={({ field, fieldState }) => (
    <div className="flex flex-col gap-2">
      <label htmlFor={field.name}>Email*</label>

      <input
        {...field}
        id={field.name}
        type="email"
            placeholder="ali@example.com"
        aria-invalid={fieldState.invalid}
        className="w-full h-[35px] px-4 border border-gray-300 rounded-md outline-none focus:ring-2 focus:ring-green-500"
      />

      {fieldState.invalid && (
        <p className="text-red-500 text-sm">
          {fieldState.error?.message}
        </p>
      )}
    </div>
  )}
/>
        </div>

        {/* Password */}
        <div className="flex flex-col gap-2">

          {/* <label>Password*</label>

          <input
            id="password"
className="w-full h-[35px] px-4 border border-gray-300 rounded-md outline-none "            
placeholder="create a strong password"
            aria-invalid="false"
            type="password"
            name="password"
          /> */}
         <Controller
  name="password"
  control={form.control}
  render={({ field, fieldState }) => (
    <div className="flex flex-col gap-2">
      <label htmlFor={field.name}>Password*</label>

      <input
        {...field}
        id={field.name}
        type="password"
placeholder="create a strong password"
        aria-invalid={fieldState.invalid}
        className="w-full h-[35px] px-4 border border-gray-300 rounded-md outline-none focus:ring-2 focus:ring-green-500"
      />

      {fieldState.invalid && (
        <p className="text-red-500 text-sm">
          {fieldState.error?.message}
        </p>
      )}
    </div>
  )}
/>
          <div className="password-requirements">
            <div className="flex items-center gap-2">

              <div
                className="bar grow h-1 bg-gray-200 rounded-md overflow-hidden"
                role="progressbar"
                aria-valuenow={0}
                aria-valuemin={0}
                aria-valuemax={0}
                aria-label="Password strength: Weak"
              >
                <div className="progress bg-gray-200 h-full transition-all duration-300 ease-out">
                </div>
              </div>

              <span className="text-sm font-medium min-w-[50px]">
                Weak
              </span>

            </div>
          </div>

          <p className="text-gray-500 -mt-2 text-xs">
            Must be at least 8 characters with numbers and symbols
          </p>
        </div>

        {/* Confirm Password */}
        <div className="flex flex-col gap-2">
          {/* <label>Confirm Password*</label>

          <input
            id="rePassword"
className="w-full h-[35px] px-4 border border-gray-300 rounded-md outline-none " 
placeholder="confirm your password"
            aria-invalid="false"
            type="password"
            name="rePassword"
          /> */}
                    <Controller
            name="rePassword"
  control={form.control}
  render={({ field, fieldState }) => (
    <div className="flex flex-col gap-2">
      <label htmlFor={field.name}>Confirm Password*</label>

      <input
        {...field}
        id={field.name}
            type="password"
placeholder="confirm your password"
        aria-invalid={fieldState.invalid}
        className="w-full h-[35px] px-4 border border-gray-300 rounded-md outline-none focus:ring-2 focus:ring-green-500"
      />

      {fieldState.invalid && (
        <p className="text-red-500 text-sm">
          {fieldState.error?.message}
        </p>
      )}
    </div>
  )}
/>
          
        </div>

        {/* Phone */}
        <div className="flex flex-col gap-2">
          {/* <label>Phone Number*</label>

          <input
            id="phone"
className="w-full h-[35px] px-4 border border-gray-300 rounded-md "
placeholder="+1 234 567 8900"
            aria-invalid="false"
            type="tel"
            name="phone"
          /> */}
                              <Controller
            name="phone"
  control={form.control}
  render={({ field, fieldState }) => (
    <div className="flex flex-col gap-2">
      <label htmlFor={field.name}>Phone Number*</label>

      <input
        {...field}
        id={field.name}
            type="tel"
placeholder="+1 234 567 8900"
        aria-invalid={fieldState.invalid}
        className="w-full h-[35px] px-4 border border-gray-300 rounded-md outline-none focus:ring-2 focus:ring-green-500"
      />

      {fieldState.invalid && (
        <p className="text-red-500 text-sm">
          {fieldState.error?.message}
        </p>
      )}
    </div>
  )}
/>
        </div>

        {/* Terms */}
        <div>
          <div className="flex items-center gap-2">

            {/* <input
              id="terms"
              className="size-4 accent-green-600"
              type="checkbox"
              name="terms"
            />

            <label className="ms-2 text-sm">
              I agree to the
              <span className="px-1">
    <Link
                className="text-green-700 hover:underline "
                href="/terms"
              >
                Terms of Service   
              </Link>
              </span>
          
              and  
              <span className="px-2">
  <Link
                className="text-green-700 hover:underline"
                href="#">
                Privacy Policy
              </Link>
              </span>
            
              *
            </label> */}
            <Controller
  name="terms"
  control={form.control}
  render={({ field, fieldState }) => (
    <div className="flex flex-col gap-1">
      <div className="flex items-center gap-2">
        <input
          id="terms"
          type="checkbox"
          checked={field.value}
          onChange={field.onChange}
          className="size-4 accent-green-600"
        />

        <label className="ms-2 text-sm">
          I agree to the
          <span className="px-1">
            <Link
              className="text-green-700 hover:underline"
              href="/terms"
            >
              Terms of Service
            </Link>
          </span>

          and

          <span className="px-2">
            <Link
              className="text-green-700 hover:underline"
              href="#"
            >
              Privacy Policy
            </Link>
          </span>
          *
        </label>
      </div>

      {fieldState.invalid && (
        <p className="text-red-500 text-sm">
          {fieldState.error?.message}
        </p>
      )}
    </div>
  )}
/>

          </div>
        </div>

        {/* Submit */}
        <button
          type="submit"
          className=" bg-green-700 text-white hover:bg-green-600 rounded-md w-full font-semibold transition-all cursor-pointer "
        >
<span className="flex items-center justify-center p-2 gap-3 font-semibold">
  <UserPlus className="size-4" />
  Create My Account
</span>
        </button>

      </form>

      {/* Footer */}
      <p className="border-t pt-10 border-gray-300/30 my-4 text-center">
        Already have an account?

        <Link
          className="text-green-600 hover:underline text-sm font-medium px-1"
          href="/signin"
        >
          Sign In
        </Link>
      </p>

    </div>
  </div>
</main>
 
  );
}