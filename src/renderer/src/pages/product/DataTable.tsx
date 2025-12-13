import { Menu } from "@/components";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/Table";
import { useFilter, useMenu } from "@/hooks";
import { action } from "@/lib/constants";
import { useModalStore, useProductStore } from "@/store";
import { TProduct } from "@shared/models";

import {
  ColumnDef,
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  useReactTable
} from "@tanstack/react-table";
import { PlusCircle, Trash } from "lucide-react";
import { useState } from "react";

interface DataTableProps<Product extends TProduct, TValue> {
  columns: ColumnDef<Product, TValue>[];
  data: Product[];
}

export function DataTable<Product extends TProduct, TValue>({
  columns,
  data
}: DataTableProps<Product, TValue>) {
  const { query, setQuery } = useFilter();

  const table = useReactTable({
    data,
    columns,
    state: {
      globalFilter: query
    },
    onGlobalFilterChange: setQuery,
    getFilteredRowModel: getFilteredRowModel(),
    getCoreRowModel: getCoreRowModel()
  });

  const menuHook = useMenu();
  const [selectedId, setSelectedId] = useState<string>("");

  function handleRowRightClick(event: React.MouseEvent, product: TProduct) {
    setSelectedId(product.id);
    menuHook.openMenu(product.id, event, { x: event.clientX, y: event.clientY });
  }

  function handleRestock() {
    useModalStore.getState().openModal(action.product.stock, { productId: selectedId });
    menuHook.closeMenu();
  }

  const handleShowDeleteWarning = () => {
    useModalStore.getState().openModal(action.common.delete, {
      title: "product",
      dataToDel: selectedId,
      handlerFun: useProductStore.getState().trashProduct
    });
    menuHook.closeMenu();
  };

  return (
    <div className="mt-11">
      <input
        className="mb-2 h-8 w-64 rounded border px-2 outline-none focus:border-blue-300 focus:bg-blue-50/30"
        placeholder="Search products..."
        value={query ?? ""}
        disabled
        onChange={(e) => setQuery(e.target.value)}
      />

      {menuHook.openMenuId === selectedId && (
        <Menu hook={menuHook}>
          <div className={`flex flex-col`}>
            <button
              className={`flex h-8 items-center justify-between rounded px-2 hover:bg-gray-100 hover:dark:bg-zinc-700/60`}
              onClick={handleRestock}
            >
              restock <PlusCircle className={`h-4 w-4 text-blue-600 dark:text-blue-400`}></PlusCircle>
            </button>
            <button
              className={`flex h-8 items-center justify-between rounded px-2 hover:bg-gray-100 hover:dark:bg-zinc-700/60`}
              onClick={handleShowDeleteWarning}
            >
              delete <Trash className={`h-4 w-4 text-red-700 dark:text-red-500`}></Trash>
            </button>
          </div>
        </Menu>
      )}
      <Table>
        <TableHeader>
          {table.getHeaderGroups().map((headerGroup) => (
            <TableRow key={headerGroup.id}>
              {headerGroup.headers.map((header) => {
                return (
                  <TableHead key={header.id}>
                    {header.isPlaceholder
                      ? null
                      : flexRender(header.column.columnDef.header, header.getContext())}
                  </TableHead>
                );
              })}
            </TableRow>
          ))}
        </TableHeader>
        <TableBody>
          {table.getRowModel().rows?.length ? (
            table.getRowModel().rows.map((row) => {
              return (
                <TableRow
                  className={`border-b`}
                  key={row.id}
                  data-state={row.getIsSelected() && "selected"}
                  onContextMenu={(e) => handleRowRightClick(e, row.original)}
                >
                  {row.getVisibleCells().map((cell) => (
                    <TableCell key={cell.id}>
                      {flexRender(cell.column.columnDef.cell, cell.getContext())}
                    </TableCell>
                  ))}
                </TableRow>
              );
            })
          ) : (
            <TableRow>
              <TableCell colSpan={columns.length} className="h-24 text-center">
                No results.
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </div>
  );
}
