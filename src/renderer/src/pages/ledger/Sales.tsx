import { Subtitle, Title } from "@/components";
import { bdt, fmtd } from "@/lib/utils";
import { useSaleStore } from "@/store";
import { TSale } from "@shared/models";
import { ColumnDef } from "@tanstack/react-table";
import { useEffect, useState } from "react";
import { DataTableSale } from "./DataTableSale";

const columnsSale: ColumnDef<TSale>[] = [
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
  },
  {
    id: "profit",
    header: "Profit",
    accessorFn: (row) => {
      const { products } = row;
      if (!products) return;
      const profit = products.reduce(
        (acc, curr) => acc + (curr.rate - curr.buyRate) * curr.quantity,
        0
      );
      return bdt(Number(profit.toFixed(2)));
    }
  }
];

const Sales = () => {
  const { sales } = useSaleStore();
  const [filteredSales, setFilteredSales] = useState<TSale[]>([]);

  useEffect(() => {
    setFilteredSales(sales);
  }, [sales]);
  return (
    <div>
      <Subtitle className={`mb-2`}>Sale</Subtitle>
      <DataTableSale columns={columnsSale} data={filteredSales} />
    </div>
  );
};

export default Sales;
