"use client";

import dynamic from "next/dynamic";

const OutstockComponent = dynamic(
  () => import("@/pages/outstock/outstock"),
  {
    ssr: false,
    loading: () => <p>Loading</p>,
  }
);
export default function OutStock() {
  return (
    <>
      <OutstockComponent />
    </>
  );
}
