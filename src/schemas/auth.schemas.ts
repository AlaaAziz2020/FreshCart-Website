import * as z from "zod";

export const registerSchema = z.object({
  name: z
    .string()
    .nonempty("Name Required")
    .min(6, "min is 6 Chars")
    .max(20, "max is 20 Chars"),

  email: z
    .string()
    .nonempty("Email Is Required")
    .email("Email is not Valid"),

  password: z
    .string()
    .nonempty("Password Is Required")
    .min(7, "min is 7 chars"),

  rePassword: z
    .string()
    .nonempty("Re-Password Is Required")
    .min(7, "min is 7 chars"),

  phone: z
    .string()
    .nonempty("Phone is Required")
    .regex(/^01[0125][0-9]{8}$/),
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
