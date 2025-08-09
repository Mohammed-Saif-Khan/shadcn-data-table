import React from "react";
import {
  ColumnDef,
  flexRender,
  Table as ReactTable,
} from "@tanstack/react-table";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import Image from "next/image";

interface DataTableProps<TData, TValue> {
  columns: ColumnDef<TData, TValue>[];
  table: ReactTable<TData>;
}

export default function NormalDataTable<TData, TValue>({
  table,
  columns,
}: DataTableProps<TData, TValue>) {
  function isImageUrl(url: string | undefined | null) {
    return (
      typeof url === "string" &&
      url.match(/\.(jpeg|jpg|gif|png|bmp|webp)$/i) !== null
    );
  }

  function formatDate(dateString: string): string {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  }

  return (
    <div className="w-full overflow-x-auto rounded-md border">
      <Table className="min-w-max w-full">
        <TableHeader>
          {table?.getHeaderGroups()?.map((headerGroup) => (
            <TableRow key={headerGroup.id}>
              {headerGroup?.headers?.map((header) => (
                <TableHead key={header?.id}>
                  {header?.isPlaceholder
                    ? null
                    : flexRender(
                        header?.column?.columnDef?.header,
                        header?.getContext()
                      )}
                </TableHead>
              ))}
            </TableRow>
          ))}
        </TableHeader>
        <TableBody>
          {table?.getRowModel().rows?.length ? (
            [...table.getRowModel().rows].reverse().map((row) => (
              <TableRow
                key={row?.id}
                data-state={row?.getIsSelected() && "selected"}
              >
                {row?.getVisibleCells().map((cell) => (
                  <TableCell key={cell?.id}>
                    {isImageUrl(cell?.getValue() as string) ? (
                      <Image
                        src={cell?.getValue() as string}
                        alt="Image"
                        width={55}
                        height={55}
                        objectFit="cover"
                      />
                    ) : typeof cell.getValue() === "string" &&
                      (cell.getValue() as string).match(
                        /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.\d{3}Z$/
                      ) ? (
                      formatDate(cell?.getValue() as string)
                    ) : (
                      flexRender(
                        cell?.column?.columnDef?.cell,
                        cell?.getContext()
                      )
                    )}
                  </TableCell>
                ))}
              </TableRow>
            ))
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
