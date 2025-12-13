import { Input } from "@/components";
import { bdt } from "@/lib/utils";
import { useCustomerStore } from "@/store";
import { zodResolver } from "@hookform/resolvers/zod";
import { TCustomer } from "@shared/models";
import { useForm } from "react-hook-form";
import { z } from "zod";

const schema = z.object({
  totalPurchase: z.number().min(0),
  totalPaid: z.number().min(0)
});

type FormData = z.infer<typeof schema>;

const EditSale = ({ args }) => {
  const { customer } = args;
  const {
    handleSubmit,
    register,
    reset,
    setValue,
    formState: { errors }
  } = useForm<FormData>({
    resolver: zodResolver(schema)
  });

  const onSubmit = (data: FormData) => {
    const customerData: TCustomer = { ...customer, ...data };
    useCustomerStore.getState().updateCustomer(customerData);
    reset();
  };
  return (
    <>
      <p className={`font-medium text-gray-800`}>Edit Ledger</p>
      <form onSubmit={handleSubmit(onSubmit)} className={`mt-6 space-y-4`}>
        <Input
          label="Bill Amount"
          error={!!errors.totalPurchase}
          type="text"
          placeholder={bdt(customer.totalPurchase)}
          onChange={(e) => {
            const value = e.target.value === "" ? 0 : Number(e.target.value);
            setValue("totalPurchase", value);
          }}
        />

        <Input
          label="Paid"
          error={!!errors.totalPaid}
          type="text"
          placeholder={bdt(customer.totalPaid)}
          onChange={(e) => {
            const value = e.target.value === "" ? 0 : Number(e.target.value);
            setValue("totalPaid", value);
          }}
        />

        <button
          type="submit"
          className={`h-8 w-full rounded border border-blue-300 text-blue-600 dark:border-zinc-700 dark:text-blue-400`}
        >
          Confirm
        </button>
      </form>
    </>
  );
};

export default EditSale;
