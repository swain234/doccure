"use client";

import dynamic from "next/dynamic";

const CartComponents = dynamic(
  () => import("@/pages/pharmacy-module/cart/cart"),
  {
    ssr: false,
    loading: () => <p>Loading Pages...</p>,
  }
);
export default function Cart() {
  return (
    <>
      <CartComponents />
    </>
  );
}
