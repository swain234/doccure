"use client";

import dynamic from "next/dynamic";

const LoginEmailComponents = dynamic(
  () => import("@/pages/authentication/login/login-email"),
  {
    ssr: false,
    loading: () => <p>Loading Pages...</p>,
  }
);
export default function LoginEmail() {
  return (
    <>
      <LoginEmailComponents />
    </>
  );
}
