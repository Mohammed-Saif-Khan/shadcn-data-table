import { DataTable } from "@/components/data-table";
import React from "react";
import { columns } from "./columns";
import { actionUrl, pathRevalidate } from "./constant";
import { getUser } from "@/utils/fetch-data";

export default async function UserList() {
  const data = await getUser();

  return (
    <div className="container mx-auto p-5">
      <DataTable
        columns={columns}
        data={data}
        search={true}
        view={true}
        filter={true}
        deleteUrl={actionUrl}
        pathRevalidate={pathRevalidate}
      />
    </div>
  );
}
