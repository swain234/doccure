"use client";

import dynamic from "next/dynamic";

const LoginComponent = dynamic(
  () => import("@/pages/authentication/login/login"),
  {
    ssr: false,
    loading: () => <p>Loading</p>,
  }
);
export default function Login() {
  return (
    <>
      <LoginComponent />
    </>
  );
}
