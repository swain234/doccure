"use client";

import dynamic from "next/dynamic";

const EditPurchaseComponent = dynamic(
  () => import("@/pages/purchase/editPurchase"),
  {
    ssr: false,
    loading: () => <p>Loading</p>,
  }
);
export default function EditPurchase() {
  return (
    <>
      <EditPurchaseComponent />
    </>
  );
}
