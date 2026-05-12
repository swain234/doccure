"use client";

import dynamic from "next/dynamic";

const PaymentSuccessComponents = dynamic(
  () => import("@/pages/pharmacy-module/payment-success/paymentSuccess"),
  {
    ssr: false,
    loading: () => <p>Loading Pages...</p>,
  }
);
export default function PaymentSuccess() {
  return (
    <>
      <PaymentSuccessComponents />
    </>
  );
}
