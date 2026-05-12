"use client";

import dynamic from "next/dynamic";

const FormVerticalComponent = dynamic(
  () => import("@/pages/form-vertical/formVertical"),
  {
    ssr: false,
    loading: () => <p>Loading</p>,
  }
);
export default function FormVertical() {
  return (
    <>
      <FormVerticalComponent />
    </>
  );
}
