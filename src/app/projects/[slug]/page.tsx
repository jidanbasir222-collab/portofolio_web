import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getPortfolioData, getProjectBySlug } from "@/lib/data";
import { getSiteUrl } from "@/lib/env";
import { ProjectCaseStudyView } from "@/components/portfolio/project-case-study-view";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const [{ project }, { profile, settings }] = await Promise.all([
    getProjectBySlug(slug),
    getPortfolioData(),
  ]);

  if (!project) {
    return { title: "Project Not Found" };
  }

  const siteUrl = settings.canonicalUrl || getSiteUrl();
  const title = `${project.title} — Case Study`;

  return {
    title,
    description: project.shortDescEn,
    alternates: {
      canonical: `/projects/${project.slug}`,
    },
    openGraph: {
      type: "article",
      url: `${siteUrl}/projects/${project.slug}`,
      title,
      description: project.shortDescEn,
      ...(project.thumbnailUrl ? { images: [{ url: project.thumbnailUrl }] } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: project.shortDescEn,
    },
    authors: [{ name: profile.fullName }],
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [{ project, prevProject, nextProject }, portfolio] = await Promise.all([
    getProjectBySlug(slug),
    getPortfolioData(),
  ]);

  if (!project) {
    notFound();
  }

  const siteUrl = portfolio.settings.canonicalUrl || getSiteUrl();
  const projectJsonLd = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.title,
    description: project.shortDescEn,
    url: `${siteUrl}/projects/${project.slug}`,
    author: {
      "@type": "Person",
      name: portfolio.profile.fullName,
    },
    keywords: project.techStack.join(", "),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(projectJsonLd) }}
      />
      <ProjectCaseStudyView
        project={project}
        allProjects={portfolio.projects}
        prevProject={prevProject}
        nextProject={nextProject}
        profile={portfolio.profile}
        socialLinks={portfolio.socialLinks}
      />
    </>
  );
}
