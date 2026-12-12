import type { MetadataRoute } from "next";
import { assertContentIntegrity } from "@/lib/practice/content-audit";
import { blogPosts } from "@/data/blog";
export default function sitemap():MetadataRoute.Sitemap{
 assertContentIntegrity();
 const base="https://cppvalley.com";
 const statics=["","/courses/hft","/courses/ai","/videos","/blog"].map((path,i)=>({url:base+path,changeFrequency:"weekly" as const,priority:i===0?1:0.85}));
 const posts=blogPosts.map(p=>({url:base+"/blog/"+p.slug,lastModified:new Date(p.publishedAt+"T00:00:00Z"),changeFrequency:"monthly" as const,priority:0.72}));
 return [...statics,...posts];
}
