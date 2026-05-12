"use client";

import dynamic from "next/dynamic";

const CheckoutComponent = dynamic(
  () => import("@/pages/patient-module/checkout/checkout"),
  {
    ssr: false,
    loading: () => <p>Loading Home...</p>,
  }
);
export default function Checkout() {
  return (
    <>
      <CheckoutComponent />
    </>
  );
}
