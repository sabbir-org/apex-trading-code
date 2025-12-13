import { Input, Option, Subtitle, Title } from "@/components";
import { monthOptions } from "@/lib/constants";
import { bdt, today } from "@/lib/utils";
import {
  useCustomerStore,
  useExtraStore,
  useProductStore,
  usePurchaseStore,
  useSaleStore,
  useSupplierStore
} from "@/store";
import { zodResolver } from "@hookform/resolvers/zod";
import { TExpense } from "@shared/models";
import { Plus } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";

const schema = z.object({
  date: z.string(),
  name: z.string().min(1),
  amount: z.number()
});

type FormData = z.infer<typeof schema>;

const Dashboard = () => {
  const { sales } = useSaleStore();
  const { purchases } = usePurchaseStore();
  const { products } = useProductStore();
  const { customers } = useCustomerStore();
  const { suppliers } = useSupplierStore();
  const { getTodayExpense, updateExpense, getExpenseForMonth, getTodayCollection } =
    useExtraStore();
  const [expenseMonth, setExpenseMonth] = useState(new Date().getMonth());

  const {
    handleSubmit,
    register,
    reset,
    formState: { errors }
  } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: {
      date: today()
    }
  });

  const todaySales = sales.filter((sale) => sale.billingDate === today());
  const todayAllProducts = todaySales.map((sale) => sale.products).flat();

  const memoToday = purchases.filter((purchase) => purchase.billingDate === today());

  const todayData = [
    {
      name: "Sale Today",
      value: todaySales.reduce((acc, curr) => acc + curr.billAmount, 0)
    },
    {
      name: "Total Collection Today",
      value: getTodayCollection().amount
    },
    {
      name: "Profit Today",
      value: todayAllProducts.reduce(
        (acc, curr) => acc + (curr.rate - curr.buyRate) * curr.quantity,
        0
      )
    },
    {
      name: "Purchase Today",
      value: memoToday.reduce((acc, curr) => acc + curr.billAmount, 0)
    },
    {
      name: "Expense Today",
      value: getTodayExpense()?.reduce((acc, curr) => acc + curr.amount, 0)
    }
  ];

  const allTimeData = [
    {
      name: "Total Stock Value",
      value: products.reduce((acc, curr) => acc + curr.quantity * curr.rate, 0)
    },
    {
      name: "Total Customer Due",
      value: customers.reduce((acc, curr) => acc + curr.totalPurchase - curr.totalPaid, 0)
    },
    {
      name: "Total Supplier Payment",
      value: suppliers.reduce((acc, curr) => acc + curr.totalPaid, 0)
    },
    {
      name: "Total Supplier Due",
      value: suppliers.reduce((acc, curr) => acc + curr.totalSale - curr.totalPaid, 0)
    }
  ];

  const handleExpense = (data: TExpense) => {
    updateExpense(data);
    reset();
  };

  return (
    <>
      <div className={`mt-2 mb-8`}>
        <Title>Dashboard</Title>
        <Subtitle>sale, purchase, stock and statistics</Subtitle>
      </div>
      <div className={`grid h-[600px] grid-cols-3 gap-x-3`}>
        <div /**
        |--------------------------------------------------
        | total today
        |--------------------------------------------------
        */
          className={`space-y-3`}
        >
          {todayData.map((data, index) => {
            return (
              <div
                key={index}
                className={`space-y-4 rounded border bg-white p-4 shadow shadow-gray-100 dark:bg-zinc-800 dark:shadow-none`}
              >
                <h2 className={`font-medium text-gray-600 dark:text-gray-400`}>{data.name}</h2>
                <h2 className={`text-3xl font-medium text-blue-700 dark:text-zinc-200`}>
                  {bdt(data.value)}
                </h2>
              </div>
            );
          })}
        </div>

        <div /**
        |--------------------------------------------------
        | total all time
        |--------------------------------------------------
        */
          className={`space-y-3`}
        >
          {allTimeData.map((data, index) => {
            return (
              <div
                key={index}
                className={`space-y-4 rounded border bg-white p-4 shadow shadow-gray-100 dark:bg-zinc-800 dark:shadow-none`}
              >
                <h2 className={`font-medium text-gray-600 dark:text-gray-400`}>{data.name}</h2>
                <h2 className={`text-3xl font-medium text-blue-700 dark:text-zinc-200`}>
                  {bdt(data.value)}
                </h2>
              </div>
            );
          })}

          <div
            className={`relative space-y-4 rounded border p-4 shadow shadow-gray-100 dark:bg-zinc-800 dark:shadow-none`}
          >
            <span className={`mr-1 font-medium text-gray-600 dark:text-gray-400`}>Expense</span>
            <Option state={expenseMonth} options={monthOptions} setState={setExpenseMonth} />
            <h2 className={`text-3xl font-medium text-blue-700 dark:text-zinc-200`}>
              {bdt(getExpenseForMonth(expenseMonth).reduce((acc, curr) => acc + curr.amount, 0))}
            </h2>
          </div>
        </div>

        <div
          /**
        |--------------------------------------------------
        | expense form
        |--------------------------------------------------
        */ className={`flex flex-col justify-between overflow-y-auto rounded border p-4 shadow shadow-gray-100 dark:bg-zinc-800 dark:shadow-none`}
        >
          <div className={`flex flex-col overflow-y-auto`}>
            <span className={`font-medium text-gray-600 dark:text-gray-400`}>Daily Expense</span>
            <form
              onSubmit={handleSubmit(handleExpense)}
              className={`mt-2 flex justify-between gap-x-2`}
            >
              <Input
                type="text"
                error={!!errors.name}
                className={`w-full`}
                // className={clsx(
                //   `h-8 w-[40%] rounded border bg-white px-2 outline-none dark:bg-zinc-800`,
                //   {
                //     "focus:border-red-300 focus:bg-red-50/30 dark:focus:border-red-900":
                //       errors.name,
                //     "focus:border-blue-300 focus:bg-blue-50/30 focus:dark:border-blue-300/40":
                //       !errors.name
                //   }
                // )}
                placeholder="enter expense"
                {...register("name")}
              />
              <Input
                type="text"
                error={!!errors.amount}
                className={`w-full`}
                // className={clsx(
                //   `h-8 w-[40%] rounded border bg-white px-2 outline-none dark:bg-zinc-800`,
                //   {
                //     "focus:border-red-300 focus:bg-red-50/30 dark:focus:border-red-900":
                //       errors.amount,
                //     "focus:border-blue-300 focus:bg-blue-50/30 focus:dark:border-blue-300/40":
                //       !errors.amount
                //   }
                // )}
                placeholder="enter amount"
                {...register("amount", { valueAsNumber: true })}
              />
              <button
                type="submit"
                className={`h-8 w-[70px] cursor-pointer rounded border border-blue-400 outline-none dark:border-zinc-700`}
              >
                <Plus className={`mx-auto h-5 w-5 text-blue-600 dark:text-blue-400`}></Plus>
              </button>
            </form>

            <p className={`mt-2 text-sm text-gray-400`}>Expense List</p>

            <div
              className={`mt-2 flex h-8 items-center justify-between rounded-t border border-b-0 px-2 font-medium`}
            >
              <p>Name</p>
              <p>Amount</p>
            </div>

            <div className={`overflow-y-auto rounded-b border border-t-0`}>
              {getTodayExpense()?.map((exp, indx) => {
                return (
                  <div key={indx} className={`flex h-8 items-center justify-between border-t px-2`}>
                    <p>{exp.name.slice(0, 1).toUpperCase() + exp.name.slice(1)}</p>
                    <p>{exp.amount}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Dashboard;
