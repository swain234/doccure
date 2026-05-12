"use client";

import dynamic from "next/dynamic";

const ProfileComponent = dynamic(() => import("@/pages/profile/profile"), {
  ssr: false,
  loading: () => <p>Loading</p>,
});
export default function Profile() {
  return (
    <>
      <ProfileComponent />
    </>
  );
}
