import { MetadataRoute } from "next";
export default function sitemap(): MetadataRoute.Sitemap {
 const baseUrl="https://www.domiermahan.com", lastModified=new Date();
 return ["","/about","/products","/technology","/specs","/installation","/testimonials","/contact"].map((path)=>({
  url:baseUrl+path,lastModified,changeFrequency:path==="/products"?"weekly":"monthly",
  priority:path===""?1:(path==="/products"||path==="/contact"?0.9:0.7)
 }));
}