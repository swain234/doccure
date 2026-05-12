"use client";

import dynamic from "next/dynamic";

const ForgotPasswordComponent = dynamic(
  () => import("@/pages/authentication/forgot-password/forgotPassword"),
  {
    ssr: false,
    loading: () => <p>Loading</p>,
  }
);
export default function ForgotPassword() {
  return (
    <>
      <ForgotPasswordComponent />
    </>
  );
}
