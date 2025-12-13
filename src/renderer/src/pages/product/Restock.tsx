import { Input } from "@/components";
import { useModalStore, useProductStore } from "@/store";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";

const schema = z.object({
  quantity: z.number(),
  rate: z.number()
});

type FormData = z.infer<typeof schema>;

const Restock = ({ args }) => {
  const { restock } = useProductStore();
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
      id: args.productId,
      quantity: data.quantity,
      rate: data.rate
    };
    restock(postData);
    reset();
    useModalStore.getState().closeModal();
  };

  return (
    <div>
      <form onSubmit={handleSubmit(onSubmit)} className={`space-y-4`}>
        <Input
          label="Quantity"
          error={!!errors.quantity}
          type="text"
          placeholder="quantity"
          {...register("quantity", { valueAsNumber: true })}
        />

        <Input
          label="Rate"
          error={!!errors.rate}
          type="text"
          placeholder="rate"
          {...register("rate", { valueAsNumber: true })}
        />

        <button
          type="submit"
          className={`h-8 w-full rounded border border-blue-300 text-blue-600 dark:border-zinc-700 dark:text-blue-400`}
        >
          update
        </button>
      </form>
    </div>
  );
};

export default Restock;
