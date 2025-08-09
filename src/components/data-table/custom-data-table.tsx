import { ColumnDef, Table as ReactTable } from "@tanstack/react-table";
import React from "react";
import ExpandDataTable from "./expand-data-table";
import NormalDataTable from "./normal-data-table";

interface DataTableProps<TData extends Record<string, unknown>, TValue> {
  columns: ColumnDef<TData, TValue>[];
  table: ReactTable<TData>;
  expand?: boolean;
}

export default function CustomDataTable<
  TData extends Record<string, unknown>,
  TValue
>({ table, columns, expand }: DataTableProps<TData, TValue>) {
  return (
    <div>
      {expand ? (
        <ExpandDataTable<TData, TValue> table={table} columns={columns} />
      ) : (
        <NormalDataTable<TData, TValue> table={table} columns={columns} />
      )}
    </div>
  );
}
