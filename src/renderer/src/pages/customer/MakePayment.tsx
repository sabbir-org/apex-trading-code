import { action } from "@/lib/constants";
import { today } from "@/lib/utils";
import { useCustomerStore, useExtraStore, useModalStore } from "@/store";
import { zodResolver } from "@hookform/resolvers/zod";
import clsx from "clsx";
import { useForm } from "react-hook-form";
import { z } from "zod";

const schema = z.object({
  amount: z.number().min(1)
});
type FormData = z.infer<typeof schema>;

const MakePayment = ({ args }) => {
  const { customer } = args;
  const {
    handleSubmit,
    register,
    reset,
    formState: { errors }
  } = useForm<FormData>({
    resolver: zodResolver(schema)
  });

  const onSubmit = async (data: FormData) => {
    const res = await useCustomerStore
      .getState()
      .updateCustomerField(customer.id, "totalPaid", customer.totalPaid + data.amount);

    if (res.success) {
      useExtraStore.getState().addToCollection({ date: today(), amount: data.amount });
      useModalStore.getState().openModal(action.customer.paid, { customer });
    }
    reset();
    useModalStore.getState().closeModal();
  };

  return (
    <div>
      <form onSubmit={handleSubmit(onSubmit)} className={`space-y-4`}>
        <div className={`flex flex-col gap-y-2`}>
          <label htmlFor="amount">Amount</label>
          <input
            className={clsx(`h-8 rounded border px-2 outline-none`, {
              "focus:border-red-300 focus:bg-red-50/30": errors.amount,
              "focus:border-blue-300 focus:bg-blue-50/30": !errors.amount
            })}
            type="text"
            placeholder="amount"
            {...register("amount", { valueAsNumber: true })}
          />
        </div>

        <button
          type="submit"
          className={`h-8 w-full rounded border border-blue-400 text-blue-600 outline-none`}
        >
          pay
        </button>
      </form>
    </div>
  );
};

export default MakePayment;
