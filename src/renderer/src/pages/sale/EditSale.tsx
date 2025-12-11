import { bdt } from "@/lib/utils";
import { useCustomerStore } from "@/store";
import { zodResolver } from "@hookform/resolvers/zod";
import { TCustomer } from "@shared/models";
import clsx from "clsx";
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
        <div className={`flex flex-col gap-y-2`}>
          <label htmlFor="address">Bill Amount</label>
          <input
            className={clsx(`h-8 rounded border px-2 outline-none`, {
              "focus:border-red-300 focus:bg-red-50/30": errors.totalPurchase,
              "focus:border-blue-300 focus:bg-blue-50/30": !errors.totalPurchase
            })}
            type="text"
            placeholder={bdt(customer.totalPurchase)}
            onChange={(e) => {
              const value = e.target.value === "" ? 0 : Number(e.target.value);
              setValue("totalPurchase", value);
            }}
          />
        </div>
        <div className={`flex flex-col gap-y-2`}>
          <label htmlFor="address">Paid</label>
          <input
            className={clsx(`h-8 rounded border px-2 outline-none`, {
              "focus:border-red-300 focus:bg-red-50/30": errors.totalPaid,
              "focus:border-blue-300 focus:bg-blue-50/30": !errors.totalPaid
            })}
            type="text"
            placeholder={bdt(customer.totalPaid)}
            onChange={(e) => {
              const value = e.target.value === "" ? 0 : Number(e.target.value);
              setValue("totalPaid", value);
            }}
          />
        </div>

        <button type="submit" className={`h-8 w-full rounded border border-blue-300 text-blue-600`}>
          Confirm
        </button>
      </form>
    </>
  );
};

export default EditSale;
