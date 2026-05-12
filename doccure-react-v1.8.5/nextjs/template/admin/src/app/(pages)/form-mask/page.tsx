"use client";

import dynamic from "next/dynamic";

const FormMaskComponent = dynamic(() => import("@/pages/form-mask/formMask"), {
  ssr: false,
  loading: () => <p>Loading</p>,
});
export default function FormMask() {
  return (
    <>
      <FormMaskComponent />
    </>
  );
}
