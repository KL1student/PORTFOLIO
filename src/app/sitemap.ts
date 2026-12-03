import type { MetadataRoute } from "next";
import { projectsData } from "@/data/projects";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://shivanandhv.vercel.app";
  const projectEntries = Object.keys(projectsData).map((id) => ({
    url: `${baseUrl}/project/${id}`,
    changeFrequency: "monthly" as const,
    priority: 0.8
  }));

  return [
    {
      url: baseUrl,
      changeFrequency: "monthly",
      priority: 1
    },
    ...projectEntries
  ];
}
