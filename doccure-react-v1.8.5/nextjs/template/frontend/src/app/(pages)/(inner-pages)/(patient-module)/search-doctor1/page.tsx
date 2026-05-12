"use client";

import dynamic from "next/dynamic";

const SearchDoctorComponent = dynamic(
  () => import("@/pages/patient-module/searchdoctor/search-doctor1"),
  {
    ssr: false,
    loading: () => <p>Loading Home...</p>,
  }
);
export default function SearchDoctor1() {
  return (
    <>
      <SearchDoctorComponent />
    </>
  );
}
