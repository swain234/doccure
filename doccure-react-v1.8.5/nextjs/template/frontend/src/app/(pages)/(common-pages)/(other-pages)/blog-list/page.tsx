"use client";

import dynamic from "next/dynamic";

const BlogListComponent = dynamic(() => import("@/pages/blog/blogList"), {
  ssr: false,
  loading: () => <p>Loading</p>,
});
export default function BlogList() {
  return (
    <>
      <BlogListComponent />
    </>
  );
}
