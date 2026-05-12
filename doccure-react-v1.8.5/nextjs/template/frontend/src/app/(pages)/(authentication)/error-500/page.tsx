"use client";

import dynamic from "next/dynamic";

const Error500Components = dynamic(
  () => import("@/pages/authentication/error-500/error500"),
  {
    ssr: false,
    loading: () => <p>Loading Pages...</p>,
  }
);
export default function Error500() {
  return (
    <>
      <Error500Components />
    </>
  );
}
