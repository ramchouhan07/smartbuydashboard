
import * as React from "react"
import { zodResolver } from "@hookform/resolvers/zod"
import { Controller, useForm } from "react-hook-form"
import { toast } from "sonner"
import * as z from "zod"
import { useState } from "react"

import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupText,
  InputGroupTextarea,
} from "@/components/ui/input-group"
import ShopImageForm from "./shop-image-from"
import axios from "axios"

const formSchema = z.object({
  title: z
    .string()
    .min(5, "Shop name must be at least 5 characters.")
    .max(32, "Shop name must be at most 32 characters."),
  category: z
    .string()
    .min(2, "Category must be at least 2 characters.")
    .max(32, "Category must be at most 32 characters."),
  address: z
    .string()
    .min(5, "Address must be at least 5 characters.")
    .max(100, "Address must be at most 100 characters."),
  city: z
    .string()
    .min(2, "City must be at least 2 characters.")
    .max(32, "City must be at most 32 characters."),
  pincode: z
    .string()
    .min(3, "Pin code must be at least 3 characters.")
    .max(10, "Pin code must be at most 10 characters."),
  description: z
    .string()
    .min(20, "Description must be at least 20 characters.")
    .max(1000, "Description must be at most 100 characters."),
})
export default function Addshop() {

  const [imageData, setImageData]  =  useState({})
 
  const form = useForm({
    resolver: zodResolver(formSchema),
    defaultValues: {
      title: "",
      category: "",
      address: "",
      city: "",
      pincode: "",
      description: "",
      shopImage: imageData.shopImage || "",
        opentime: imageData.opentime || "",
        closetime: imageData.closetime || "",
    },
  })

 const generateDescription = () => {
    const title = form.getValues("title");
    const category = form.getValues("category");
    return `Discover everything you need at ${title}, your go-to destination for ${category} and more. From daily essentials to lifestyle upgrades, explore quality products designed for comfort, style, and convenience. Affordable, reliable, and trendy options that make your shopping experience better, easier, and more enjoyable every day.`;
  }


const PORT = import.meta.env.BACKEND_URL || "http://localhost:8000"


 
  
  function onSubmit(data) {
  const finalData = new FormData();

  // text fields
  Object.keys(data).forEach((key) => {
    finalData.append(key, data[key]);
  });

  // image + time fields (child se)
  finalData.append("shopImage", imageData.get("shopImage"));
  finalData.append("openTime", imageData.get("opentime"));
  finalData.append("closeTime", imageData.get("closetime"));

  sendFormData(finalData); 
}

  

 const sendFormData = async (finalData)=>{
    try {
      
      const response = await axios.post(`${PORT}/api/v1/shops/createshop`, finalData)
      console.log("Form data submitted successfully:", response.data)
      alert("Shop added successfully!")
      toast.success("Shop added successfully!")
      AlertActionExample();
    } catch (error) {
      console.error("Error submitting form data:", error)
      toast.error("Failed to submit form data. Please try again.")
    }
  }
 

  return (
 <div className="flex">
     <Card className="w-2xl m-4 sm:max-w-md ">
      <CardHeader>
        <CardTitle>Add New Shop</CardTitle>
        <CardDescription>
          Create a new shop by filling in the required information.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form id="form-rhf-demo" onSubmit={form.handleSubmit(onSubmit)}>
          <FieldGroup>
            <Controller
              name="title"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="form-rhf-demo-title">
                    Shop Name
                  </FieldLabel>
                  <Input
                    {...field}
                    id="form-rhf-demo-title"
                    aria-invalid={fieldState.invalid}
                    placeholder="Enter shop name"
                    autoComplete="off"
                  />
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />




                  <Controller
              name="category"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="form-rhf-demo-category">
                   Category
                  </FieldLabel>
                 <Select
                   onValueChange={field.onChange}   
        defaultValue={field.value}    
        >
      <SelectTrigger className="w-full max-w-48">
        <SelectValue placeholder="Select a fruit" />
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          <SelectLabel>category</SelectLabel>
          <SelectItem value="Grocery">Grocery</SelectItem>
          <SelectItem value="Clothing">Clothing</SelectItem>
          <SelectItem value="Electronics">Electronics</SelectItem>
          <SelectItem value="Home & Garden">Home & Garden</SelectItem>
          <SelectItem value="Sports">Sports</SelectItem>
        </SelectGroup>
      </SelectContent>
    </Select>
                </Field>
              )}
            />

  <Controller
              name="address"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="form-rhf-demo-address">
                    Address
                  </FieldLabel>
                  <Input
                    {...field}
                    id="form-rhf-demo-address"
                    aria-invalid={fieldState.invalid}
                    placeholder="Enter shop address"
                    autoComplete="off"
                  />
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />

            <Controller
              name="description"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="form-rhf-demo-description">
                    Description
                  </FieldLabel>
                  <InputGroup>
                    <InputGroupTextarea
                      {...field}
                      id="form-rhf-demo-description"
                      placeholder="Describe your shop"
                      rows={6}
                      className="min-h-12 resize-none"
                      aria-invalid={fieldState.invalid}
                    />
                    <InputGroupAddon align="block-end">
                      <InputGroupText className="tabular-nums">
                        {field.value.length}/500 characters
                      </InputGroupText>
                      <Button type="button" variant="" onClick= {() => form.setValue("description", generateDescription())}> 
                        Generate
                      </Button>
                    </InputGroupAddon>
                  </InputGroup>
                  <FieldDescription>
                    Provide a brief description of your shop.
                  </FieldDescription>
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />

<div className="flex">
   <Controller
              name="city"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="form-rhf-demo-city">
                    City
                  </FieldLabel>
                  <Input
                    {...field}
                    id="form-rhf-demo-city"
                    aria-invalid={fieldState.invalid}
                    placeholder="Enter city"
                    autoComplete="off"
                  />
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
             <Controller
              name="pincode"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="form-rhf-demo-pin">
                    Pin code
                  </FieldLabel>
                  <Input
                    {...field}
                    id="form-rhf-demo-pin"
                    aria-invalid={fieldState.invalid}
                    placeholder="Enter pin code"
                    autoComplete="off"
                  />
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />



</div>
 <CardFooter>
        <Field orientation="horizontal">
          <Button type="button" variant="outline" onClick={() => form.reset()}>
            Reset
          </Button>
          <Button type="submit" form="form-rhf-demo">
            Submit
          </Button>
        </Field>
      </CardFooter>

          </FieldGroup>
        </form>
      </CardContent>
    
    </Card>
    <ShopImageForm  sendDataToParent = {setImageData}/>
 </div>
  )
}















import {
  Alert,
  AlertAction,
  AlertDescription,
  AlertTitle,
} from "@/components/ui/alert"


export function AlertActionExample() {
  return (
    <Alert className="max-w-md">
      <AlertTitle>Dark mode is now available</AlertTitle>
      <AlertDescription>
        Enable it under your profile settings to get started.
      </AlertDescription>
      <AlertAction>
        <Button size="xs" variant="default">
          Enable
        </Button>
      </AlertAction>
    </Alert>
  )
}
