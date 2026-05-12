"use client";

import dynamic from "next/dynamic";

const SignupSuccessComponents = dynamic(
  () => import("@/pages/authentication/signup-success"),
  {
    ssr: false,
    loading: () => <p>Loading Pages...</p>,
  }
);
export default function Comingsoon() {
  return (
    <>
      <SignupSuccessComponents />
    </>
  );
}
