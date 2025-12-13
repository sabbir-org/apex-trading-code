import { Input } from "@/components";
import { useCustomerStore } from "@/store";
import { zodResolver } from "@hookform/resolvers/zod";
import { TCustomer } from "@shared/models";
import { useForm } from "react-hook-form";
import { v4 } from "uuid";
import { z } from "zod";

const schema = z.object({
  name: z.string().nonempty("Name is required"),
  address: z.string().nonempty("Address is required"),
  phone: z.string(),
  identifier: z.string().nonempty("Identifier is required")
});

type FormData = z.infer<typeof schema>;

const AddCustomer = () => {
  const {
    handleSubmit,
    register,
    reset,
    formState: { errors }
  } = useForm<FormData>({
    resolver: zodResolver(schema)
  });

  const { updateCustomer } = useCustomerStore();

  const onSubmit = (data: FormData) => {
    const postData: TCustomer = {
      id: v4(),
      name: data.name,
      phone: data.phone,
      address: data.address || "",
      identifier: data.identifier,
      totalPurchase: 0,
      totalPaid: 0,
      lastPurchase: ""
    };

    console.log(postData);
    updateCustomer(postData);
    reset();
  };

  return (
    <div>
      <p className={`font-medium text-gray-800 dark:text-zinc-400`}>Add New Customer</p>
      <form onSubmit={handleSubmit(onSubmit)} className={`mt-6 space-y-4`}>
        <Input
          label="Full Name"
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
          Add customer
        </button>
      </form>
    </div>
  );
};
export default AddCustomer;
