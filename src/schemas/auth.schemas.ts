import * as z from "zod";

export const registerSchema = z.object({
  name: z
    .string()
    .nonempty("*Please enter your name")
    .min(6, "min is 6 Chars")
    .max(20, "max is 20 Chars"),

  email: z
    .string()
    .nonempty("*Please enter your email")
    .email("*Invalid email address"),

  password: z
    .string()
    .nonempty("*Please enter your password")
    .min(7, "min is 7 chars"),

  rePassword: z
    .string()
    .nonempty("*Please confirm your password")
    .min(7, "min is 7 chars"),
terms: z.boolean().refine((val) => val === true, {
  message: "*You must accept the terms and conditions",
  
}),
  phone: z
    .string()
    .nonempty("*Please enter your phone number")
  .regex(/^01[0125][0-9]{8}$/, "*Only Egyptian phone numbers are allowed"),
}).refine((data) => data.password === data.rePassword, {
  path: ["rePassword"],
  message: "Passwords Not Match",
});


export type registerTypeSchema = z.infer<typeof registerSchema>;

export const loginSchema = z.object({


  email: z
    .string()
    .nonempty("Email Is Required")
    .email("Email is not Valid"),

  password: z
    .string()
    .nonempty("Password Is Required")
    .min(7, "min is 7 chars"),
}).refine((data) => data.password , {
  message: "Passwords Not Match",
});



export type loginTypeSchema = z.infer<typeof loginSchema>;



export const checkoutSchema = z.object({
  shippingAddress: z.object({
    details: z
      .string()
      .nonempty("Details is required"),

    phone: z
      .string()
      .nonempty("Phone is required")
      .regex(/^01[0125][0-9]{8}$/, "Phone not valid"),

    city: z
      .string()
      .nonempty("City is required"),

    postalCode: z
      .string()
      .nonempty("Postal Code is required"),
  }),
});



export type checkoutTypeSchema = z.infer<typeof checkoutSchema>;
