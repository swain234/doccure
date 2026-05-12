"use client";

import dynamic from "next/dynamic";

const Error404Component = dynamic(
  () => import("@/pages/authentication/error-404/error404"),
  {
    ssr: false,
    loading: () => <p>Loading</p>,
  }
);
export default function Error404() {
  return (
    <>
      <Error404Component />
    </>
  );
}
