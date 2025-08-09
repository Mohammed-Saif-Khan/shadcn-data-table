"use client";
import DataTableRowAction from "@/components/data-table/data-table-row-action";
import { Checkbox } from "@/components/ui/checkbox";
import { ColumnDef } from "@tanstack/react-table";
import {
  BadgeDollarSign,
  Building,
  Crown,
  Factory,
  ShieldCheck,
  Type,
  Users,
} from "lucide-react";
import { actionUrl, pathRevalidate } from "./constant";
import { UserList } from "./types";

export const columns: ColumnDef<UserList>[] = [
  {
    id: "select",
    header: ({ table }) => (
      <Checkbox
        checked={
          table.getIsAllPageRowsSelected() ||
          (table.getIsSomePageRowsSelected() && "indeterminate")
        }
        onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
        aria-label="Select all"
        className="border border-slate-300 cursor-pointer"
      />
    ),
    cell: ({ row }) => (
      <Checkbox
        checked={row.getIsSelected()}
        onCheckedChange={(value) => row.toggleSelected(!!value)}
        aria-label="Select row"
        className="border border-slate-300 cursor-pointer"
      />
    ),
    enableSorting: false,
    enableHiding: false,
  },
  {
    accessorKey: "name",
    header: "Name",
  },
  {
    accessorKey: "email",
    header: "Email",
  },
  {
    accessorKey: "type",
    header: "Type",
    meta: {
      label: "Type",
      variant: "multiselect",
      palcehoder: "Type",
      icon: Building,
      options: [
        {
          label: "Basic",
          value: "basic",
          icon: Users,
        },
        {
          label: "Premium",
          value: "premium",
          icon: BadgeDollarSign,
        },
        {
          label: "Enterprise",
          value: "enterprise",
          icon: Factory,
        },
      ],
    },
    filterFn: (row, columnId, filterValue: string[]) => {
      if (!filterValue || filterValue.length === 0) return true;
      const cellValue = row?.getValue<string>(columnId);
      return filterValue.includes(cellValue);
    },
  },
  {
    accessorKey: "role",
    header: "Role",
    meta: {
      label: "Role",
      variant: "singleselect",
      icon: Type,
      palcehoder: "Role",
      options: [
        {
          label: "Client",
          value: "client",
          icon: Users,
        },
        {
          label: "Admin",
          value: "admin",
          icon: Crown,
        },
        {
          label: "Moderator",
          value: "moderator",
          icon: ShieldCheck,
        },
      ],
    },
  },
  {
    id: "actions",
    header: "Actions",
    cell: ({ row }) => (
      <DataTableRowAction
        id={row?.original?.id}
        deleteUrl={actionUrl}
        pathRevalidate={pathRevalidate}
        actions={[
          {
            label: "View",
            url: `/form/${row?.original?.id}?info=view`,
          },
          {
            label: "Edit",
            url: `/form/${row?.original?.id}`,
          },
        ]}
      />
    ),
  },
];
