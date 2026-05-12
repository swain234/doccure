"use client";

import dynamic from "next/dynamic";

const EmailOtpComponents = dynamic(
  () => import("@/pages/authentication/email-otp"),
  {
    ssr: false,
    loading: () => <p>Loading Pages...</p>,
  }
);
export default function EmailOtp() {
  return (
    <>
      <EmailOtpComponents />
    </>
  );
}
