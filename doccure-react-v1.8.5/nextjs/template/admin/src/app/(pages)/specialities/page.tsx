"use client";
import dynamic from "next/dynamic";
const SpecialitiesComponent = dynamic(
  () => import("@/pages/specialities/specialities"),
  {
    ssr: false,
    loading: () => <p>Loading</p>,
  }
);
export default function Specialities() {
  return (
    <>
      <SpecialitiesComponent />
    </>
  );
}
