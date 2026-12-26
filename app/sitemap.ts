import type { MetadataRoute } from "next";
import { profile } from "../data/profile";
export const dynamic = "force-static";
export default function sitemap():MetadataRoute.Sitemap {
  const base="https://kishan-sakariya-portfolio.vercel.app";
  return [{url:base+"/",priority:1,changeFrequency:"monthly"},...profile.projects.map(p=>({url:base+"/projects/"+p.slug+"/",priority:.8,changeFrequency:"monthly" as const}))];
}
