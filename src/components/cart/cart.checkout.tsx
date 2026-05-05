import React, { useContext, useState } from 'react'

import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Field, FieldGroup,FieldLabel,FieldError } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useForm, Controller } from "react-hook-form";
import {zodResolver} from "@hookform/resolvers/zod";
import { checkoutSchema, checkoutTypeSchema } from '@/schemas/auth.schemas'

import { useRouter } from 'next/navigation'
import { toast } from 'sonner'
import { ShippDataI } from '@/types/cart.type'
import { CartContext } from '@/provider/cart.provider'
import { cashCheckout } from '@/actions/cart.action'
import { Spinner } from '../ui/spinner'



export default function CartCheckout() {
const router = useRouter()
const {cartId,getCartData} = useContext(CartContext)
const [ isLoading ,setIsLoading] = useState(false)
  const form = useForm<checkoutTypeSchema>({
    resolver: zodResolver(checkoutSchema),
defaultValues: {
    shippingAddress: {
      details: "",
      phone: "",
      city: "",
      postalCode: "",
    },
  },
  });

async function handleCheckout(data: ShippDataI) {
  try {
    setIsLoading(true)
    const response = await cashCheckout(data, cartId);
    if(response.status === "success"){
            getCartData()
   console.log(response);
     toast.success(response.message)
    router.push("/products")
  
    }
 
  } catch (error) {
    console.log(error);
    toast.error((error as Error).message)
    
  } finally{
    setIsLoading(false)
  }
}
  return (
    <>
       <Dialog>
        <DialogTrigger >
          {/* <Button variant="outline">Open Dialog</Button> */}
           <Button  className= " w-84 bg-black text-white hover:bg-black/90 h-12 rounded-md cursor-pointer">
                  Proceed to Checkout
                </Button>
        </DialogTrigger>
        <DialogContent className="sm:max-w-sm">
          <DialogHeader>
            <DialogTitle>Cart Payment</DialogTitle>
            <DialogDescription>
Please fill this fom inorder to checkout
            </DialogDescription>
          </DialogHeader>
          {/* <FieldGroup>
            <Field>
              <Label htmlFor="name-1">Name</Label>
              <Input id="name-1" name="name" defaultValue="Pedro Duarte" />
            </Field>
            <Field>
              <Label htmlFor="username-1">Username</Label>
              <Input id="username-1" name="username" defaultValue="@peduarte" />
            </Field>
          </FieldGroup> */}
             <form className="space-y-4" onSubmit={form.handleSubmit(handleCheckout)}>
       
             <Controller
            name="shippingAddress.details"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}> 
                <FieldLabel htmlFor={field.name}>Details</FieldLabel>
                <Input
                  {...field}
                  id={field.name}
                  type="text"
                  aria-invalid={fieldState.invalid}
                  placeholder="Enter Details"
                  autoComplete="off"
                />
         
                {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                )}
              </Field>
            )}
          />
                 <Controller
            name="shippingAddress.phone"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}> 
                <FieldLabel htmlFor={field.name}>Phone</FieldLabel>
                <Input
                  {...field}
                  id={field.name}
                  type="tel"
                  aria-invalid={fieldState.invalid}
                  placeholder="Enter Phone"
                  autoComplete="off"
                />
         
                {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                )}
              </Field>
            )}
          />
                     <Controller
            name="shippingAddress.city"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}> 
                <FieldLabel htmlFor={field.name}>City</FieldLabel>
                <Input
                  {...field}
                  id={field.name}
                  type="text"
                  aria-invalid={fieldState.invalid}
                  placeholder="Enter City"
                  autoComplete="off"
                />
         
                {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                )}
              </Field>
            )}
          />
                      <Controller
            name="shippingAddress.postalCode"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}> 
                <FieldLabel htmlFor={field.name}>PostalCode</FieldLabel>
                <Input
                  {...field}
                  id={field.name}
                  type="text"
                  aria-invalid={fieldState.invalid}
                  placeholder="Enter PostalCode"
                  autoComplete="off"
                />
         
                {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                )}
              </Field>
            )}
          />
     

              <Button className="w-full my-7 cursor-pointer h-9" type="submit" >
                {isLoading ? <Spinner/>: "  CheckOut"}
          
          </Button>
          </form>
          {/* <DialogFooter>
            <DialogClose >
              <Button variant="outline">Cancel</Button>
            </DialogClose>
            <Button type="submit">Save changes</Button>
          </DialogFooter> */}
          <DialogFooter>
  <DialogClose>
    <Button variant="outline">Cancel</Button>
  </DialogClose>
</DialogFooter>

        </DialogContent>
    </Dialog>
    </>
  )
}
