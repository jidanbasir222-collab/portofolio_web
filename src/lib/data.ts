import { prisma, isDatabaseConfigured } from "@/lib/prisma";
import { safeJsonParse } from "@/lib/utils";
import {
  buildDefaultBundle,
  DEFAULT_CATEGORIES,
  DEFAULT_EDUCATIONS,
  DEFAULT_EXPERIENCES,
  DEFAULT_PROJECTS,
  DEFAULT_SERVICES,
  DEFAULT_SKILL_CATEGORIES,
  DEFAULT_SOCIAL_LINKS,
} from "@/lib/default-portfolio-data";

export interface ProfileDTO {
  id: string;
  fullName: string;
  nickname: string;
  titleEn: string;
  titleId: string;
  taglineEn: string;
  taglineId: string;
  shortIntroEn: string;
  shortIntroId: string;
  bioEn: string;
  bioId: string;
  philosophyEn: string;
  philosophyId: string;
  focusEn: string;
  focusId: string;
  goalsEn: string;
  goalsId: string;
  strengthsEn: string[];
  strengthsId: string[];
  interestsEn: string[];
  interestsId: string[];
  location: string;
  educationSummaryEn: string;
  educationSummaryId: string;
  availabilityStatus: string;
  availabilityTextEn: string;
  availabilityTextId: string;
  avatarUrl: string | null;
  cvUrl: string | null;
  githubUsername: string;
  email: string;
  phone: string | null;
  whatsapp: string | null;
}

export interface ProjectDTO {
  id: string;
  slug: string;
  title: string;
  subtitleEn: string;
  subtitleId: string;
  shortDescEn: string;
  shortDescId: string;
  overviewEn: string;
  overviewId: string;
  backgroundEn: string;
  backgroundId: string;
  problemEn: string;
  problemId: string;
  objectivesEn: string;
  objectivesId: string;
  roleEn: string;
  roleId: string;
  processEn: string;
  processId: string;
  challengesEn: string;
  challengesId: string;
  solutionsEn: string;
  solutionsId: string;
  outcomesEn: string;
  outcomesId: string;
  featuresEn: string[];
  featuresId: string[];
  techStack: string[];
  status: "CONCEPT" | "IN_DEVELOPMENT" | "COMPLETED" | "ARCHIVED";
  featured: boolean;
  thumbnailUrl: string | null;
  githubUrl: string | null;
  liveUrl: string | null;
  year: string;
  sortOrder: number;
  isVisible: boolean;
  categoryId: string;
  category: {
    id: string;
    slug: string;
    nameEn: string;
    nameId: string;
  };
  images: {
    id: string;
    url: string;
    captionEn: string | null;
    captionId: string | null;
    sortOrder: number;
  }[];
}

export interface SkillCategoryDTO {
  id: string;
  slug: string;
  nameEn: string;
  nameId: string;
  sortOrder: number;
  skills: {
    id: string;
    name: string;
    slug: string;
    iconKey: string;
    logoUrl: string | null;
    levelEn: string;
    levelId: string;
    descriptionEn: string;
    descriptionId: string;
    sortOrder: number;
  }[];
}

export interface ExperienceDTO {
  id: string;
  roleEn: string;
  roleId: string;
  organization: string;
  location: string;
  type: "INTERNSHIP" | "PROJECT" | "CAREER_GOAL" | "FREELANCE" | "FULLTIME";
  startDate: string;
  endDate: string;
  isCurrent: boolean;
  descriptionEn: string;
  descriptionId: string;
  responsibilitiesEn: string[];
  responsibilitiesId: string[];
  techStack: string[];
  imageUrl: string | null;
  sortOrder: number;
}

export interface EducationDTO {
  id: string;
  institution: string;
  degreeEn: string;
  degreeId: string;
  fieldEn: string;
  fieldId: string;
  location: string;
  startDate: string;
  endDate: string;
  isCurrent: boolean;
  descriptionEn: string;
  descriptionId: string;
  highlightsEn: string[];
  highlightsId: string[];
  imageUrl: string | null;
  sortOrder: number;
}

export interface CertificateDTO {
  id: string;
  titleEn: string;
  titleId: string;
  issuer: string;
  issueDate: string;
  credentialId: string | null;
  verificationUrl: string | null;
  imageUrl: string | null;
  descriptionEn: string | null;
  descriptionId: string | null;
  sortOrder: number;
}

export interface ServiceDTO {
  id: string;
  slug: string;
  titleEn: string;
  titleId: string;
  descriptionEn: string;
  descriptionId: string;
  deliverablesEn: string[];
  deliverablesId: string[];
  iconKey: string;
  sortOrder: number;
}

export interface SocialLinkDTO {
  id: string;
  platform: string;
  label: string;
  url: string;
  handle: string;
  iconKey: string;
  sortOrder: number;
  isVisible: boolean;
}

export interface SiteSettingsDTO {
  id: string;
  siteTitleEn: string;
  siteTitleId: string;
  metaDescriptionEn: string;
  metaDescriptionId: string;
  ogImageUrl: string | null;
  canonicalUrl: string | null;
  keywordsEn: string;
  keywordsId: string;
  defaultTheme: "dark" | "light" | "system";
  defaultLocale: "en" | "id";
  sectionOrder: string[];
  sectionVisibility: Record<string, boolean>;
  enableTerminal: boolean;
  enable3D: boolean;
  enableCustomCursor: boolean;
}

export interface PortfolioDataBundle {
  profile: ProfileDTO;
  settings: SiteSettingsDTO;
  categories: { id: string; slug: string; nameEn: string; nameId: string; sortOrder: number }[];
  projects: ProjectDTO[];
  skillCategories: SkillCategoryDTO[];
  experiences: ExperienceDTO[];
  educations: EducationDTO[];
  certificates: CertificateDTO[];
  services: ServiceDTO[];
  socialLinks: SocialLinkDTO[];
}

export const DEFAULT_PROFILE: ProfileDTO = {
  id: "default-profile",
  fullName: "Ahmad Zaidan Basir",
  nickname: "Zidan",
  titleEn: "Full Stack Developer & Creative Developer",
  titleId: "Full Stack Developer & Creative Developer",
  taglineEn: "I build digital experiences that combine functionality, creativity, and technology.",
  taglineId: "Saya membangun pengalaman digital yang memadukan fungsionalitas, kreativitas, dan teknologi.",
  shortIntroEn:
    "Software engineering student at SMK Taruna Bhakti based in Depok, Indonesia. Focused on crafting reliable full-stack systems, thoughtful interfaces, and interactive web experiences.",
  shortIntroId:
    "Siswa Rekayasa Perangkat Lunak di SMK Taruna Bhakti, berdomisili di Depok, Indonesia. Berfokus membangun sistem full-stack yang andal, antarmuka yang matang, dan pengalaman web interaktif.",
  bioEn:
    "I am Ahmad Zaidan Basir (Zidan), based in Depok, Indonesia, studying Software Engineering (Rekayasa Perangkat Lunak) at SMK Taruna Bhakti.",
  bioId:
    "Saya Ahmad Zaidan Basir (Zidan), berdomisili di Depok, Indonesia, menempuh pendidikan Rekayasa Perangkat Lunak di SMK Taruna Bhakti.",
  philosophyEn: "Great software respects both engineering rigor and human perception.",
  philosophyId: "Perangkat lunak yang baik menghargai ketelitian teknis sekaligus persepsi pengguna.",
  focusEn: "Full-stack web architecture with Next.js, TypeScript, Prisma, and MySQL.",
  focusId: "Arsitektur web full-stack dengan Next.js, TypeScript, Prisma, dan MySQL.",
  goalsEn: "Collaborate with engineering teams and build high-craft digital products.",
  goalsId: "Berkolaborasi dengan tim rekayasa dan membangun produk digital berkualitas tinggi.",
  strengthsEn: ["Full-Stack Architecture", "UI/UX Attention to Detail", "Problem Solving"],
  strengthsId: ["Arsitektur Full-Stack", "Ketelitian UI/UX", "Pemecahan Masalah"],
  interestsEn: ["Web Development", "Mobile Development", "UI/UX Design", "Software Engineering", "Interactive Digital Experiences"],
  interestsId: ["Pengembangan Web", "Pengembangan Mobile", "Desain UI/UX", "Rekayasa Perangkat Lunak", "Pengalaman Digital Interaktif"],
  location: "Depok, Indonesia",
  educationSummaryEn: "SMK Taruna Bhakti — Software Engineering (RPL)",
  educationSummaryId: "SMK Taruna Bhakti — Rekayasa Perangkat Lunak (RPL)",
  availabilityStatus: "AVAILABLE",
  availabilityTextEn: "Open to Internship, Freelance & Collaboration",
  availabilityTextId: "Terbuka untuk Magang, Freelance & Kolaborasi",
  avatarUrl: "/images/profile.png",
  cvUrl: null,
  githubUsername: "jidanbasir222-collab",
  email: "jidanbasir222@gmail.com",
  phone: null,
  whatsapp: null,
};

function withGitHubFallback(
  profile: ProfileDTO,
  socialLinks: SocialLinkDTO[],
): SocialLinkDTO[] {
  if (
    !profile.githubUsername ||
    socialLinks.some((link) => link.platform.toLowerCase() === "github")
  ) {
    return socialLinks;
  }

  return [
    ...socialLinks,
    {
      id: "default-github-link",
      platform: "github",
      label: "GitHub",
      url: `https://github.com/${profile.githubUsername}`,
      handle: `@${profile.githubUsername}`,
      iconKey: "github",
      sortOrder: 1,
      isVisible: true,
    },
  ];
}

export const DEFAULT_SETTINGS: SiteSettingsDTO = {
  id: "default-settings",
  siteTitleEn: "Ahmad Zaidan Basir — Full Stack & Creative Developer",
  siteTitleId: "Ahmad Zaidan Basir — Full Stack & Creative Developer",
  metaDescriptionEn: "Personal portfolio of Ahmad Zaidan Basir (Zidan), Full Stack Developer and Creative Developer from Depok, Indonesia.",
  metaDescriptionId: "Portofolio pribadi Ahmad Zaidan Basir (Zidan), Full Stack Developer dan Creative Developer asal Depok, Indonesia.",
  ogImageUrl: null,
  canonicalUrl: null,
  keywordsEn: "Ahmad Zaidan Basir, Zidan, Full Stack Developer, Creative Developer, Portfolio",
  keywordsId: "Ahmad Zaidan Basir, Zidan, Full Stack Developer, Creative Developer, Portofolio",
  defaultTheme: "dark",
  defaultLocale: "en",
  sectionOrder: ["hero", "about", "skills", "projects", "experience", "certificates", "services", "github", "terminal", "contact"],
  sectionVisibility: {
    hero: true,
    about: true,
    skills: true,
    projects: true,
    experience: true,
    certificates: true,
    services: true,
    github: true,
    terminal: true,
    contact: true,
  },
  enableTerminal: true,
  enable3D: true,
  enableCustomCursor: true,
};

export async function getPortfolioData(): Promise<PortfolioDataBundle> {
  if (!isDatabaseConfigured()) {
    return buildDefaultBundle(DEFAULT_PROFILE, DEFAULT_SETTINGS);
  }

  try {
    const [
      profileRow,
      settingsRow,
      categories,
      projectRows,
      skillCategoryRows,
      experienceRows,
      educationRows,
      certificateRows,
      serviceRows,
      socialLinks,
    ] = await Promise.all([
      prisma.profile.findFirst(),
      prisma.siteSettings.findFirst(),
      prisma.projectCategory.findMany({ orderBy: { sortOrder: "asc" } }),
      prisma.project.findMany({
        where: { isVisible: true },
        include: {
          category: { select: { id: true, slug: true, nameEn: true, nameId: true } },
          images: { orderBy: { sortOrder: "asc" } },
        },
        orderBy: [{ featured: "desc" }, { sortOrder: "asc" }],
      }),
      prisma.skillCategory.findMany({
        include: {
          skills: { where: { isVisible: true }, orderBy: { sortOrder: "asc" } },
        },
        orderBy: { sortOrder: "asc" },
      }),
      prisma.experience.findMany({ where: { isVisible: true }, orderBy: { sortOrder: "asc" } }),
      prisma.education.findMany({ where: { isVisible: true }, orderBy: { sortOrder: "asc" } }),
      prisma.certificate.findMany({ where: { isVisible: true }, orderBy: { sortOrder: "asc" } }),
      prisma.service.findMany({ where: { isVisible: true }, orderBy: { sortOrder: "asc" } }),
      prisma.socialLink.findMany({ where: { isVisible: true }, orderBy: { sortOrder: "asc" } }),
    ]);

    const profile: ProfileDTO = profileRow
      ? {
          ...profileRow,
          avatarUrl: profileRow.avatarUrl || DEFAULT_PROFILE.avatarUrl,
          githubUsername: profileRow.githubUsername || DEFAULT_PROFILE.githubUsername,
          email: profileRow.email || DEFAULT_PROFILE.email,
          strengthsEn: safeJsonParse<string[]>(profileRow.strengthsEn, []),
          strengthsId: safeJsonParse<string[]>(profileRow.strengthsId, []),
          interestsEn: safeJsonParse<string[]>(profileRow.interestsEn, []),
          interestsId: safeJsonParse<string[]>(profileRow.interestsId, []),
        }
      : DEFAULT_PROFILE;

    const settings: SiteSettingsDTO = settingsRow
      ? {
          ...settingsRow,
          defaultTheme: (settingsRow.defaultTheme as "dark" | "light" | "system") || "dark",
          defaultLocale: (settingsRow.defaultLocale as "en" | "id") || "en",
          sectionOrder: safeJsonParse<string[]>(settingsRow.sectionOrder, DEFAULT_SETTINGS.sectionOrder),
          sectionVisibility: safeJsonParse<Record<string, boolean>>(settingsRow.sectionVisibility, DEFAULT_SETTINGS.sectionVisibility),
        }
      : DEFAULT_SETTINGS;

    const isUnseeded = categories.length === 0 && projectRows.length === 0 && skillCategoryRows.length === 0;

    const projects: ProjectDTO[] = isUnseeded
      ? DEFAULT_PROJECTS
      : projectRows.map((p) => ({
          ...p,
          status: p.status as ProjectDTO["status"],
          featuresEn: safeJsonParse<string[]>(p.featuresEn, []),
          featuresId: safeJsonParse<string[]>(p.featuresId, []),
          techStack: safeJsonParse<string[]>(p.techStack, []),
        }));

    const experiences: ExperienceDTO[] =
      isUnseeded && experienceRows.length === 0
        ? DEFAULT_EXPERIENCES
        : experienceRows.map((e) => ({
            ...e,
            type: e.type as ExperienceDTO["type"],
            responsibilitiesEn: safeJsonParse<string[]>(e.responsibilitiesEn, []),
            responsibilitiesId: safeJsonParse<string[]>(e.responsibilitiesId, []),
            techStack: safeJsonParse<string[]>(e.techStack, []),
          }));

    const educations: EducationDTO[] =
      isUnseeded && educationRows.length === 0
        ? DEFAULT_EDUCATIONS
        : educationRows.map((edu) => ({
            ...edu,
            highlightsEn: safeJsonParse<string[]>(edu.highlightsEn, []),
            highlightsId: safeJsonParse<string[]>(edu.highlightsId, []),
          }));

    const services: ServiceDTO[] =
      isUnseeded && serviceRows.length === 0
        ? DEFAULT_SERVICES
        : serviceRows.map((s) => ({
            ...s,
            deliverablesEn: safeJsonParse<string[]>(s.deliverablesEn, []),
            deliverablesId: safeJsonParse<string[]>(s.deliverablesId, []),
          }));

    return {
      profile,
      settings,
      categories: isUnseeded ? DEFAULT_CATEGORIES : categories,
      projects,
      skillCategories: isUnseeded ? DEFAULT_SKILL_CATEGORIES : skillCategoryRows,
      experiences,
      educations,
      certificates: certificateRows,
      services,
      socialLinks: withGitHubFallback(profile, isUnseeded && socialLinks.length === 0 ? DEFAULT_SOCIAL_LINKS : socialLinks),
    };
  } catch (err) {
    console.warn("Database fallback used in getPortfolioData:", err);
    return buildDefaultBundle(DEFAULT_PROFILE, DEFAULT_SETTINGS);
  }
}

function getDefaultProjectBySlug(slug: string): {
  project: ProjectDTO | null;
  prevProject: { slug: string; title: string } | null;
  nextProject: { slug: string; title: string } | null;
} {
  const index = DEFAULT_PROJECTS.findIndex((p) => p.slug === slug);
  if (index === -1) {
    return { project: null, prevProject: null, nextProject: null };
  }
  const prev = index > 0 ? DEFAULT_PROJECTS[index - 1] : DEFAULT_PROJECTS[DEFAULT_PROJECTS.length - 1];
  const next = index < DEFAULT_PROJECTS.length - 1 ? DEFAULT_PROJECTS[index + 1] : DEFAULT_PROJECTS[0];
  return {
    project: DEFAULT_PROJECTS[index],
    prevProject: DEFAULT_PROJECTS.length > 1 && prev ? { slug: prev.slug, title: prev.title } : null,
    nextProject: DEFAULT_PROJECTS.length > 1 && next ? { slug: next.slug, title: next.title } : null,
  };
}

export async function getProjectBySlug(slug: string): Promise<{
  project: ProjectDTO | null;
  prevProject: { slug: string; title: string } | null;
  nextProject: { slug: string; title: string } | null;
}> {
  if (!isDatabaseConfigured()) {
    return getDefaultProjectBySlug(slug);
  }
  try {
    const allProjects = await prisma.project.findMany({
      where: { isVisible: true },
      include: {
        category: { select: { id: true, slug: true, nameEn: true, nameId: true } },
        images: { orderBy: { sortOrder: "asc" } },
      },
      orderBy: [{ featured: "desc" }, { sortOrder: "asc" }],
    });

    if (allProjects.length === 0) {
      const catCount = await prisma.projectCategory.count();
      if (catCount === 0) {
        return getDefaultProjectBySlug(slug);
      }
    }

    const index = allProjects.findIndex((p) => p.slug === slug);
    if (index === -1) {
      return { project: null, prevProject: null, nextProject: null };
    }

    const current = allProjects[index];
    const prev = index > 0 ? allProjects[index - 1] : allProjects[allProjects.length - 1];
    const next = index < allProjects.length - 1 ? allProjects[index + 1] : allProjects[0];

    return {
      project: {
        ...current,
        status: current.status as ProjectDTO["status"],
        featuresEn: safeJsonParse<string[]>(current.featuresEn, []),
        featuresId: safeJsonParse<string[]>(current.featuresId, []),
        techStack: safeJsonParse<string[]>(current.techStack, []),
      },
      prevProject: allProjects.length > 1 && prev ? { slug: prev.slug, title: prev.title } : null,
      nextProject: allProjects.length > 1 && next ? { slug: next.slug, title: next.title } : null,
    };
  } catch {
    return getDefaultProjectBySlug(slug);
  }
}
