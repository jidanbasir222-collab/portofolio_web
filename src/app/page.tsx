import { getPortfolioData } from "@/lib/data";
import { fetchGitHubPortfolioData } from "@/lib/github";
import { getSiteUrl } from "@/lib/env";
import { PortfolioShell } from "@/components/portfolio/portfolio-shell";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const data = await getPortfolioData();
  const github = await fetchGitHubPortfolioData(data.profile.githubUsername);
  const siteUrl = data.settings.canonicalUrl || getSiteUrl();

  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: data.profile.fullName,
    alternateName: data.profile.nickname,
    jobTitle: data.profile.titleEn,
    description: data.profile.taglineEn,
    url: siteUrl,
    email: data.profile.email,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Depok",
      addressCountry: "Indonesia",
    },
    alumniOf: {
      "@type": "EducationalOrganization",
      name: "SMK Taruna Bhakti",
    },
    sameAs: data.socialLinks
      .map((s) => s.url)
      .filter((url) => url.startsWith("http")),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
      />
      <PortfolioShell data={data} github={github} />
    </>
  );
}
