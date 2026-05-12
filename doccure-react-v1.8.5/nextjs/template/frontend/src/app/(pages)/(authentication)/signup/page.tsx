"use client";

import dynamic from "next/dynamic";

const SignupComponents = dynamic(
  () => import("@/pages/authentication/signup"),
  {
    ssr: false,
    loading: () => <p>Loading Pages...</p>,
  }
);
export default function Signup() {
  return (
    <>
      <SignupComponents />
    </>
  );
}
