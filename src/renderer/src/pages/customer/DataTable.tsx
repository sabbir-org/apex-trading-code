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
import { useCustomerStore, useModalStore } from "@/store";
import { TCustomer } from "@shared/models";
import { useState } from "react";
import { useNavigate } from "react-router";

interface DataTableProps<Customer extends TCustomer, TValue> {
  columns: ColumnDef<Customer, TValue>[];
  data: Customer[];
}

export function DataTable<Customer extends TCustomer, TValue>({
  columns,
  data
}: DataTableProps<Customer, TValue>) {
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
  const navigate = useNavigate();
  const [selectedRow, setSelectedRow] = useState<TCustomer | null>(null);

  const handleRowClick = (customer: TCustomer) => {
    // setSelectedRow(customer); // may not need
    // useModalStore.getState().openModal(action.customer.details, { customer });
    navigate(`/customer/${customer.id}`);
  };

  const handleRowRightClick = (event: React.MouseEvent, customer: TCustomer) => {
    setSelectedRow(customer);
    menuHook.openMenu(customer.id, event, { x: event.clientX, y: event.clientY });
  };

  const handleShowDeleteWarning = () => {
    useModalStore.getState().openModal(action.common.delete, {
      title: "customer",
      dataToDel: selectedRow?.id,
      handlerFun: useCustomerStore.getState().trashCustomer
    });
    menuHook.closeMenu();
  };

  return (
    <div className="mt-11">
      <input
        className="mb-2 h-8 w-64 rounded border px-2 outline-none focus:border-blue-300 focus:bg-blue-50/30"
        placeholder="Search customer..."
        disabled
        value={query ?? ""}
        onChange={(e) => setQuery(e.target.value)}
      />

      {menuHook.openMenuId === selectedRow?.id && (
        <Menu hook={menuHook}>
          <button className={`h-8 rounded hover:bg-gray-100 hover:dark:bg-zinc-700/60`} onClick={handleShowDeleteWarning}>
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
                  key={row.id}
                  className={`border-b`}
                  data-state={row.getIsSelected() && "selected"}
                  onClick={() => handleRowClick(row.original)}
                  onContextMenu={(e) => handleRowRightClick(e, row.original)}
                >
                  {row.getVisibleCells().map((cell) => (
                    <TableCell key={cell.id} className={`p-2`}>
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
