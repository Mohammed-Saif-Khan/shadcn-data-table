import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import axiosInstance from "@/utils/axios";
import revalidate from "@/utils/revalidate";
import { Table } from "@tanstack/react-table";
import { TrashIcon } from "lucide-react";
import React from "react";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { DataTableViewOptions } from "./data-table-column-toolbar";
import DataTableSelectFilter from "./data-table-select-filter.tsx";
import DataTableAdvanceFilter from "./data-table-advance-filter";

interface DataTableViewOptionsProps<TData> {
  table: Table<TData>;
  search?: boolean;
  view?: boolean;
  deleteUrl: string;
  pathRevalidate: string;
  filter?: boolean;
}

export default function DataTableToolbar<TData>({
  table,
  search,
  view,
  pathRevalidate,
  deleteUrl,
  filter,
}: DataTableViewOptionsProps<TData>) {
  const [open, setOpen] = React.useState(false);

  const handleGlobalFilterChange = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const value = event.target.value;
    table.setGlobalFilter(value);
  };

  const allRowIds = table
    ?.getFilteredSelectedRowModel()
    ?.rows?.map((row) => (row?.original as { _id: string })?._id);

  const onDelete = async () => {
    try {
      const response = await axiosInstance.delete(`${deleteUrl}/${allRowIds}`);
      if (response?.status === 200) {
        await revalidate(pathRevalidate, "page");
      }
    } catch (error) {
      console.log("Error While Deleting the Product", error);
    }
  };

  return (
    <div>
      <div className="mb-6 flex items-center justify-between gap-4">
        <div className="flex items-center w-full gap-2">
          {search && (
            <Input
              className="flex-grow max-w-sm"
              placeholder="Search..."
              value={(table.getState()?.globalFilter as string) ?? ""}
              onChange={handleGlobalFilterChange}
            />
          )}
          {filter && <DataTableAdvanceFilter table={table} />}
          <DataTableSelectFilter table={table} />
        </div>
        <div className="flex items-center justify-between gap-2 cursor-pointer">
          {table.getFilteredSelectedRowModel().rows.length > 0 ? (
            <Button
              onClick={() => setOpen(true)}
              variant="outline"
              size="sm"
              className="cursor-pointer hover:bg-destructive/20 hover:text-destructive"
            >
              <TrashIcon className="mr-2 size-4" aria-hidden="true" />
              Delete ({table.getFilteredSelectedRowModel().rows.length})
            </Button>
          ) : null}
          {view && <DataTableViewOptions table={table} />}
        </div>
      </div>
      <AlertDialog open={open} onOpenChange={setOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone this will permanently delete
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel className="cursor-pointer">
              Cancel
            </AlertDialogCancel>
            <AlertDialogAction
              onClick={() => onDelete()}
              className="bg-red-600 text-white hover:bg-red-500 cursor-pointer"
            >
              Continue
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
