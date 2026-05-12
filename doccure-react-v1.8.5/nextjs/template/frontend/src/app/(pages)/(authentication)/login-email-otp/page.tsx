"use client";

import dynamic from "next/dynamic";

const LoginEmailOtpComponents = dynamic(
  () => import("@/pages/authentication/login-email-otp"),
  {
    ssr: false,
    loading: () => <p>Loading Pages...</p>,
  }
);
export default function LoginEmail() {
  return (
    <>
      <LoginEmailOtpComponents />
    </>
  );
}
