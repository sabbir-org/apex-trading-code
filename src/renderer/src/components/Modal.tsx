import { SearchUser } from "@/components";
import { action } from "@/lib/constants";
import {
  BillWarning,
  PurchaseCart,
  Restock,
  SaleCart,
  ShortInvoice,
  ShortMemo,
  SupplierDetails
} from "@/pages";
import MakePayment from "@/pages/customer/MakePayment";
import { useModalStore } from "@/store";
import { useEffect, useRef, useState } from "react";
import style from "./css/modal.module.css";
import DeleteWarning from "./DeleteWarning";

function Modal() {
  const { openModalId, argProps } = useModalStore();

  if (!openModalId) return null;

  return (
    <Template props={argProps}>
      {
        {
          [action.product.stock]: <Restock args={argProps} />,
          [action.customer.pay]: <MakePayment args={argProps} />,
          [action.supplier.details]: <SupplierDetails args={argProps} />,
          [action.sale.billwarning]: <BillWarning args={argProps} />,
          [action.sale.cart]: <SaleCart args={argProps} />,
          [action.purchase.cart]: <PurchaseCart args={argProps} />,
          [action.common.searchuser]: <SearchUser args={argProps} />,
          [action.common.shortinv]: <ShortInvoice args={argProps} />,
          [action.common.shortmemo]: <ShortMemo args={argProps} />,
          [action.common.delete]: <DeleteWarning args={argProps} />
        }[openModalId]
      }
    </Template>
  );
}
export default Modal;

type Props = {
  children: React.ReactNode;
  props: any;
};

const Template = ({ children, props }: Props) => {
  const wraperRef = useRef<HTMLDivElement | null>(null);
  const { openModalId, isClosing, closeModal } = useModalStore();
  const [wraperDim, setwraperDim] = useState({
    width: "",
    height: ""
  });

  useEffect(() => {
    /**
     * getting h and w of child element
     * wraper div is just to stop event propagation
     * as it does not have its own dimenstion thats why its child element can not have percenteage dimension
     * defined desried dimention in child as class and get it here to the wraper
     * and set the child h and w to 100%
     */

    if (!wraperRef.current) return;
    const child = wraperRef.current.children[0] as HTMLDivElement;

    child?.classList?.forEach((item) => {
      if (item.includes("js-w")) setwraperDim((prev) => ({ ...prev, width: item.split("-")[2] }));

      if (item.includes("js-h")) setwraperDim((prev) => ({ ...prev, height: item.split("-")[2] }));
    });
  }, []);

  if (!openModalId && !isClosing) return null;

  return (
    <div
      data-state={isClosing ? "closing" : "open"}
      className={`modal fixed inset-0 z-20 flex cursor-default items-center justify-center bg-gray-500/10 dark:bg-zinc-900/30 ${openModalId && style.show_modal} ${isClosing && style.hide_modal}`}
      onMouseDown={() => props?.ignoreBlurClose || closeModal()}
      onContextMenu={(e) => e.stopPropagation()}
    >
      <div
        ref={wraperRef}
        className={`min-w-[450px] overscroll-contain rounded-lg border bg-white p-3 shadow-md shadow-gray-200 dark:bg-zinc-800 dark:shadow-none ${openModalId && style.wraper_show} ${isClosing && style.wraper_hide}`}
        onMouseDown={(e) => e.stopPropagation()}
        style={{
          width: wraperDim.width,
          height: wraperDim.height
        }}
      >
        {children}
      </div>
    </div>
  );
};
