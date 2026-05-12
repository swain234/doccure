"use client";

import dynamic from "next/dynamic";

const ForgotPasswordComponents = dynamic(
  () => import("@/pages/authentication/forgot-password"),
  {
    ssr: false,
    loading: () => <p>Loading Pages...</p>,
  }
);
export default function Comingsoon() {
  return (
    <>
      <ForgotPasswordComponents />
    </>
  );
}
