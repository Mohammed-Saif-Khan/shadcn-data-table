import { Button } from "@/components/ui/button";
import { Table } from "@tanstack/react-table";
import { X } from "lucide-react";
import React, { ComponentType, SVGProps } from "react";
import MultiSelectFilter from "./multi-select-filter";
import SingleSelectFilter from "./single-select-filter";

interface DataTableSelectFilterProps<TData> {
  table: Table<TData>;
}

type ColumnMeta = {
  variant?: string;
};

export type Options = {
  value: string;
  label: string;
  icon?: React.ComponentType<{ className?: string }>;
};

export type ColumnMetaOption = {
  label: string;
  options: Options[];
  icon?: ComponentType<SVGProps<SVGSVGElement>>;
};

export default function DataTableSelectFilter<TData>({
  table,
}: DataTableSelectFilterProps<TData>) {
  const [selectedStatus, setSelectedStatus] = React.useState<Options | null>(
    null
  );

  const multiSelectFilter = table
    .getAllColumns()
    .filter(
      (col) => (col.columnDef.meta as ColumnMeta)?.variant === "multiselect"
    );

  const singleSelectFilter = table
    .getAllColumns()
    .filter(
      (col) => (col.columnDef.meta as ColumnMeta)?.variant === "singleselect"
    );

  // Detect if any filter is applied
  const isAnyFilterActive = table.getState().columnFilters.length > 0;

  const handleReset = () => {
    table.resetColumnFilters(); // Clear all filters
    setSelectedStatus(null); // Reset local state
  };

  return (
    <div className="flex items-center mx-0 gap-2">
      {singleSelectFilter?.map((column) => {
        const meta = column.columnDef.meta as ColumnMetaOption;
        if (!meta || !meta.options) return null;
        return (
          <SingleSelectFilter
            key={column.id}
            options={meta}
            selected={selectedStatus}
            onChange={(value) => {
              const found =
                meta?.options?.find((opt) => opt?.value === value) || null;
              setSelectedStatus(found);
              if (value === undefined) {
                column.setFilterValue(undefined); // Clear from TanStack's state
              } else {
                column.setFilterValue(value);
              }
            }}
          />
        );
      })}
      {multiSelectFilter?.map((column) => {
        const meta = column.columnDef.meta as ColumnMetaOption;
        if (!meta || !meta.options) return null;

        const filterValue = column.getFilterValue();
        const selectedValues = Array.isArray(filterValue) ? filterValue : [];

        return (
          <MultiSelectFilter
            key={column.id}
            options={meta}
            selected={selectedValues}
            onChange={(value) => {
              column.setFilterValue(value.length === 0 ? undefined : value);
            }}
          />
        );
      })}
      {isAnyFilterActive && (
        <Button
          variant="outline"
          onClick={handleReset}
          className="gap-2 border-dashed border-gray-300 cursor-pointer"
        >
          <X />
          Reset
        </Button>
      )}
    </div>
  );
}
