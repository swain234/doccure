"use client";

import dynamic from "next/dynamic";

const ProductCheckoutComponents = dynamic(
  () => import("@/pages/pharmacy-module/product-checkout/productCheckout"),
  {
    ssr: false,
    loading: () => <p>Loading Pages...</p>,
  }
);
export default function ProductCheckout() {
  return (
    <>
      <ProductCheckoutComponents />
    </>
  );
}
