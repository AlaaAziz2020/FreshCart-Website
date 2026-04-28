"use client";
import React from "react";
import { useForm, Controller } from "react-hook-form";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {registerSchema, registerTypeSchema} from "@/schemas/auth.schemas"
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
import { registerUser } from "@/services/auth.services";
import { useRouter } from "next/navigation";
import { toast } from "sonner";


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
    <main className="mt-30">
   <div className="max-w-5xl mx-auto">
      <Card className="p-10">
        <h2 className="text-2xl font-bold my-4">Register Now and Start Shopping</h2>

        <form className="space-y-4" onSubmit={form.handleSubmit(handleRegister)}>
          <Controller
            name="name"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}> 
                <FieldLabel htmlFor={field.name}>Name</FieldLabel>
                <Input
                  {...field}
                  id={field.name}
                  type="text"
                  aria-invalid={fieldState.invalid}
                  placeholder="Enter Name"
                  autoComplete="off"
                />
         
                {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                )}
              </Field>
            )}
          />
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
                       <Controller
            name="rePassword"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}> 
                <FieldLabel htmlFor={field.name}>Confirm Password</FieldLabel>
                <Input
                  {...field}
                  id={field.name}
                  type="password"
                  aria-invalid={fieldState.invalid}
                  placeholder="Enter Your Confirm Password"
                  autoComplete="off"
                />
         
                {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                )}
              </Field>
            )}
          />
                             <Controller
            name="phone"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}> 
                <FieldLabel htmlFor={field.name}>Phone</FieldLabel>
                <Input
                  {...field}
                  id={field.name}
                  type="text"
                  aria-invalid={fieldState.invalid}
                  placeholder="Enter Your Phone Number"
                  autoComplete="off"
                />
         
                {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                )}
              </Field>
            )}
          />
              <Button className="w-full my-7 cursor-pointer" type="submit" >
            Register
          </Button>
          </form>


      

      
      </Card>
    </div>
    </main>
 
  );
}