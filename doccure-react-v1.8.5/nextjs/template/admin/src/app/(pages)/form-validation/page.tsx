"use client";

import dynamic from "next/dynamic";

const FormValidationComponent = dynamic(
  () => import("@/pages/form-validation/formValidation"),
  {
    ssr: false,
    loading: () => <p>Loading</p>,
  }
);
export default function FormValidation() {
  return (
    <>
      <FormValidationComponent />
    </>
  );
}
