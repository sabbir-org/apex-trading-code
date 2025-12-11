import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/Table";
import { bdt } from "@/lib/utils";
import { useModalStore, usePurchaseStore } from "@/store";
import { TSale, TSupplier } from "@shared/models";
import { ColumnDef, flexRender, getCoreRowModel, useReactTable } from "@tanstack/react-table";
import { X } from "lucide-react";

const SupplierDetails = ({ args }) => {
  const { supplier }: { supplier: TSupplier } = args;
  const { purchases } = usePurchaseStore();
  const salesByCustomer = purchases.filter((sale) => sale.supplierId === supplier.id);

  const columns: ColumnDef<TSale>[] = [
    {
      id: "billingDate",
      header: "Bill Date",
      accessorFn: ({ billingDate }) => billingDate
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
      accessorFn: ({ billAmount }) => billAmount
    },
    {
      id: "paid",
      header: "Paid",
      accessorFn: ({ paid }) => paid
    },
    {
      id: "due",
      header: "Due",
      accessorFn: ({ paid, billAmount }) => billAmount - paid
    },
    {
      id: "method",
      header: "Trasnction",
      accessorFn: ({ paymentOption }) => paymentOption.join(", ")
    }
  ];
  return (
    <div className={`h-[calc(80vh-2%)] w-[calc(80vw)] p-4`}>
      <button
        className={`absolute top-4 right-4 flex h-6 w-6 cursor-pointer items-center justify-center rounded-full bg-blue-50`}
        onClick={useModalStore.getState().closeModal}
      >
        <X className={`h-4 w-4 text-blue-600`}></X>
      </button>

      <h2 className={`text-lg font-medium`}>
        {supplier.name} {supplier.identifier}
      </h2>
      <h3>
        {supplier.address}, {supplier.phone}
      </h3>

      <DataTable columns={columns} data={salesByCustomer} />

      <div className={`mt-3 flex w-[250px]`}>
        <p className={`w-1/2`}>Total Sold</p>
        <p className={`text-blue-600 before:mr-1 before:content-[':']`}>
          {bdt(supplier.totalSale)}
        </p>
      </div>
      <div className={`flex w-[250px]`}>
        <p className={`w-1/2`}>Total Paid</p>
        <p className={`text-blue-600 before:mr-1 before:content-[':']`}>
          {bdt(supplier.totalPaid)}
        </p>
      </div>
      <div className={`flex w-[250px]`}>
        <p className={`w-1/2`}>Total Due</p>
        <p className={`text-blue-600 before:mr-1 before:content-[':']`}>
          {bdt(supplier.totalSale - supplier.totalPaid)}
        </p>
      </div>
    </div>
  );
};

function DataTable({ columns, data }) {
  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel()
  });
  return (
    <Table className={`h-[calc(100vh-16rem)]`}>
      <TableHeader>
        {table.getHeaderGroups().map((headerGroup) => (
          <TableRow key={headerGroup.id}>
            {headerGroup.headers.map((header) => (
              <TableHead key={header.id}>
                {header.isPlaceholder
                  ? null
                  : flexRender(header.column.columnDef.header, header.getContext())}
              </TableHead>
            ))}
          </TableRow>
        ))}
      </TableHeader>
      <TableBody>
        {table.getRowModel().rows?.length ? (
          table.getRowModel().rows.map((row, idx) => (
            <TableRow key={row.id} className={`border-b ${idx % 2 === 0 && "bg-gray-50"}`}>
              {row.getVisibleCells().map((cell) => (
                <TableCell key={cell.id}>
                  {flexRender(cell.column.columnDef.cell, cell.getContext())}
                </TableCell>
              ))}
            </TableRow>
          ))
        ) : (
          <TableRow>
            <TableCell colSpan={columns.length} className={`h-24 text-center`}>
              No results
            </TableCell>
          </TableRow>
        )}
      </TableBody>
    </Table>
  );
}
export default SupplierDetails;
