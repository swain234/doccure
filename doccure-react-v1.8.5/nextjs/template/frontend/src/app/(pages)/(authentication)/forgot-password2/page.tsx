"use client";

import dynamic from "next/dynamic";

const ForgotPassword2Components = dynamic(
  () => import("@/pages/authentication/forgot-password2"),
  {
    ssr: false,
    loading: () => <p>Loading Pages...</p>,
  }
);
export default function ForgotPassword2() {
  return (
    <>
      <ForgotPassword2Components />
    </>
  );
}
