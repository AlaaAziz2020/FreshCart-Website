"use client";
import React, { useState } from "react";
import { useForm, Controller } from "react-hook-form";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {loginSchema, loginTypeSchema,checkoutSchema,checkoutTypeSchema} from "@/schemas/auth.schemas"
import {zodResolver} from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import signinimage from "@/components/ui/signin-img.png"
import googleicon from "@/components/ui/google-icon.svg"
import facebookicon from "@/components/ui/facebook-icon.svg"
import greenshipping from "@/components/ui/green-shipping.svg"
import greensecure from "@/components/ui/green-secure.svg"
import signinsupport from "@/components/ui/signin-support.svg"
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field"
import axios from "axios";
import { loginUser } from "@/services/auth.services";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { signIn } from "next-auth/react";
import Image from "next/image";
import { Clock, Eye, EyeOff, Group, Lock, Mail, Star, Users, Van } from "lucide-react";
import Link from "next/link";


export default function SignIn() {
  const [showPassword, setShowPassword] = useState(false);
  const router = useRouter()
  const form = useForm({
    resolver:zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
     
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
async function handleLogin(data: loginTypeSchema) {
  const response = await signIn("credentials", {
    email: data.email,
    password: data.password,
    redirect: false,
    // callbackUrl: "/products"
  });

  console.log(response);

  if (response?.ok) {
    router.push("/products");
    toast.success("User login Successfully");
    // tmmam
  } else {
    toast.error(response?.error || "User login failed");
  }
}
  return (
  //   <main className="mt-30">
  //  <div className="max-w-5xl mx-auto">
  //     <Card className="p-10">
  //       <h2 className="text-2xl font-bold my-4">Login Now and Start Shopping</h2>

  //       <form className="space-y-4" onSubmit={form.handleSubmit(handleLogin)}>
       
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
     

  //             <Button className="w-full my-7 cursor-pointer" type="submit" >
  //           Login
  //         </Button>
  //         </form>

  //           </Card>
  //   </div>
  //   </main>
  <main>
    <div className="container py-16 mx-auto px-4 cursor-pointer" id="login-section ">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center max-w-7xl mx-auto">
        <div className="hidden lg:block">
          <div className="text-center space-y-6">
            <Image  className="w-full h-96 object-cover rounded-2xl shadow-lg" 
               alt=""
             src={signinimage} />
              <div className="space-y-4">
                <h2 className="text-3xl font-bold text-gray-800">FreshCart- Your One-Stop 
                  Shop for Fresh Products</h2>
                  <p className="text-lg text-gray-700">Join thousands of happy customers who 
                    trust FreshCart for their daily grocery needs</p>
                    <div className="flex items-center justify-center space-x-8 text-sm
                     text-gray-500">
                      <div className="flex items-center gap-2">
                              <span className=' rounded-xl'>
        <Image className='w-5' src={greenshipping}  alt="" />
        </span>
                         Free Delivery
                        </div>
                         <div className="flex items-center gap-2">
               <span className=' rounded-xl'>
        <Image className='w-4' src={greensecure}  alt="" />
        </span>
                        Secure Payment
                        </div>
                        <div className="flex items-center gap-1">
                     <span className=' rounded-xl'>
         <Image className='w-5' src={signinsupport}  alt="" /> 
        </span>
                           24/7 Support
                           </div>
                           </div>
                           </div>
                           </div>
                          </div>
                           <div className="w-full">
                            <div className="bg-white rounded-2xl shadow-xl p-8 lg:p-12">
                              <div className="text-center mb-8">
                                <div className="flex items-center justify-center mb-4">
                                  <span className="text-3xl font-bold text-green-600">Fresh
                                    <span className="text-gray-800">Cart
                                      </span>
                                      </span>
                                      </div>
                                    <h1 className="text-2xl font-bold text-gray-800 mb-2">
                                      Welcome Back!</h1>
                                      <p className="text-gray-700">
                                        Sign in to continue your 
                                        fresh shopping experience</p></div>
                                        <div className="space-y-3 mb-6">
                                          
  <button type="button"
 className="w-full flex items-center justify-center gap-3 py-3 px-4 border-2
      border-gray-200 rounded-xl hover:border-green-300 hover:bg-green-50 transition-all duration-200">

        <span className="font-medium text-gray-700 flex gap-3">
          <Image alt="" src={googleicon} />
          Continue with Google</span>
          </button>
      
    <button type="button" className="w-full flex items-center justify-center gap-3 py-3 px-4 
    border-2 border-gray-200 rounded-xl hover:border-green-300 hover:bg-green-50 
    transition-all duration-200">
     
        <span className="font-medium text-gray-700 flex gap-3">
                    <Image alt="" src={facebookicon} />

          Continue with Facebook
          </span>
          </button>
          </div>
        <div className="relative my-6">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-gray-200"></div></div>
            <div className="relative flex justify-center text-sm">
              <span className="px-4 bg-white text-gray-500 font-medium">OR CONTINUE WITH EMAIL
                </span>
                </div>
              </div>
                <form className="space-y-6" onSubmit={form.handleSubmit(handleLogin)}>
<Controller
  name="email"
  control={form.control}
  render={({ field, fieldState }) => (
    <Field data-invalid={fieldState.invalid}>
      <FieldLabel htmlFor={field.name}>
        Email Address
      </FieldLabel>

      <div className="relative">
        <Mail
          size={17}
          className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"
        />

        <Input
          {...field}
          id={field.name}
          type="email"
          placeholder="Enter your email"
          autoComplete="off"
          className="w-full h-12 pl-12 py-3 border-2 border-gray-200 rounded-lg"
        />
      </div>

      {fieldState.invalid && (
        <FieldError errors={[fieldState.error]} />
      )}
    </Field>
  )}
/>
     


                  {/* <div>
                  <label  className="block text-sm font-semibold text-gray-700 mb-2">
                    Email Address</label>
                    <div className="relative">
  <Mail
    size={17}
    className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"
  />

  <input
    className="w-full px-4 py-3 pl-12 border-2 border-gray-200 rounded-xl"
    placeholder="Enter your email"
    id="email"
    type="email"
    name="email"
  />
                   </div>
                  </div> */}
              {/* <div>
                      <div className="flex items-center justify-between mb-2">
                              <label  className="block text-sm font-semibold text-gray-700">
                                Password
                                </label>
                                <Link className="text-sm text-green-600 hover:text-green-700 
                                cursor-pointer font-medium" href="#">
                                  Forgot Password?
                                  </Link>
                                  </div>
                                  <div className="relative">
            <Lock     size={17}
    className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-600"/>
              <input id="password" className="w-full px-4 py-3 pl-12 pr-12 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-100 transition-all"
               placeholder="Enter your password" type="password" name="password" />
            
                  <button type="button" className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400
                   hover:text-gray-600">
              
                    </button>
                    </div>
                    </div> */}
                    <Controller
  name="password"
  control={form.control}
  
  render={({ field, fieldState }) => (
    <Field data-invalid={fieldState.invalid}>
      <div className="flex items-center justify-between mb-2">
        <FieldLabel htmlFor={field.name}>
          Password
        </FieldLabel>

        <Link
          className="text-sm text-green-600 hover:text-green-700 cursor-pointer font-medium"
          href="#"
        >
          Forgot Password?
        </Link>
      </div>

      <div className="relative">
        <Lock
          size={17}
          className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-600"
        />
<button
  type="button"
  onClick={() => setShowPassword(!showPassword)}
  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
>
  {showPassword ? <EyeOff /> : <Eye />}
</button>

        <Input
          {...field}
          id={field.name}
  type={showPassword ? "text" : "password"}
          
          placeholder="Enter your password"
          autoComplete="off"
          className="w-full h-12 px-4 py-3 pl-12 pr-12 border-2 border-gray-200 rounded-lg  transition-all"
        />
      </div>

      {fieldState.invalid && (
        <FieldError errors={[fieldState.error]} />
      )}
    </Field>
  )}
/>
                    <div className="flex items-center justify-between">
                      <label className="flex items-center">
                        <input className="h-4 w-4 text-primary-600 accent-primary-600 border-2
                         border-gray-300 rounded "
                          type="checkbox"  />
                          <span className="ml-3 text-sm text-gray-800">Keep me signed in</span>
                          </label>
                          </div>
                          <button type="submit" className="w-full bg-green-600 text-white py-3 
                          px-4 rounded-xl hover:bg-green-700 transition-all duration-200 
                          font-semibold text-lg shadow-lg hover:shadow-xl cursor-pointer">
                            Sign In
                            </button>
                          </form>
                          <div className="text-center mt-8 pt-6 border-t border-gray-100">
                            <p className="text-gray-800">New to FreshCart?
                              <Link className="text-green-600 hover:text-green-700 ms-2 
                              font-semibold cursor-pointer" href="/signup">
                                Create an account
                                </Link>
                              </p>
                              </div>
                              <div className="flex items-center justify-center space-x-6 mt-6 
                              text-sm text-gray-700 ">
                                <div className="flex items-center gap-1">
                                 <Lock className="text-gray-700 "
                                 size={15}
                                 />
                                   SSL Secured
                                </div>
                                <div className="flex items-center gap-1">
                            <Users className="text-gray-700 "
                                 size={15}
                                 />
                          50K+ Users
                          </div>
                          <div className="flex items-center gap-1">
                           <Star className="text-gray-700 fill-gray-600"
                           size={15} />
                              4.9 Rating
                              </div>
                              </div>
                              </div>
                              </div>
                              </div>
                              </div>
                         
  </main>
    
 
  );
}