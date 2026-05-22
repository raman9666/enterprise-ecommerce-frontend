import { z } from "zod";

export const productSchema = z.object({
  name: z.string().min(1, "Product name is required"),

  description: z.string().min(1, "Description is required"),

  price: z.string().min(1, "Price is required"),

  stock: z.string().min(1, "Stock is required"),

  category: z.string().min(1, "Category is required"),

  imageUrl: z
    .string()
    .min(1, "Image URL is required")
    .url("Enter valid image URL"),
});

export type ProductFormData = z.infer<typeof productSchema>;