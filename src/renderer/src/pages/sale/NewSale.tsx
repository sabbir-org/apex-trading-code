import { Options, Subtitle, Title } from "@/components";
import { DatePicker } from "@/components/ui/datePicker";
import { action, paymentOptions } from "@/lib/constants";

import { htmlToPdf } from "@/lib/htmlToPdf";
import { today } from "@/lib/utils";
import {
  useCustomerStore,
  useModalStore,
  useProductStore,
  useSaleStore,
  useToastStore
} from "@/store";
import { zodResolver } from "@hookform/resolvers/zod";
import { TSale } from "@shared/models";
import clsx from "clsx";
import { useEffect, useRef } from "react";
import { useForm } from "react-hook-form";
import { v4 } from "uuid";
import { z } from "zod";
import Invoice from "./Invoice";

const schema = z.object({
  serial: z.string(),
  poNum: z.string(),
  chalanNum: z.string(),
  products: z.array(z.any()).nonempty("Products cannot be empty"),
  customer: z.any(),
  desc: z.string(),
  billingDate: z.string(),
  paymentOption: z.array(z.any()),
  paid: z.number(),
  billAmount: z.number()
});

type FormData = z.infer<typeof schema>;

const NewSale = () => {
  const {
    handleSubmit,
    register,
    watch,
    setValue,
    reset,
    formState: { errors }
  } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: {
      billingDate: today(),
      billAmount: 0,
      paid: 0,
      products: [],
      paymentOption: []
    }
  });

  const { openModal } = useModalStore();
  const { customers } = useCustomerStore();
  const { products } = useProductStore();
  const { updateSale } = useSaleStore();
  const pdfRef = useRef<HTMLDivElement | null>(null);
  const formData = watch();

  const billAmount =
    formData.products?.reduce((acc, curr) => acc + curr.rate * curr.quantity, 0) || 0;

  /**
   * for regular customer bill amount reset to 0
   * for retail paid = billAmount
   */
  useEffect(() => {
    setValue("paid", formData.customer ? 0 : billAmount);
  }, [formData.products, formData.customer]);

  useEffect(() => {
    for (const key in errors) {
      useToastStore.getState().toast("error", errors[key]?.message, "info");
    }
  }, [errors]);

  const onSubmit = async (data: FormData) => {
    const postData: TSale = {
      // customized data
      id: v4(),
      address: data.customer?.address || "",
      billNum: data.customer ? `${data.serial}-${data.customer.name.toLowerCase()}` : "RTL",
      billAmount,
      customerId: data.customer?.id || "",
      // form data
      billingDate: data.billingDate,
      products: data.products,
      paid: data.paid,
      paymentOption: data.paymentOption,
      chalanNum: data.chalanNum,
      poNum: data.poNum,
      desc: data.desc || data.customer ? "regular sale" : "retail sale"
    };

    if (!data.customer && data.paymentOption.length === 0) {
      useToastStore.getState().toast("txn", "Select payment option", "info");
      return;
    }

    if (data.customer && !data.serial) {
      useToastStore.getState().toast("srl", "Must provide bill no.", "info");
      return;
    }

    // console.log(postData);
    // return;
    const res = await updateSale(postData);
    if (res.success) {
      openModal(action.common.shortinv, {
        saleData: postData,
        ignoreBlurClose: true,
        actionFunction: printPdfHandler
      });
    }
  };

  const printPdfHandler = () => {
    const { customer, serial } = formData;
    const name = customer
      ? `${serial}-${customer.name.toLowerCase()}-${customer.identifier.toLowerCase()}`
      : "retail";
    reset();
    htmlToPdf(name, pdfRef);
  };

  return (
    <div className={`flex gap-x-2`}>
      <div className={`w-[40%]`}>
        <div className={`mt-2 mb-8`}>
          <Title>New Sale</Title>
          <Subtitle>create new bill</Subtitle>
        </div>
        <form onSubmit={handleSubmit(onSubmit)} className={`space-y-2`}>
          <div className={`flex flex-col gap-y-2`}>
            <label htmlFor="serial">
              Bill number{" "}
              {formData.customer && (
                <span className={`font-bold text-blue-600 dark:text-blue-400`}>*</span>
              )}
            </label>
            <input
              className={clsx(`h-8 rounded border px-2 outline-none dark:bg-zinc-800/100`, {
                "focus:border-red-300 focus:bg-red-50/30 focus:dark:border-red-800": errors.serial,
                "focus:border-blue-300 focus:bg-blue-50/30 focus:dark:border-blue-800 focus:dark:bg-zinc-800/20":
                  !errors.serial
              })}
              type="text"
              placeholder="custom bill number"
              {...register("serial")}
            />
          </div>
          <div className={`flex flex-col gap-y-2`}>
            <label htmlFor="poNum">PO Number</label>
            <input
              className={clsx(`h-8 rounded border px-2 outline-none dark:bg-zinc-800/100`, {
                "focus:border-red-300 focus:bg-red-50/30 focus:dark:border-red-800": errors.poNum,
                "focus:border-blue-300 focus:bg-blue-50/30 focus:dark:border-blue-800 focus:dark:bg-zinc-800/20":
                  !errors.poNum
              })}
              type="text"
              placeholder="enter PO number"
              {...register("poNum")}
            />
          </div>
          <div className={`flex flex-col gap-y-2`}>
            <label htmlFor="chalanNum">Chalan Number</label>
            <input
              className={clsx(`h-8 rounded border px-2 outline-none dark:bg-zinc-800/100`, {
                "focus:border-red-300 focus:bg-red-50/30 focus:dark:border-red-800":
                  errors.chalanNum,
                "focus:border-blue-300 focus:bg-blue-50/30 focus:dark:border-blue-800 focus:dark:bg-zinc-800/20":
                  !errors.chalanNum
              })}
              type="text"
              placeholder="enter chalan number"
              {...register("chalanNum")}
            />
          </div>

          <DatePicker
            label="Billing Date"
            date={formData.billingDate}
            setValue={setValue}
          ></DatePicker>

          <div className={`flex flex-col gap-y-2`}>
            <label htmlFor="customer">Customer</label>
            <div
              className={`flex h-8 items-center rounded border px-2 hover:bg-zinc-100 dark:bg-zinc-800/100`}
              onClick={() =>
                openModal(action.common.searchuser, {
                  storedUsers: customers,
                  userType: "customer",
                  setUser: setValue
                })
              }
            >
              <p>{formData.customer?.name || "select customer"}</p>
            </div>
          </div>
          <div className={`flex flex-col gap-y-2`}>
            <label htmlFor="products">
              Products <span className={`font-bold text-blue-600 dark:text-blue-400`}>*</span>
            </label>
            <div
              className={`flex h-8 items-center rounded border px-2 hover:bg-zinc-100 dark:bg-zinc-800/100`}
              onClick={() =>
                openModal(action.sale.cart, {
                  storedItems: products,
                  setValue: setValue
                })
              }
            >
              <p>{"select products"}</p>
            </div>
          </div>

          <div className={`flex flex-col gap-y-2`}>
            <label htmlFor="paymentOption">
              Payment Option{" "}
              {!formData.customer && (
                <span className={`font-bold text-blue-600 dark:text-blue-400`}>*</span>
              )}
            </label>
            <Options
              placeholder="payment options"
              options={paymentOptions}
              selectedOptions={formData.paymentOption}
              setSelectedOptions={setValue}
              label={"paymentOption"}
            ></Options>
          </div>

          <div className={`flex flex-col gap-y-2`}>
            <label htmlFor="paid">Paid</label>
            <input
              className={clsx(
                `h-8 rounded border px-2 outline-none disabled:bg-zinc-100 dark:bg-zinc-800/100 disabled:dark:bg-zinc-900`,
                {
                  "focus:border-red-300 focus:bg-red-50/30 focus:dark:border-red-800": errors.paid,
                  "focus:border-blue-300 focus:bg-blue-50/30 focus:dark:border-blue-800 focus:dark:bg-zinc-800/20":
                    !errors.paid
                }
              )}
              type="text"
              placeholder={formData.paid.toString()}
              disabled={!formData.customer}
              // value={formData.paid === 0 ? "" : formData.paid}
              onChange={(e) => {
                const value = e.target.value === "" ? 0 : Number(e.target.value);
                setValue("paid", value);
              }}
            />
          </div>

          <div className={`flex flex-col gap-y-2`}>
            <label htmlFor="desc">Remarks</label>
            <input
              className={clsx(`h-8 rounded border px-2 outline-none dark:bg-zinc-800/100`, {
                "focus:border-red-300 focus:bg-red-50/30 focus:dark:border-red-800": errors.desc,
                "focus:border-blue-300 focus:bg-blue-50/30 focus:dark:border-blue-800 focus:dark:bg-zinc-800/20":
                  !errors.desc
              })}
              type="text"
              placeholder="write remarks"
              {...register("desc")}
            />
          </div>

          <button
            type="submit"
            className={`mt-2 h-8 cursor-pointer rounded border border-blue-400 px-4 text-blue-600 dark:text-blue-400`}
          >
            Confirm Sale
          </button>
        </form>

        <ul
          className={`mt-4 ml-4 list-disc text-sm text-zinc-400 dark:text-zinc-500`} /**
      |--------------------------------------------------
      | instructions
      |--------------------------------------------------
      */
        >
          <li>By default the sale is in retail mode</li>
          <li>For retail sale bill amount is fixed and must select payment option</li>
          <li>By selecting a customer the bill switches to regular mode</li>
          <li>For regular sale must enter a bill number, but payment is optional</li>
        </ul>
      </div>

      <div className={`w-[60%]`}>
        <Invoice saleData={formData} pdfRef={pdfRef}></Invoice>
      </div>
    </div>
  );
};

export default NewSale;
