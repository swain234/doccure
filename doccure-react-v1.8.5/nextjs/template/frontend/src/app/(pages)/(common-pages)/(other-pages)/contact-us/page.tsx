"use client";

import dynamic from "next/dynamic";

const ContactUsComponents = dynamic(
  () => import("@/pages/other-pages/contact-us/contactUs"),
  {
    ssr: false,
    loading: () => <p>Loading Pages...</p>,
  }
);
export default function ContactUs() {
  return (
    <>
      <ContactUsComponents />
    </>
  );
}
