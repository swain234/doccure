"use client";

import dynamic from "next/dynamic";

const EditProductComponent = dynamic(
  () => import("@/pages/edit-product/editProduct"),
  {
    ssr: false,
    loading: () => <p>Loading</p>,
  }
);
export default function EditProduct() {
  return (
    <>
      <EditProductComponent />
    </>
  );
}
