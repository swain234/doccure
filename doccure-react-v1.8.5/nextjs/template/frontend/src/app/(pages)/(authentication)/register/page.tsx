"use client";

import dynamic from "next/dynamic";

const RegisterComponents = dynamic(
  () => import("@/pages/authentication/register"),
  {
    ssr: false,
    loading: () => <p>Loading Pages...</p>,
  }
);
export default function Register() {
  return (
    <>
      <RegisterComponents />
    </>
  );
}
