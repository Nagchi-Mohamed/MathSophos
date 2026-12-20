import { MetadataRoute } from "next";
import { prisma } from "@/lib/prisma";
import { getSiteUrl } from "@/lib/site-url";

export const revalidate = 3600; // Refresh sitemap every hour

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = getSiteUrl();
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${baseUrl}/`, lastModified: now, changeFrequency: "daily", priority: 1.0 },
    { url: `${baseUrl}/superieur`, lastModified: now, changeFrequency: "daily", priority: 0.95 },
    { url: `${baseUrl}/lessons`, lastModified: now, changeFrequency: "daily", priority: 0.9 },
    { url: `${baseUrl}/exercises`, lastModified: now, changeFrequency: "daily", priority: 0.9 },
    { url: `${baseUrl}/exams-controls`, lastModified: now, changeFrequency: "daily", priority: 0.9 },
    { url: `${baseUrl}/fiches`, lastModified: now, changeFrequency: "weekly", priority: 0.85 },
    { url: `${baseUrl}/classrooms`, lastModified: now, changeFrequency: "weekly", priority: 0.8 },
    { url: `${baseUrl}/calculators`, lastModified: now, changeFrequency: "monthly", priority: 0.75 },
    { url: `${baseUrl}/calculators/scientific`, lastModified: now, changeFrequency: "monthly", priority: 0.65 },
    { url: `${baseUrl}/calculators/algebra`, lastModified: now, changeFrequency: "monthly", priority: 0.65 },
    { url: `${baseUrl}/calculators/derivative`, lastModified: now, changeFrequency: "monthly", priority: 0.65 },
    { url: `${baseUrl}/calculators/integral`, lastModified: now, changeFrequency: "monthly", priority: 0.65 },
    { url: `${baseUrl}/calculators/matrix`, lastModified: now, changeFrequency: "monthly", priority: 0.65 },
    { url: `${baseUrl}/forum`, lastModified: now, changeFrequency: "daily", priority: 0.7 },
    { url: `${baseUrl}/tutorials`, lastModified: now, changeFrequency: "weekly", priority: 0.7 },
  ];

  try {
    const [lessons, series, exams] = await Promise.all([
      prisma.lesson.findMany({
        where: { status: "PUBLISHED" },
        select: { slug: true, updatedAt: true },
        orderBy: { updatedAt: "desc" },
        take: 1000,
      }),
      prisma.series.findMany({
        where: { public: true },
        select: { id: true, updatedAt: true },
        orderBy: { updatedAt: "desc" },
        take: 1000,
      }),
      prisma.exam.findMany({
        select: { id: true, updatedAt: true },
        orderBy: { updatedAt: "desc" },
        take: 1000,
      }),
    ]);

    const lessonRoutes: MetadataRoute.Sitemap = lessons.map((lesson) => ({
      url: `${baseUrl}/lessons/${encodeURIComponent(lesson.slug)}`,
      lastModified: lesson.updatedAt,
      changeFrequency: "weekly",
      priority: 0.8,
    }));

    const seriesRoutes: MetadataRoute.Sitemap = series.map((item) => ({
      url: `${baseUrl}/exercises/${encodeURIComponent(item.id)}`,
      lastModified: item.updatedAt,
      changeFrequency: "weekly",
      priority: 0.75,
    }));

    const examRoutes: MetadataRoute.Sitemap = exams.map((exam) => ({
      url: `${baseUrl}/exams-controls/${encodeURIComponent(exam.id)}`,
      lastModified: exam.updatedAt,
      changeFrequency: "monthly",
      priority: 0.75,
    }));

    return [...staticRoutes, ...lessonRoutes, ...seriesRoutes, ...examRoutes];
  } catch (error) {
    console.warn("[Sitemap] Falling back to static routes:", error);
    return staticRoutes;
  }
}
