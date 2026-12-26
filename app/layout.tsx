import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

const siteUrl = "https://kishan-sakariya-portfolio.vercel.app";
const title = "Kishan Sakariya — Software Engineer";
const description = "Software engineer building scalable, production-grade backend systems, event-driven microservices, real-time platforms, payments and generative AI tools.";
export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default:title, template:"%s | Kishan Sakariya" },
  description,
  keywords:["Kishan Sakariya","Software Engineer","Backend Engineer","Distributed Systems","Microservices","System Design","Node.js","TypeScript","Generative AI","Ahmedabad"],
  alternates:{canonical:"/"},
  robots: { index: true, follow: true },
  openGraph:{title,description,type:"website",url:siteUrl,siteName:"Kishan Sakariya",locale:"en_IN",images:[{url:"/social-card.jpg",width:1200,height:630,alt:"Kishan Sakariya — Software Engineer"}]},
  twitter:{card:"summary_large_image",title,description,images:["/social-card.jpg"]},
};
const person = {
  "@context":"https://schema.org",
  "@type":"Person",
  name:"Kishan Sakariya",
  url:siteUrl,
  image:siteUrl+"/kishan-sakariya.webp",
  jobTitle:"Software Engineer",
  sameAs:["https://github.com/kishansakariya18","https://www.linkedin.com/in/kishan-sakariya-00921a196/"],
  knowsAbout:["Backend Engineering","Distributed Systems","Microservices","Event-driven Architecture","Generative AI","Node.js","System Design"]
};
export default function RootLayout({children}:{children:React.ReactNode}) {
  return <html lang="en" suppressHydrationWarning><body><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(person).replace(/</g,"\\u003c")}}/>{children}<Analytics/></body></html>;
}
