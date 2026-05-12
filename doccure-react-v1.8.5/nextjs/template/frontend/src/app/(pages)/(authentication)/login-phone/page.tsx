"use client";

import dynamic from "next/dynamic";

const LoginPhoneComponents = dynamic(
  () => import("@/pages/authentication/login/login-phone"),
  {
    ssr: false,
    loading: () => <p>Loading Pages...</p>,
  }
);
export default function LoginPhone() {
  return (
    <>
      <LoginPhoneComponents />
    </>
  );
}
