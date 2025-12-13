import { Input } from "@/components";
import { useSupplierStore } from "@/store";
import { zodResolver } from "@hookform/resolvers/zod";
import { TSupplier } from "@shared/models";
import { useForm } from "react-hook-form";
import { v4 } from "uuid";
import { z } from "zod";

const schema = z.object({
  name: z.string().min(2, "Name is too short"),
  address: z.string(),
  phone: z.string(),
  identifier: z.string()
});

type FormData = z.infer<typeof schema>;

const AddSupplier = () => {
  const {
    handleSubmit,
    register,
    reset,
    formState: { errors }
  } = useForm<FormData>({
    resolver: zodResolver(schema)
  });

  const { updateSupplier } = useSupplierStore();

  const onSubmit = (data: FormData) => {
    console.log("added");
    const postData: TSupplier = {
      id: v4(),
      name: data.name,
      address: data.address,
      phone: data.phone,
      identifier: data.identifier,
      totalSale: 0,
      totalPaid: 0,
      lastSale: ""
    };
    updateSupplier(postData);
    reset();
  };

  return (
    <div>
      <p className={`font-medium text-gray-800 dark:text-zinc-400`}>Add Supplier</p>
      <form onSubmit={handleSubmit(onSubmit)} className={`mt-6 space-y-4`}>
        <Input
          label="Supplier Name"
          error={!!errors.name}
          type="text"
          placeholder="Enter customer name"
          {...register("name")}
        />

        <Input
          label="Contact"
          error={!!errors.phone}
          type="text"
          placeholder="Enter phone number"
          {...register("phone")}
        />

        <Input
          label="Address"
          error={!!errors.address}
          type="text"
          placeholder="Enter address"
          {...register("address")}
        />

        <Input
          label="Identifier"
          error={!!errors.identifier}
          type="text"
          placeholder="Enter identifier"
          {...register("identifier")}
        />

        <button
          type="submit"
          className={`h-8 w-full rounded border border-blue-300 text-blue-600 dark:border-zinc-700 dark:text-blue-400`}
        >
          Add supplier
        </button>
      </form>
    </div>
  );
};
export default AddSupplier;
