import type { Metadata } from "next";
import "../../node_modules/bootstrap/dist/css/bootstrap.min.css";
import "../../node_modules/@fortawesome/fontawesome-free/css/fontawesome.min.css";
import "../../node_modules/@fortawesome/fontawesome-free/css/all.min.css";
import { ReduxProvider } from "@/core/redux/providers";
import '../style/css/feathericon.min.css'
import "../style/scss/main.scss";
import BootstrapJs from "@/components/bootstrap-js/bootstrapjs";

export const metadata: Metadata = {
  title: "Doccure",
  description:
    "The responsive professional Doccure template offers many features, like scheduling appointments with  top doctors, clinics, and hospitals via voice, video call & chat.",
  keywords:
    "practo clone, doccure, doctor appointment, Practo clone html template, doctor booking template",
  authors: [{ name: "Dreams Technologies" }],
  icons: {
    icon: "favicon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <ReduxProvider>{children}</ReduxProvider>

        <BootstrapJs />
      </body>
    </html>
  );
}
