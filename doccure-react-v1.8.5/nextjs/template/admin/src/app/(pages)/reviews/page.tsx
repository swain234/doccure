"use client";

import dynamic from "next/dynamic";

const ReviewsComponent = dynamic(() => import("@/pages/reviews/reviews"), {
  ssr: false,
  loading: () => <p>Loading</p>,
});
export default function Reviews() {
  return (
    <>
      <ReviewsComponent />
    </>
  );
}
