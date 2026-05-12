"use client";

import dynamic from "next/dynamic";

const DataTableComponent = dynamic(
  () => import("@/pages/data-table/dataTable"),
  {
    ssr: false,
    loading: () => <p>Loading</p>,
  }
);

export default function DataTables() {
  return (
    <>
      <DataTableComponent />
    </>
  );
}
