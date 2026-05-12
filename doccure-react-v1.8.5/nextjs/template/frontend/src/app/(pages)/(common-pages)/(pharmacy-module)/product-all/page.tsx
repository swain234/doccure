"use client";

import dynamic from "next/dynamic";

const ProductAllComponents = dynamic(
  () => import("@/pages/pharmacy-module/product-all/productAll"),
  {
    ssr: false,
    loading: () => <p>Loading Pages...</p>,
  }
);
export default function ProductAll() {
  return (
    <>
      <ProductAllComponents />
    </>
  );
}
