"use client";

import dynamic from "next/dynamic";

const AddPurchaseComponent = dynamic(
  () => import("@/pages/purchase/addPurchase"),
  {
    ssr: false,
    loading: () => <p>Loading</p>,
  }
);
export default function AddPurchase() {
  return (
    <>
      <AddPurchaseComponent />
    </>
  );
}
