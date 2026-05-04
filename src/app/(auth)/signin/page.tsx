"use client";
import React from "react";
import { useForm, Controller } from "react-hook-form";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {loginSchema, loginTypeSchema,checkoutSchema,checkoutTypeSchema} from "@/schemas/auth.schemas"
import {zodResolver} from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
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


export default function SignIn() {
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
    <main className="mt-30">
   <div className="max-w-5xl mx-auto">
      <Card className="p-10">
        <h2 className="text-2xl font-bold my-4">Login Now and Start Shopping</h2>

        <form className="space-y-4" onSubmit={form.handleSubmit(handleLogin)}>
       
             <Controller
            name="email"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}> 
                <FieldLabel htmlFor={field.name}>Email</FieldLabel>
                <Input
                  {...field}
                  id={field.name}
                  type="email"
                  aria-invalid={fieldState.invalid}
                  placeholder="Enter Your Email"
                  autoComplete="off"
                />
         
                {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                )}
              </Field>
            )}
          />
                 <Controller
            name="password"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}> 
                <FieldLabel htmlFor={field.name}>Password</FieldLabel>
                <Input
                  {...field}
                  id={field.name}
                  type="password"
                  aria-invalid={fieldState.invalid}
                  placeholder="Enter Your Password"
                  autoComplete="off"
                />
         
                {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                )}
              </Field>
            )}
          />
     

              <Button className="w-full my-7 cursor-pointer" type="submit" >
            Login
          </Button>
          </form>

            </Card>
    </div>
    </main>
 
  );
}