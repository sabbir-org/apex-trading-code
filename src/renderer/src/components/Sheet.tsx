import { action } from "@/lib/constants";
import AddCustomer from "@/pages/customer/AddCustomer";
import AddProduct from "@/pages/product/AddProduct";
import EditSale from "@/pages/sale/EditSale";
import AddSupplier from "@/pages/supplier/AddSupplier";
import { useSheetStore } from "@/store";
import style from "./css/sheet.module.css";

function Sheet() {
  const { openSheetId, sheetProps } = useSheetStore();

  if (!openSheetId) return null;

  return (
    <Template>
      {
        {
          [action.customer.create]: <AddCustomer />,
          [action.product.create]: <AddProduct />,
          [action.supplier.create]: <AddSupplier />,
          [action.sale.edit]: <EditSale args={sheetProps} />
        }[openSheetId]
      }
    </Template>
  );
}
export default Sheet;

type Props = {
  children: React.ReactNode;
};

function Template({ children }: Props) {
  const { openSheetId, isClosing, closeSheet } = useSheetStore();

  if (!openSheetId && !isClosing) return null;
  return (
    <div
      data-state={isClosing ? "closing" : "open"}
      className={`fixed inset-0 z-20 flex cursor-default justify-end bg-gray-500/10 p-2 dark:bg-zinc-900/30 ${openSheetId && style.show_sheet} ${isClosing && style.hide_sheet}`}
      onMouseDown={closeSheet}
    >
      <div
        className={`w-[500px] overflow-y-auto overscroll-contain rounded-lg bg-white p-8 shadow-md dark:bg-zinc-800 ${openSheetId && style.wraper_show} ${isClosing && style.wraper_hide}`}
        onMouseDown={(e) => e.stopPropagation()}
      >
        {children}
      </div>
    </div>
  );
}
