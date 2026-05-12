"use client";

import dynamic from "next/dynamic";

const LoginComponents = dynamic(
  () => import("@/pages/authentication/login/login"),
  {
    ssr: false,
    loading: () => <p>Loading Pages...</p>,
  }
);
export default function Login() {
  return (
    <>
      <LoginComponents />
    </>
  );
}
