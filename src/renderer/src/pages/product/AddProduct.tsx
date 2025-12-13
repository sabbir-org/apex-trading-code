import { Input } from "@/components";
import { useProductStore } from "@/store";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { v4 } from "uuid";
import { z } from "zod";

const schema = z.object({
  name: z.string().min(1),
  category: z.string().min(1),
  brand: z.string().min(1),
  size: z.string(),
  unit: z.string().min(1)
});

type FormData = z.infer<typeof schema>;

const AddProduct = () => {
  const {
    handleSubmit,
    register,
    reset,
    formState: { errors }
  } = useForm<FormData>({
    resolver: zodResolver(schema)
  });

  const onSubmit = (data: FormData) => {
    const postData = {
      id: v4(),
      name: data.name,
      category: data.category,
      brand: data.brand,
      stock: 0,
      cost: 0,
      size: data.size || "",
      unit: data.unit,
      rate: 0,
      quantity: 0
    };
    useProductStore.getState().updateProduct(postData);
    // console.log(postData)
    reset();
  };

  return (
    <>
      <p className={`font-medium text-gray-800 dark:text-zinc-400`}>Add New Product</p>
      <form onSubmit={handleSubmit(onSubmit)} className={`mt-6 space-y-4`}>
        <Input
          label="Product Name"
          type="text"
          error={!!errors.name}
          placeholder="product name"
          {...register("name")}
        />

        <Input
          label="Category"
          type="text"
          error={!!errors.category}
          placeholder="product category"
          {...register("category")}
        />

        <Input
          label="Brand"
          type="text"
          error={!!errors.brand}
          placeholder="product brand"
          {...register("brand")}
        />

        <Input
          label="Size"
          type="text"
          error={!!errors.size}
          placeholder="product size"
          {...register("size")}
        />

        <Input
          label="Unit"
          error={!!errors.unit}
          type="text"
          placeholder="size unit"
          {...register("unit")}
        />

        <button
          type="submit"
          className={`h-8 w-full rounded border border-blue-300 text-blue-600 dark:border-zinc-700 dark:text-blue-400`}
        >
          Add product
        </button>
      </form>
    </>
  );
};
export default AddProduct;
