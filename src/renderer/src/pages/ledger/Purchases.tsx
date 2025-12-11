import { Subtitle } from "@/components";
import { bdt, fmtd } from "@/lib/utils";
import { usePurchaseStore } from "@/store";
import { TPurchase } from "@shared/models";
import { ColumnDef } from "@tanstack/react-table";
import { useEffect, useState } from "react";
import { DataTablePurchase } from "./DataTablePurchase";

const columnsPurchase: ColumnDef<TPurchase>[] = [
  {
    accessorKey: "billNum",
    header: "Bill Number"
  },
  {
    accessorKey: "address",
    header: "Address"
  },
  {
    id: "billingDate",
    header: "Billing Date",
    accessorFn: ({ billingDate }) => fmtd(billingDate)
  },
  {
    id: "billAmount",
    header: "Bill Amount",
    accessorFn: ({ billAmount }) => bdt(billAmount)
  },
  {
    id: "paid",
    header: "Paid",
    accessorFn: ({ paid }) => bdt(paid)
  }
];

const Purchases = () => {
  const { purchases } = usePurchaseStore();
  const [filteredPurchases, setFilteredPurchases] = useState<TPurchase[]>([]);

  useEffect(() => {
    setFilteredPurchases(purchases);
  }, [purchases]);

  return (
    <div>
      <Subtitle className={`mb-2`}>Purchase</Subtitle>
      <DataTablePurchase columns={columnsPurchase} data={filteredPurchases} />
    </div>
  );
};
export default Purchases;
