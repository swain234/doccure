"use client";

import dynamic from "next/dynamic";

const FormInputGroupsComponent = dynamic(
  () => import("@/pages/form-input-groups/formInputGroups"),
  {
    ssr: false,
    loading: () => <p>Loading</p>,
  }
);
export default function FormInputGroups() {
  return (
    <>
      <FormInputGroupsComponent />
    </>
  );
}
