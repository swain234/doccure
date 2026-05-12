"use client";

import dynamic from "next/dynamic";

const OrderComponent = dynamic(() => import("@/pages/purchase/order"), {
  ssr: false,
  loading: () => <p>Loading</p>,
});
export default function Order() {
  return (
    <>
      <OrderComponent />
    </>
  );
}
