import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import toast from "react-hot-toast";

import Button from "../common/Button";
import Input from "../common/Input";

import {
  productSchema,
  type ProductFormData,
} from "../../validations/productValidation";

type ProductFormProps = {
  selectedProduct?: ProductFormData | null;
  onClearSelectedProduct?: () => void;
};

const ProductForm = ({
  selectedProduct,
  onClearSelectedProduct,
}: ProductFormProps) => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ProductFormData>({
    resolver: zodResolver(productSchema),
  });

  useEffect(() => {
    if (selectedProduct) {
      reset(selectedProduct);
    }
  }, [selectedProduct, reset]);

  const onSubmit = (_data: ProductFormData) => {
   // console.log("Product Data:", data);

    if (selectedProduct) {
      toast.success("Product updated successfully");
    } else {
      toast.success("Product saved successfully");
    };

    reset();

    onClearSelectedProduct?.();
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="bg-white dark:bg-slate-900 rounded-2xl shadow-sm border dark:border-slate-700 p-6 space-y-4"
    >
      <Input
        label="Product Name"
        placeholder="Enter product name"
        registration={register("name")}
        error={errors.name?.message}
      />

      <Input
        label="Description"
        placeholder="Enter product description"
        registration={register("description")}
        error={errors.description?.message}
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Input
          label="Price"
          type="number"
          placeholder="Price"
          registration={register("price")}
          error={errors.price?.message}
        />

        <Input
          label="Stock"
          type="number"
          placeholder="Stock"
          registration={register("stock")}
          error={errors.stock?.message}
        />

        <Input
          label="Category"
          placeholder="Category"
          registration={register("category")}
          error={errors.category?.message}
        />
      </div>

      <Input
        label="Image URL"
        placeholder="Enter image URL"
        registration={register("imageUrl")}
        error={errors.imageUrl?.message}
      />

      <div className="flex gap-3">
        <Button
          title={selectedProduct ? "Update Product" : "Save Product"}
        />

        {selectedProduct && (
          <Button
            title="Cancel Edit"
            type="button"
            className="bg-gray-500 hover:bg-gray-600"
            onClick={() => {
              reset();
              onClearSelectedProduct?.();
            }}
          />
        )}
      </div>
    </form>
  );
};

export default ProductForm;