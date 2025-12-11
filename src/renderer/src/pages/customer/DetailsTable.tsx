import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/Table";
import { TSale } from "@shared/models";
import { ColumnDef, flexRender, getCoreRowModel, useReactTable } from "@tanstack/react-table";

interface DataTableProps<Sale extends TSale, TValue> {
  columns: ColumnDef<Sale, TValue>[];
  data: Sale[];
}

function DetailsTable<Sale extends TSale, TValue>({ columns, data }: DataTableProps<Sale, TValue>) {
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
          table.getRowModel().rows.map((row) => (
            <TableRow key={row.id} className={`border-b`}>
              {row.getVisibleCells().map((cell) => (
                <TableCell key={cell.id} className={`p-2`}>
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

export default DetailsTable;
