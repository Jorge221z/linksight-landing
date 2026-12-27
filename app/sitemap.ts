import { MetadataRoute } from "next"
import { getAllPosts } from "@/lib/blog"

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://linksightapp.com"
  const posts = getAllPosts()

  const blogPostUrls: MetadataRoute.Sitemap = posts.map((post) => ({
    url: `${baseUrl}/blog/${post.slug}`,
    lastModified: new Date(post.publishDate),
    changeFrequency: "monthly",
    priority: 0.7,
  }))

  return [
    {
      url: baseUrl,
      lastModified: "2026-12-27",
      changeFrequency: "weekly",
      priority: 1.0,
    },
    {
      url: `${baseUrl}/blog`,
      lastModified: "2026-12-23",
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/pricing`,
      lastModified: "2026-12-22",
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/changelog`,
      lastModified: "2026-12-23",
      changeFrequency: "weekly",
      priority: 0.8,
    },
    ...blogPostUrls,
    {
      url: `${baseUrl}/privacy`,
      lastModified: "2026-12-23",
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${baseUrl}/terms`,
      lastModified: "2026-12-23",
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${baseUrl}/account-deletion`,
      lastModified: "2026-12-23",
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ]
}
