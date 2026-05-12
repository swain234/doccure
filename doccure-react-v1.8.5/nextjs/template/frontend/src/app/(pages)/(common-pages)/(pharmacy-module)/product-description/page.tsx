"use client";

import dynamic from "next/dynamic";

const ProductDescriptionComponents = dynamic(
  () => import("@/pages/pharmacy-module/product-description/productDescription"),
  {
    ssr: false,
    loading: () => <p>Loading Pages...</p>,
  }
);
export default function ProductDescription() {
  return (
    <>
      <ProductDescriptionComponents />
    </>
  );
}
