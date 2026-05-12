"use client";

import dynamic from "next/dynamic";

const VoiceCallComponents = dynamic(
  () => import("@/pages/pharmacy-module/voice-call/voiceCall"),
  {
    ssr: false,
    loading: () => <p>Loading Pages...</p>,
  }
);
export default function VoiceCall() {
  return (
    <>
      <VoiceCallComponents />
    </>
  );
}
