"use client";

import dynamic from "next/dynamic";

const InvoiceReportComponent = dynamic(
  () => import("@/pages/invoice-report/invoiceReport"),
  {
    ssr: false,
    loading: () => <p>Loading</p>,
  }
);
export default function InvoiceReport() {
  return (
    <>
      <InvoiceReportComponent />
    </>
  );
}
