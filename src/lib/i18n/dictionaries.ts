export type Locale = "en" | "id";

export interface Dictionary {
  nav: {
    home: string;
    about: string;
    projects: string;
    experience: string;
    contact: string;
    downloadCv: string;
    admin: string;
    menu: string;
    close: string;
    commandHint: string;
  };
  preloader: {
    initializing: string;
    ready: string;
  };
  hero: {
    greeting: string;
    rolePrimary: string;
    roleSecondary: string;
    viewWork: string;
    downloadCv: string;
    scrollExplore: string;
    cvUnavailable: string;
  };
  about: {
    eyebrow: string;
    heading: string;
    locationLabel: string;
    educationLabel: string;
    focusLabel: string;
    goalsLabel: string;
    philosophyLabel: string;
    strengthsLabel: string;
    interestsLabel: string;
    photoPlaceholder: string;
  };
  skills: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    all: string;
    proficiencyLabel: string;
  };
  projects: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    allProjects: string;
    featuredBadge: string;
    viewCaseStudy: string;
    githubRepo: string;
    liveDemo: string;
    emptyState: string;
    statuses: Record<"CONCEPT" | "IN_DEVELOPMENT" | "COMPLETED" | "ARCHIVED", string>;
  };
  caseStudy: {
    backToProjects: string;
    overview: string;
    background: string;
    problemStatement: string;
    objectives: string;
    myRole: string;
    developmentProcess: string;
    techStack: string;
    mainFeatures: string;
    gallery: string;
    challengesSolutions: string;
    challenges: string;
    solutions: string;
    outcomes: string;
    statusLabel: string;
    categoryLabel: string;
    yearLabel: string;
    prevProject: string;
    nextProject: string;
    viewGithub: string;
    viewLive: string;
  };
  timeline: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    experienceTab: string;
    educationTab: string;
    combinedTab: string;
    present: string;
    types: Record<"INTERNSHIP" | "PROJECT" | "CAREER_GOAL" | "FREELANCE" | "FULLTIME", string>;
  };
  certificates: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    issuer: string;
    issued: string;
    credentialId: string;
    verify: string;
    preview: string;
    closePreview: string;
  };
  services: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    ctaButton: string;
  };
  github: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    visitProfile: string;
    featuredRepos: string;
    recentActivity: string;
    stars: string;
    forks: string;
    updated: string;
    unavailable: string;
    rateLimited: string;
    noActivity: string;
  };
  terminal: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    placeholder: string;
    hint: string;
    welcome: string;
  };
  commandPalette: {
    placeholder: string;
    empty: string;
    groups: {
      navigation: string;
      projects: string;
      actions: string;
      social: string;
    };
    actions: {
      toggleThemeDark: string;
      toggleThemeLight: string;
      toggleThemeSystem: string;
      switchLanguage: string;
      downloadCv: string;
      openContact: string;
      openTerminal: string;
    };
  };
  contact: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    nameLabel: string;
    namePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    subjectLabel: string;
    subjectPlaceholder: string;
    projectTypeLabel: string;
    projectTypes: string[];
    messageLabel: string;
    messagePlaceholder: string;
    submit: string;
    sending: string;
    successTitle: string;
    successBody: string;
    errorTitle: string;
    directChannels: string;
    validation: {
      nameMin: string;
      emailInvalid: string;
      subjectMin: string;
      messageMin: string;
    };
  };
  footer: {
    rights: string;
    builtWith: string;
    backToTop: string;
  };
  theme: {
    dark: string;
    light: string;
    system: string;
  };
}

export const dictionaries: Record<Locale, Dictionary> = {
  en: {
    nav: {
      home: "Home",
      about: "About",
      projects: "Projects",
      experience: "Experience",
      contact: "Contact",
      downloadCv: "Download CV",
      admin: "Admin",
      menu: "Menu",
      close: "Close",
      commandHint: "Command",
    },
    preloader: {
      initializing: "Initializing workspace",
      ready: "Ready",
    },
    hero: {
      greeting: "Hello, I'm",
      rolePrimary: "Full Stack Developer",
      roleSecondary: "Creative Developer",
      viewWork: "View selected work",
      downloadCv: "Download CV",
      scrollExplore: "Scroll to explore",
      cvUnavailable: "CV PDF can be uploaded from Admin Profile",
    },
    about: {
      eyebrow: "Profile",
      heading: "Engineering with clarity, craft, and purpose.",
      locationLabel: "Location",
      educationLabel: "Education",
      focusLabel: "Current Focus",
      goalsLabel: "Career Direction",
      philosophyLabel: "Developer Philosophy",
      strengthsLabel: "Core Strengths",
      interestsLabel: "Areas of Interest",
      photoPlaceholder: "Upload profile photo in Admin Dashboard",
    },
    skills: {
      eyebrow: "Capabilities",
      heading: "Tools for the work",
      subtitle: "Technologies and tools I use to architect full-stack systems, mobile apps, and interactive interfaces.",
      all: "All",
      proficiencyLabel: "Proficiency",
    },
    projects: {
      eyebrow: "Selected work",
      heading: "Selected projects",
      subtitle: "Production systems, internship contributions, mobile builds, and creative web concepts.",
      allProjects: "All Projects",
      featuredBadge: "Featured",
      viewCaseStudy: "View Case Study",
      githubRepo: "GitHub",
      liveDemo: "Live Demo",
      emptyState: "No projects match this category yet.",
      statuses: {
        CONCEPT: "Concept",
        IN_DEVELOPMENT: "In Development",
        COMPLETED: "Completed",
        ARCHIVED: "Archived",
      },
    },
    caseStudy: {
      backToProjects: "Back to Projects",
      overview: "Project Overview",
      background: "Project Background",
      problemStatement: "Problem Statement",
      objectives: "Project Objectives",
      myRole: "My Role",
      developmentProcess: "Development Process",
      techStack: "Technology Stack",
      mainFeatures: "Main Features",
      gallery: "Screenshots & Visuals",
      challengesSolutions: "Challenges & Solutions",
      challenges: "Challenges",
      solutions: "Solutions",
      outcomes: "Project Outcomes",
      statusLabel: "Status",
      categoryLabel: "Category",
      yearLabel: "Timeline",
      prevProject: "Previous Project",
      nextProject: "Next Project",
      viewGithub: "View Repository",
      viewLive: "Open Live Demo",
    },
    timeline: {
      eyebrow: "Experience",
      heading: "Experience and education",
      subtitle: "Academic foundation, internship work, independent builds, and forward milestones.",
      experienceTab: "Experience",
      educationTab: "Education",
      combinedTab: "All Milestones",
      present: "Present",
      types: {
        INTERNSHIP: "Internship",
        PROJECT: "Project Work",
        CAREER_GOAL: "Future Milestone",
        FREELANCE: "Freelance",
        FULLTIME: "Full-time",
      },
    },
    certificates: {
      eyebrow: "Credentials",
      heading: "Certificates & Achievements",
      subtitle: "Verified credentials, technical courses, and recognitions.",
      issuer: "Issuing Organization",
      issued: "Issued",
      credentialId: "Credential ID",
      verify: "Verify Credential",
      preview: "Fullscreen Preview",
      closePreview: "Close Preview",
    },
    services: {
      eyebrow: "Services",
      heading: "What I can help build",
      subtitle: "Focused engineering and creative development capabilities tailored to real product needs.",
      ctaButton: "Start a Conversation",
    },
    github: {
      eyebrow: "Open source",
      heading: "Live GitHub Activity",
      subtitle: "Real public repositories and recent engineering activity fetched directly from the GitHub API.",
      visitProfile: "Open GitHub Profile",
      featuredRepos: "Public Repositories",
      recentActivity: "Recent Public Activity",
      stars: "Stars",
      forks: "Forks",
      updated: "Updated",
      unavailable: "GitHub profile data is temporarily unavailable. Check GITHUB_USERNAME configuration.",
      rateLimited: "GitHub API rate limit reached. Add GITHUB_TOKEN in environment variables for higher limits.",
      noActivity: "No recent public events returned for this account.",
    },
    terminal: {
      eyebrow: "Interactive profile",
      heading: "Developer Terminal",
      subtitle: "A safe simulated command interface to explore my profile, stack, and work.",
      placeholder: "Type a command (e.g. help, about, projects)...",
      hint: "Try: help, whoami, about, skills, projects, experience, github, contact, resume, clear",
      welcome: "ZidanOS v2.0 — Simulated portfolio shell. Type 'help' to list available commands.",
    },
    commandPalette: {
      placeholder: "Search projects, jump to sections, or run an action...",
      empty: "No matching commands or projects found.",
      groups: {
        navigation: "Sections",
        projects: "Projects",
        actions: "Preferences & Actions",
        social: "Connect",
      },
      actions: {
        toggleThemeDark: "Switch to Dark Mode",
        toggleThemeLight: "Switch to Light Mode",
        toggleThemeSystem: "Use System Theme",
        switchLanguage: "Ganti Bahasa ke Indonesia (ID)",
        downloadCv: "Download CV (PDF)",
        openContact: "Go to Contact Form",
        openTerminal: "Jump to Developer Terminal",
      },
    },
    contact: {
      eyebrow: "Contact",
      heading: "Tell me what you're building.",
      subtitle: "Have a project in mind, an internship opportunity, or a technical collaboration? Send a message directly.",
      nameLabel: "Full Name",
      namePlaceholder: "Your full name",
      emailLabel: "Email Address",
      emailPlaceholder: "you@example.com",
      subjectLabel: "Subject",
      subjectPlaceholder: "Project inquiry or collaboration",
      projectTypeLabel: "Project Type",
      projectTypes: [
        "Full Stack Web Application",
        "Website Development / Redesign",
        "Mobile Application (React Native)",
        "WordPress Customization",
        "Internship / Job Opportunity",
        "General Inquiry",
      ],
      messageLabel: "Message",
      messagePlaceholder: "Tell me about your goals, timeline, or how we can collaborate...",
      submit: "Send Message",
      sending: "Sending...",
      successTitle: "Message received",
      successBody: "Thank you for reaching out. Your message has been saved and I will respond as soon as possible.",
      errorTitle: "Unable to send message",
      directChannels: "Direct Channels",
      validation: {
        nameMin: "Please enter at least 2 characters for your name.",
        emailInvalid: "Please enter a valid email address.",
        subjectMin: "Please enter a subject (at least 3 characters).",
        messageMin: "Please write at least 10 characters in your message.",
      },
    },
    footer: {
      rights: "All rights reserved.",
      builtWith: "Engineered with Next.js, TypeScript, Three.js & Prisma.",
      backToTop: "Back to top",
    },
    theme: {
      dark: "Dark",
      light: "Light",
      system: "System",
    },
  },
  id: {
    nav: {
      home: "Beranda",
      about: "Tentang",
      projects: "Proyek",
      experience: "Pengalaman",
      contact: "Kontak",
      downloadCv: "Unduh CV",
      admin: "Admin",
      menu: "Menu",
      close: "Tutup",
      commandHint: "Perintah",
    },
    preloader: {
      initializing: "Memuat ruang kerja",
      ready: "Siap",
    },
    hero: {
      greeting: "Halo, saya",
      rolePrimary: "Full Stack Developer",
      roleSecondary: "Creative Developer",
      viewWork: "Lihat karya pilihan",
      downloadCv: "Unduh CV",
      scrollExplore: "Gulir untuk menjelajah",
      cvUnavailable: "File CV PDF dapat diunggah melalui Admin Profile",
    },
    about: {
      eyebrow: "Profil",
      heading: "Merekayasa dengan kejelasan, ketelitian, dan tujuan.",
      locationLabel: "Domisili",
      educationLabel: "Pendidikan",
      focusLabel: "Fokus Saat Ini",
      goalsLabel: "Arah Karier",
      philosophyLabel: "Filosofi Pengembang",
      strengthsLabel: "Keunggulan Utama",
      interestsLabel: "Minat Profesional",
      photoPlaceholder: "Unggah foto profil di Dasbor Admin",
    },
    skills: {
      eyebrow: "Kapabilitas",
      heading: "Teknologi yang digunakan",
      subtitle: "Teknologi dan perangkat yang saya gunakan untuk membangun sistem full-stack, aplikasi mobile, dan antarmuka interaktif.",
      all: "Semua",
      proficiencyLabel: "Tingkat",
    },
    projects: {
      eyebrow: "Karya pilihan",
      heading: "Proyek pilihan",
      subtitle: "Sistem produksi, kontribusi magang, aplikasi mobile, dan konsep web kreatif.",
      allProjects: "Semua Proyek",
      featuredBadge: "Unggulan",
      viewCaseStudy: "Lihat Studi Kasus",
      githubRepo: "GitHub",
      liveDemo: "Demo Langsung",
      emptyState: "Belum ada proyek dalam kategori ini.",
      statuses: {
        CONCEPT: "Konsep",
        IN_DEVELOPMENT: "Dalam Pengembangan",
        COMPLETED: "Selesai",
        ARCHIVED: "Diarsipkan",
      },
    },
    caseStudy: {
      backToProjects: "Kembali ke Proyek",
      overview: "Ringkasan Proyek",
      background: "Latar Belakang Proyek",
      problemStatement: "Rumusan Masalah",
      objectives: "Tujuan Proyek",
      myRole: "Peran Saya",
      developmentProcess: "Proses Pengembangan",
      techStack: "Teknologi yang Digunakan",
      mainFeatures: "Fitur Utama",
      gallery: "Tangkapan Layar & Visual",
      challengesSolutions: "Tantangan & Solusi",
      challenges: "Tantangan",
      solutions: "Solusi",
      outcomes: "Hasil Proyek",
      statusLabel: "Status",
      categoryLabel: "Kategori",
      yearLabel: "Linimasa",
      prevProject: "Proyek Sebelumnya",
      nextProject: "Proyek Berikutnya",
      viewGithub: "Lihat Repositori",
      viewLive: "Buka Demo Langsung",
    },
    timeline: {
      eyebrow: "Pengalaman",
      heading: "Pengalaman dan pendidikan",
      subtitle: "Landasan akademik, pengalaman magang, proyek mandiri, dan target karier mendatang.",
      experienceTab: "Pengalaman",
      educationTab: "Pendidikan",
      combinedTab: "Semua Linimasa",
      present: "Sekarang",
      types: {
        INTERNSHIP: "Magang",
        PROJECT: "Proyek",
        CAREER_GOAL: "Target Karier",
        FREELANCE: "Freelance",
        FULLTIME: "Penuh Waktu",
      },
    },
    certificates: {
      eyebrow: "Kredensial",
      heading: "Sertifikat & Pencapaian",
      subtitle: "Sertifikasi terverifikasi, pelatihan teknis, dan penghargaan.",
      issuer: "Penerbit",
      issued: "Diterbitkan",
      credentialId: "ID Kredensial",
      verify: "Verifikasi Kredensial",
      preview: "Pratinjau Layar Penuh",
      closePreview: "Tutup Pratinjau",
    },
    services: {
      eyebrow: "Layanan",
      heading: "Yang bisa saya bantu",
      subtitle: "Kapabilitas rekayasa dan pengembangan kreatif yang disesuaikan dengan kebutuhan produk nyata.",
      ctaButton: "Mulai Diskusi",
    },
    github: {
      eyebrow: "Open source",
      heading: "Aktivitas GitHub Langsung",
      subtitle: "Repositori publik dan aktivitas rekayasa terbaru yang diambil langsung dari GitHub API.",
      visitProfile: "Buka Profil GitHub",
      featuredRepos: "Repositori Publik",
      recentActivity: "Aktivitas Publik Terbaru",
      stars: "Bintang",
      forks: "Fork",
      updated: "Diperbarui",
      unavailable: "Data profil GitHub sementara tidak tersedia. Periksa konfigurasi GITHUB_USERNAME.",
      rateLimited: "Batas permintaan GitHub API tercapai. Tambahkan GITHUB_TOKEN di environment variables.",
      noActivity: "Belum ada aktivitas publik terbaru pada akun ini.",
    },
    terminal: {
      eyebrow: "Profil interaktif",
      heading: "Terminal Pengembang",
      subtitle: "Antarmuka perintah simulasi yang aman untuk menjelajahi profil, keahlian, dan proyek saya.",
      placeholder: "Ketik perintah (mis. help, about, projects)...",
      hint: "Coba: help, whoami, about, skills, projects, experience, github, contact, resume, clear",
      welcome: "ZidanOS v2.0 — Shell portofolio simulasi. Ketik 'help' untuk melihat daftar perintah.",
    },
    commandPalette: {
      placeholder: "Cari proyek, lompat ke bagian, atau jalankan aksi...",
      empty: "Tidak ada perintah atau proyek yang cocok.",
      groups: {
        navigation: "Bagian Halaman",
        projects: "Proyek",
        actions: "Preferensi & Aksi",
        social: "Hubungi",
      },
      actions: {
        toggleThemeDark: "Ubah ke Mode Gelap",
        toggleThemeLight: "Ubah ke Mode Terang",
        toggleThemeSystem: "Gunakan Tema Sistem",
        switchLanguage: "Switch Language to English (EN)",
        downloadCv: "Unduh CV (PDF)",
        openContact: "Buka Formulir Kontak",
        openTerminal: "Lompat ke Terminal Pengembang",
      },
    },
    contact: {
      eyebrow: "Kontak",
      heading: "Ceritakan yang sedang Anda bangun.",
      subtitle: "Memiliki ide proyek, peluang magang, atau kolaborasi teknis? Kirim pesan secara langsung.",
      nameLabel: "Nama Lengkap",
      namePlaceholder: "Nama lengkap Anda",
      emailLabel: "Alamat Email",
      emailPlaceholder: "anda@contoh.com",
      subjectLabel: "Subjek",
      subjectPlaceholder: "Pertanyaan proyek atau kolaborasi",
      projectTypeLabel: "Jenis Proyek",
      projectTypes: [
        "Aplikasi Web Full Stack",
        "Pembuatan / Redesain Website",
        "Aplikasi Mobile (React Native)",
        "Kustomisasi WordPress",
        "Peluang Magang / Kerja",
        "Pertanyaan Umum",
      ],
      messageLabel: "Pesan",
      messagePlaceholder: "Ceritakan tujuan, lini masa, atau bentuk kolaborasi yang Anda inginkan...",
      submit: "Kirim Pesan",
      sending: "Mengirim...",
      successTitle: "Pesan terkirim",
      successBody: "Terima kasih telah menghubungi. Pesan Anda telah tersimpan dan akan segera saya balas.",
      errorTitle: "Gagal mengirim pesan",
      directChannels: "Kanal Langsung",
      validation: {
        nameMin: "Masukkan minimal 2 karakter untuk nama Anda.",
        emailInvalid: "Masukkan alamat email yang valid.",
        subjectMin: "Masukkan subjek minimal 3 karakter.",
        messageMin: "Tuliskan pesan minimal 10 karakter.",
      },
    },
    footer: {
      rights: "Hak cipta dilindungi.",
      builtWith: "Dibangun dengan Next.js, TypeScript, Three.js & Prisma.",
      backToTop: "Kembali ke atas",
    },
    theme: {
      dark: "Gelap",
      light: "Terang",
      system: "Sistem",
    },
  },
};
