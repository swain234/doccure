import "../../node_modules/bootstrap/dist/css/bootstrap.min.css";
import "../app/globals.scss";
import '../style/css/iconsax.css'
import '../style/css/feather.css'
import "../../node_modules/@fortawesome/fontawesome-free/css/fontawesome.min.css";
import "../../node_modules/@fortawesome/fontawesome-free/css/all.min.css";
import BootstrapJs from "@/components/bootstrap-js/bootstrapjs";
import { ReduxProvider } from "@/core/redux/providers";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Doccure",
  description:
    "The responsive professional Doccure template offers many features, like scheduling appointments with top doctors, clinics, and hospitals via voice, video call & chat.",
  keywords:
    "practo clone, doccure, doctor appointment, Practo clone html template, doctor booking template",
  authors: [{ name: "Dreams Technologies" }],
  icons: {
    icon: "favicon.png",
    apple: "apple-icon.png",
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
        <ReduxProvider>
          {children}
          <BootstrapJs />
        </ReduxProvider>
      </body>
    </html>
  );
}
