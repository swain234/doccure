"use client";

import dynamic from "next/dynamic";

const SalesComponent = dynamic(() => import("@/pages/sales/sales"), {
  ssr: false,
  loading: () => <p>Loading</p>,
});
export default function Sales() {
  return (
    <>
      <SalesComponent />
    </>
  );
}
