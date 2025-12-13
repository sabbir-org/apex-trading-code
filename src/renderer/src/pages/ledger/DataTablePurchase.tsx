import {
  ColumnDef,
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  useReactTable
} from "@tanstack/react-table";

import { Menu } from "@/components";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/Table";
import { useFilter, useMenu } from "@/hooks";
import { action } from "@/lib/constants";
import { useModalStore, usePurchaseStore } from "@/store";
import { TPurchase } from "@shared/models";
import { useState } from "react";

interface DataTableProps<Purchase extends TPurchase, TValue> {
  columns: ColumnDef<Purchase, TValue>[];
  data: Purchase[];
}

export function DataTablePurchase<Purchase extends TPurchase, TValue>({
  columns,
  data
}: DataTableProps<Purchase, TValue>) {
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

  const handleRowRightClick = (event: React.MouseEvent, purchase: TPurchase | TPurchase) => {
    setSelectedId(purchase.id);
    menuHook.openMenu(purchase.id, event, { x: event.clientX, y: event.clientY });
  };

  const handleShowDeleteOption = () => {
    useModalStore.getState().openModal(action.common.delete, {
      title: "purchase",
      dataToDel: selectedId,
      handlerFun: usePurchaseStore.getState().trashPurchase
    });
    menuHook.closeMenu();
  };

  return (
    <div>
      <input
        className="mb-2 h-8 w-64 rounded border px-2 outline-none focus:border-blue-300 focus:bg-blue-50/30"
        placeholder="Search purchases..."
        disabled
        value={query ?? ""}
        onChange={(e) => setQuery(e.target.value)}
      />

      {menuHook.openMenuId === selectedId && (
        <Menu hook={menuHook}>
          <button
            className={`h-8 rounded hover:bg-gray-100 hover:dark:bg-zinc-700/60`}
            onClick={() => handleShowDeleteOption()}
          >
            Delete
          </button>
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
