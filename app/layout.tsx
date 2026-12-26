import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
  title: "Kishan Sakariya — Software Development Engineer",
  description: "Kishan Sakariya is a Software Development Engineer and Full Stack Developer building scalable backend systems, real-time platforms, payments, and AI automation.",
  robots: { index: true, follow: true },
  openGraph: {title:"Kishan Sakariya — Software Development Engineer",description:"Full Stack Developer · Backend & AI Engineering",type:"website"}
};
export default function RootLayout({children}:{children:React.ReactNode}) {
  return <html lang="en" suppressHydrationWarning><body>{children}</body></html>;
}
