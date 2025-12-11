import { Options, Subtitle, Title } from "@/components";
import { DatePicker } from "@/components/ui/datePicker";
import { action, paymentOptions } from "@/lib/constants";
import { htmlToPdf } from "@/lib/htmlToPdf";
import { today } from "@/lib/utils";
import {
  useModalStore,
  useProductStore,
  usePurchaseStore,
  useSupplierStore,
  useToastStore
} from "@/store";
import { zodResolver } from "@hookform/resolvers/zod";
import { TPurchase } from "@shared/models";
import clsx from "clsx";
import { useEffect, useRef } from "react";
import { useForm } from "react-hook-form";
import { v4 } from "uuid";
import { z } from "zod";
import Memo from "./Memo";

const schema = z.object({
  serial: z.string(),
  poNum: z.string(),
  chalanNum: z.string(),
  products: z.array(z.any()).nonempty("Products cannot be empty"),
  supplier: z.any(),
  desc: z.string(),
  billingDate: z.string(),
  paymentOption: z.array(z.any()),
  paid: z.number(),
  billAmount: z.number()
});

type FormData = z.infer<typeof schema>;

const NewPurchase = () => {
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
  const { suppliers } = useSupplierStore();
  const { products } = useProductStore();
  const { updatePurchase } = usePurchaseStore();
  const pdfRef = useRef<HTMLDivElement | null>(null);
  const formData = watch();

  const billAmount =
    formData.products?.reduce((acc, curr) => acc + curr.rate * curr.quantity, 0) || 0;

  useEffect(() => {
    setValue("paid", formData.supplier ? 0 : billAmount);
  }, [formData.products, formData.supplier]);

  useEffect(() => {
    for (const key in errors) {
      useToastStore.getState().toast("error", errors[key]?.message, "info");
    }
  }, [errors]);

  const onSubmit = async (data: FormData) => {
    const postData: TPurchase = {
      // customized data
      id: v4(),
      address: data.supplier?.address || "",
      billNum: data.supplier ? `${data.serial}-${data.supplier.name.toLowerCase()}` : "RTL",
      billAmount,
      supplierId: data.supplier?.id || "",
      // form data
      billingDate: data.billingDate,
      chalanNum: data.chalanNum,
      poNum: data.poNum,
      desc: data.desc || data.supplier ? "regular purchase" : "retail purchase",
      paid: data.paid,
      paymentOption: data.paymentOption,
      products: data.products
    };

    if (!data.supplier && data.paymentOption.length === 0) {
      useToastStore.getState().toast("txn", "Select payment option", "info");
      return;
    }

    if (data.supplier && !data.serial) {
      useToastStore.getState().toast("srl", "Must provide bill no.", "info");
      return;
    }

    // console.log(postData);
    // return;
    const res = await updatePurchase(postData);
    if (res.success) {
      openModal(action.common.shortmemo, {
        purchaseData: postData,
        keepFocus: true,
        actionFunction: printPdfHandler
      });
    }

    updatePurchase(postData);
  };

  const printPdfHandler = () => {
    const { supplier, serial } = formData;
    const name = supplier
      ? `${serial}-${supplier.name.toLowerCase()}-${supplier.identifier.toLowerCase()}`
      : "retail";
    reset();
    htmlToPdf(name, pdfRef);
  };

  return (
    <div className={`flex gap-x-2`}>
      <div className={`w-[40%]`}>
        <div className={`mt-2 mb-8`}>
          <Title>New Purchase</Title>
          <Subtitle>create new purchase</Subtitle>
        </div>
        <form onSubmit={handleSubmit(onSubmit)} className={`space-y-2`}>
          <div className={`flex flex-col gap-y-2`}>
            <label htmlFor="serial">
              Bill Number{" "}
              {formData.supplier && <span className={`font-bold text-blue-600`}>*</span>}
            </label>
            <input
              className={clsx(`h-8 rounded border px-2 outline-none`, {
                "focus:border-red-300 focus:bg-red-50/30": errors.serial,
                "focus:border-blue-300 focus:bg-blue-50/30": !errors.serial
              })}
              type="text"
              placeholder="custom bill number"
              {...register("serial")}
            />
          </div>
          <div className={`flex flex-col gap-y-2`}>
            <label htmlFor="poNum">PO Number</label>
            <input
              className={clsx(`h-8 rounded border px-2 outline-none`, {
                "focus:border-red-300 focus:bg-red-50/30": errors.poNum,
                "focus:border-blue-300 focus:bg-blue-50/30": !errors.poNum
              })}
              type="text"
              placeholder="enter PO number"
              {...register("poNum")}
            />
          </div>
          <div className={`flex flex-col gap-y-2`}>
            <label htmlFor="chalanNum">Chalan Number</label>
            <input
              className={clsx(`h-8 rounded border px-2 outline-none`, {
                "focus:border-red-300 focus:bg-red-50/30": errors.chalanNum,
                "focus:border-blue-300 focus:bg-blue-50/30": !errors.chalanNum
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
            <label htmlFor="supplier">Supplier</label>
            <div
              className={`flex h-8 items-center rounded border px-2 hover:bg-zinc-100`}
              onClick={() =>
                openModal(action.common.searchuser, {
                  storedUsers: suppliers,
                  userType: "supplier",
                  setUser: setValue
                })
              }
            >
              <p>{formData.supplier?.name || "select supplier"}</p>
            </div>
          </div>
          <div className={`flex flex-col gap-y-2`}>
            <label htmlFor="products">
              Products <span className={`font-bold text-blue-600`}>*</span>
            </label>
            <div
              className={`flex h-8 items-center rounded border px-2 hover:bg-zinc-100`}
              onClick={() =>
                openModal(action.purchase.cart, {
                  storedItems: products,
                  setProducts: setValue
                })
              }
            >
              <p>{"select products"}</p>
            </div>
          </div>

          <div className={`flex flex-col gap-y-2`}>
            <label htmlFor="paymentOption">
              Payment Option{" "}
              {!formData.supplier && <span className={`font-bold text-blue-600`}>*</span>}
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
              className={clsx(`h-8 rounded border px-2 outline-none disabled:bg-zinc-100`, {
                "focus:border-red-300 focus:bg-red-50/30": errors.paid,
                "focus:border-blue-300 focus:bg-blue-50/30": !errors.paid
              })}
              type="text"
              disabled={!formData.supplier}
              placeholder={formData.paid.toString()}
              onChange={(e) => {
                const value = e.target.value === "" ? 0 : Number(e.target.value);
                setValue("paid", value);
              }}
            />
          </div>

          <div className={`flex flex-col gap-y-2`}>
            <label htmlFor="desc">Remarks</label>
            <input
              className={clsx(`h-8 rounded border px-2 outline-none`, {
                "focus:border-red-300 focus:bg-red-50/30": errors.desc,
                "focus:border-blue-300 focus:bg-blue-50/30": !errors.desc
              })}
              type="text"
              placeholder="write remarks"
              {...register("desc")}
            />
          </div>

          <button
            type="submit"
            className={`mt-2 h-8 cursor-pointer rounded border border-blue-400 px-4 text-blue-600`}
          >
            Confirm Purchase
          </button>
        </form>

        <ul
          className={`mt-4 ml-4 list-disc text-sm text-zinc-400`} /**
      |--------------------------------------------------
      | instructions
      |--------------------------------------------------
      */
        >
          <li>By default the purchase is in retail mode</li>
          <li>For retail purchase bill amount is fixed and must select payment option</li>
          <li>By selecting a supplier the bill switches to regular mode</li>
          <li>For regular purchase must enter a bill number, but payment is optional</li>
        </ul>
      </div>
      <div className={`w-[60%]`}>
        <Memo purchaseData={formData} pdfRef={pdfRef}></Memo>
      </div>
    </div>
  );
};

export default NewPurchase;
