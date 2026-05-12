"use client";

import dynamic from "next/dynamic";

const FormBasicInputsComponent = dynamic(
  () => import("@/pages/form-basic-inputs/formBasicInputs"),
  {
    ssr: false,
    loading: () => <p>Loading</p>,
  }
);
export default function FormBasicInputs() {
  return (
    <>
      <FormBasicInputsComponent />
    </>
  );
}
