import { action } from "@/lib/constants";
import { bdt } from "@/lib/utils";
import { useCustomerStore, useModalStore, useSaleStore, useSheetStore } from "@/store";
import { TSale } from "@shared/models";
import { ColumnDef } from "@tanstack/react-table";
import { Pen, X } from "lucide-react";
import { useNavigate, useParams } from "react-router";
import DetailsTable from "./DetailsTable";

const columns: ColumnDef<TSale>[] = [
  {
    accessorKey: "billNum",
    header: "Bill Number"
  },
  {
    accessorKey: "billingDate",
    header: "Bill Date"
  },
  {
    id: "products",
    header: "Products",
    accessorFn: ({ products }) => products, // Keep the raw array
    cell: ({ row }) => (
      <div className="flex flex-col gap-1">
        {row.original.products?.map((product, index) => (
          <div key={index} className="text-sm">
            <span>{product.name}</span>
            <span>{product.size}</span>
          </div>
        ))}
      </div>
    )
  },
  {
    id: "billAmount",
    header: "Total Amount",
    accessorFn: ({ billAmount }) => bdt(billAmount)
  },
  {
    id: "paid",
    header: "Paid",
    accessorFn: ({ paid }) => bdt(paid)
  },
  {
    id: "method",
    header: "Transaction",
    accessorFn: ({ paymentOption }) => paymentOption.join(", ")
  },
  {
    accessorKey: "desc",
    header: "Remarks"
  }
];

const CustomerDetails = () => {
  const { id } = useParams();
  if (!id) return;

  const navigate = useNavigate();

  const customer = useCustomerStore((state) => state.getCustomerDetails(id));

  if (!customer) return <div>Customer not found</div>;

  /**
   * following snippets cause page break
   * analize later
   * const salesByThisCustomer = useSaleStore((state) => state.sales.filter((sale) => sale.customerId === id));
   */

  const salesByThisCustomer = useSaleStore
    .getState()
    .sales.filter((sale) => sale.customerId === id);

  const handleMakePayment = () => {
    useModalStore.getState().openModal(action.customer.pay, { customer });
  };

  const handleEditSaleClick = () => {
    useSheetStore.getState().openSheet(action.sale.edit, { customer });
  };

  return (
    <div className={`h-[calc(80vh-2%)] w-[calc(80vw)] p-4`}>
      <h2 className={`text-lg font-medium`}>
        {customer.name} {customer.identifier}
      </h2>
      <h3>
        {customer.address} {customer.phone}
      </h3>

      <div className={`mt-2 flex w-[250px]`}>
        <p className={`w-1/2`}>Total Purchase</p>
        <p className={`text-blue-600 before:mr-1 before:content-[':'] dark:text-blue-400`}>
          {bdt(customer.totalPurchase)}
        </p>
      </div>
      <div className={`flex w-[250px]`}>
        <p className={`w-1/2`}>Total Paid</p>
        <p className={`text-blue-600 before:mr-1 before:content-[':'] dark:text-blue-400`}>
          {bdt(customer.totalPaid)}
        </p>
      </div>

      <div className={`flex w-[250px]`}>
        <p className={`w-1/2`}>Total Due</p>
        <p className={`text-blue-600 before:mr-1 before:content-[':'] dark:text-blue-400`}>
          {bdt(customer.totalPurchase - customer.totalPaid)}
        </p>
      </div>

      <div className={`flex w-full justify-between`}>
        <button className={`my-2 text-blue-500 dark:text-blue-400 underline`} onClick={handleMakePayment}>
          Make payment
        </button>
        <div className={`flex gap-x-4`}>
          <button
            className={`flex h-7 w-7 cursor-pointer items-center justify-center rounded-full border border-blue-300 dark:border-zinc-600`}
            onClick={handleEditSaleClick}
          >
            <Pen className={`h-4 w-4 text-blue-600 dark:text-blue-400`}></Pen>
          </button>
          <button
            className={`flex h-7 w-7 cursor-pointer items-center justify-center rounded-full border border-blue-300 dark:border-zinc-600`}
            onClick={() => navigate(-1)}
          >
            <X className={`h-4 w-4 text-blue-600 dark:text-blue-400`}></X>
          </button>
        </div>
      </div>
      <DetailsTable columns={columns} data={salesByThisCustomer} />
    </div>
  );
};

export default CustomerDetails;
