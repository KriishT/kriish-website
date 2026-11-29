import { work } from "@/content/site";
import { notFound } from "next/navigation";
import { shareCard } from "@/components/share-card";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Kriish Tiwari · Selected work";
export default async function Image({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = work.find((p) => p.slug === slug);
  if (!project) notFound();
  return shareCard(project.name, project.hook);
}
