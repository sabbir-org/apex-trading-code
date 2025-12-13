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
import { useModalStore, useSaleStore } from "@/store";
import { TSale } from "@shared/models";
import { useState } from "react";
import { useNavigate } from "react-router";

interface DataTableProps<Sale extends TSale, TValue> {
  columns: ColumnDef<Sale, TValue>[];
  data: Sale[];
}

export function DataTableSale<Sale extends TSale, TValue>({
  columns,
  data
}: DataTableProps<Sale, TValue>) {
  const { query, setQuery } = useFilter();
  const navigate = useNavigate();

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

  const handleRowClick = (sale: TSale) => {
    if (!sale.customerId) return;
    navigate(`/customer/${sale.customerId}`);
  };

  const handleRowRightClick = (event: React.MouseEvent, sale: TSale) => {
    setSelectedId(sale.id);
    menuHook.openMenu(sale.id, event, { x: event.clientX, y: event.clientY });
  };

  const handleShowDeleteWarning = () => {
    useModalStore.getState().openModal(action.common.delete, {
      title: "sale",
      dataToDel: selectedId,
      handlerFun: useSaleStore.getState().trashSale
    });
    menuHook.closeMenu();
  };

  return (
    <div>
      <input
        className="mb-2 h-8 w-64 rounded border px-2 outline-none focus:border-blue-300 focus:bg-blue-50/30"
        placeholder="Search sales..."
        disabled
        value={query ?? ""}
        onChange={(e) => setQuery(e.target.value)}
      />

      {menuHook.openMenuId === selectedId && (
        <Menu hook={menuHook}>
          <button
            className={`h-8 rounded hover:bg-gray-100 hover:dark:bg-zinc-700/60`}
            onClick={handleShowDeleteWarning}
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
                  onClick={() => handleRowClick(row.original)}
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
