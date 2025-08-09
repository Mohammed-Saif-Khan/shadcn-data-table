"use client";

import {
  ColumnDef,
  ColumnFiltersState,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  SortingState,
  useReactTable,
  VisibilityState,
} from "@tanstack/react-table";
import CustomDataTable from "./custom-data-table";
import { DataTablePagination } from "./data-table-pagination";
import DataTableToolbar from "./data-table-toolbar";
import React from "react";

interface DataTableProps<TData extends Record<string, unknown>, TValue> {
  columns: ColumnDef<TData, TValue>[];
  data: TData[];
  search?: boolean;
  view?: boolean;
  deleteUrl: string;
  pathRevalidate: string;
  expand?: boolean;
  filter?: boolean;
}

export function DataTable<TData extends Record<string, unknown>, TValue>({
  search,
  columns,
  data,
  view,
  deleteUrl,
  expand,
  filter,
  pathRevalidate,
}: DataTableProps<TData, TValue>) {
  const [sorting, setSorting] = React.useState<SortingState>([]);
  const [columnFilters, setColumnFilters] = React.useState<ColumnFiltersState>(
    []
  );
  const [columnVisibility, setColumnVisibility] =
    React.useState<VisibilityState>({});
  const [rowSelection, setRowSelection] = React.useState({});

  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    onSortingChange: setSorting,
    getSortedRowModel: getSortedRowModel(),
    onColumnFiltersChange: setColumnFilters,
    getFilteredRowModel: getFilteredRowModel(),
    onColumnVisibilityChange: setColumnVisibility,
    onRowSelectionChange: setRowSelection,
    autoResetPageIndex: false,
    autoResetExpanded: false,
    state: {
      sorting,
      columnFilters,
      columnVisibility,
      rowSelection,
    },
  });

  return (
    <div>
      <DataTableToolbar
        table={table}
        search={search}
        view={view}
        filter={filter}
        deleteUrl={deleteUrl}
        pathRevalidate={pathRevalidate}
      />
      <CustomDataTable<TData, TValue>
        table={table}
        columns={columns}
        expand={expand}
      />
      <DataTablePagination table={table} />
    </div>
  );
}
