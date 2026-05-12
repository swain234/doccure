"use client";

import dynamic from "next/dynamic";

const FavouritesComponent = dynamic(
  () => import("@/pages/patient-module/favourites/favourites"),
  {
    ssr: false,
    loading: () => <p>Loading Home...</p>,
  }
);
export default function Favourites() {
  return (
    <>
      <FavouritesComponent />
    </>
  );
}
