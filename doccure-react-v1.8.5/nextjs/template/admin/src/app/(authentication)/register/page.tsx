"use client";

import dynamic from "next/dynamic";

const RegisterComponent = dynamic(
  () => import("@/pages/authentication/register/register"),
  {
    ssr: false,
    loading: () => <p>Loading</p>,
  }
);
export default function Regsiter() {
  return (
    <>
      <RegisterComponent />
    </>
  );
}
