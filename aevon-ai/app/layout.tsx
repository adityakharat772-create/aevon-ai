import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL || "https://aevon.ai"),
  title: { default: "AEVON AI — Your Business, Automated by AI", template: "%s | AEVON AI" },
  description: "A unified AI automation workspace for businesses of every size. Build with AI employees, workflows and human-controlled operations.",
  applicationName: "AEVON AI",
  openGraph: { title: "AEVON AI — Your Business, Automated by AI", description: "AI employees and business automation in one workspace.", siteName: "AEVON AI", type: "website" },
  icons: { icon: "/aevon-mark.svg" }
};
export default function RootLayout({ children }: Readonly<{children: React.ReactNode}>) {
  return <html lang="en"><body>{children}</body></html>;
}
