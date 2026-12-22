import type {
  EducationDTO,
  ExperienceDTO,
  PortfolioDataBundle,
  ProjectDTO,
  ServiceDTO,
  SkillCategoryDTO,
  SocialLinkDTO,
} from "@/lib/data";

export const DEFAULT_CATEGORIES = [
  { id: "cat-web", slug: "web-development", nameEn: "Web Development", nameId: "Pengembangan Web", sortOrder: 1 },
  { id: "cat-mobile", slug: "mobile-development", nameEn: "Mobile Development", nameId: "Pengembangan Mobile", sortOrder: 2 },
  { id: "cat-fullstack", slug: "full-stack", nameEn: "Full Stack", nameId: "Full Stack", sortOrder: 3 },
  { id: "cat-creative", slug: "creative-projects", nameEn: "Creative Projects", nameId: "Proyek Kreatif", sortOrder: 4 },
  { id: "cat-wordpress", slug: "wordpress", nameEn: "WordPress", nameId: "WordPress", sortOrder: 5 },
];

const catMap = Object.fromEntries(DEFAULT_CATEGORIES.map((c) => [c.slug, c]));

export const DEFAULT_PROJECTS: ProjectDTO[] = [
  {
    id: "proj-with-me-konser",
    slug: "with-me-konser",
    title: "WITH ME KONSER",
    subtitleEn: "End-to-end digital concert ticketing & interactive seat selection platform",
    subtitleId: "Platform tiket konser digital & pemilihan kursi interaktif end-to-end",
    shortDescEn:
      "Concert ticketing platform featuring a concert catalog, interactive seat selection, dynamic QR ticketing, group booking, resale, payment integration, and an admin dashboard.",
    shortDescId:
      "Platform tiket konser dengan katalog konser, pemilihan kursi interaktif, tiket QR dinamis, tiket grup, penjualan kembali tiket, integrasi pembayaran, dan dasbor admin.",
    overviewEn:
      "WITH ME KONSER is a modern concert ticketing ecosystem designed to unify ticket discovery, real-time seat selection, secure QR check-in, and post-purchase flexibility such as group ticketing and controlled resale.",
    overviewId:
      "WITH ME KONSER adalah ekosistem tiket konser modern yang menyatukan penjelajahan konser, pemilihan kursi secara langsung, check-in QR yang aman, serta fleksibilitas pasca-pembelian seperti tiket grup dan resale terkontrol.",
    backgroundEn:
      "Live event ticketing often suffers from fragmented user journeys, static seat maps, and vulnerability to screenshot duplication. WITH ME KONSER was conceptualized and engineered to bring modern web interactivity and transparent ticket lifecycle management into one cohesive platform.",
    backgroundId:
      "Sistem tiket acara langsung sering memiliki alur pengguna yang terpisah, peta kursi statis, serta rentan duplikasi tangkapan layar. WITH ME KONSER dirancang untuk menghadirkan interaktivitas web modern dan pengelolaan siklus tiket yang transparan dalam satu platform terpadu.",
    problemEn:
      "Attendees need clarity when picking seats and managing group orders, while organizers require anti-fraud validation and unified operational visibility.",
    problemId:
      "Penonton membutuhkan kejelasan saat memilih kursi dan mengatur pesanan grup, sementara penyelenggara membutuhkan validasi anti-kecurangan dan visibilitas operasional yang terpadu.",
    objectivesEn:
      "Deliver an intuitive seat-picker interface, dynamic QR verification workflow, structured payment integration architecture, and an operational admin dashboard.",
    objectivesId:
      "Menghadirkan antarmuka pemilihan kursi yang intuitif, alur verifikasi QR dinamis, arsitektur integrasi pembayaran yang terstruktur, serta dasbor admin operasional.",
    roleEn: "Full Stack Developer & UI/UX Designer (Concept, Architecture, Frontend & Backend Development)",
    roleId: "Full Stack Developer & UI/UX Designer (Konsep, Arsitektur, Pengembangan Frontend & Backend)",
    processEn:
      "Mapped ticket lifecycle states, designed interactive venue section layouts, structured relational database schemas for orders/seats/transfers, and iteratively built the web interface alongside backend validation endpoints.",
    processId:
      "Memetakan siklus status tiket, merancang tata letak zona kursi interaktif, menyusun skema basis data relasional untuk pesanan/kursi/transfer, serta membangun antarmuka web dan endpoint validasi secara bertahap.",
    challengesEn:
      "Coordinating seat availability states, dynamic QR payload verification, and keeping multi-step checkout responsive across desktop and mobile viewports.",
    challengesId:
      "Menyelaraskan status ketersediaan kursi, verifikasi muatan QR dinamis, serta menjaga checkout multi-langkah tetap responsif di desktop maupun perangkat seluler.",
    solutionsEn:
      "Implemented clean state separation between seat reservation, payment confirmation, and ticket issuance, paired with modular admin controls.",
    solutionsId:
      "Menerapkan pemisahan status yang jelas antara reservasi kursi, konfirmasi pembayaran, dan penerbitan tiket yang dipadukan dengan kontrol admin modular.",
    outcomesEn:
      "Currently in active development with core architecture, catalog, seat selection flows, and ticketing modules structured for progressive release.",
    outcomesId:
      "Saat ini dalam tahap pengembangan aktif dengan arsitektur inti, katalog, alur pemilihan kursi, dan modul tiket yang terus disempurnakan.",
    featuresEn: [
      "Concert catalog with schedule and venue details",
      "Interactive seat selection interface",
      "Digital ticketing with dynamic QR code",
      "Group ticketing workflow",
      "Ticket resale flow design",
      "Payment gateway integration",
      "Admin operations dashboard",
    ],
    featuresId: [
      "Katalog konser lengkap dengan jadwal dan detail lokasi",
      "Antarmuka pemilihan kursi interaktif",
      "Tiket digital dengan kode QR dinamis",
      "Alur pemesanan tiket grup",
      "Alur penjualan kembali (resale) tiket",
      "Integrasi gerbang pembayaran",
      "Dasbor operasional admin",
    ],
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "Node.js", "MySQL", "Prisma ORM"],
    status: "IN_DEVELOPMENT",
    featured: true,
    thumbnailUrl: "/images/projects/with-me-konser-hero.jpg",
    githubUrl: null,
    liveUrl: null,
    year: "Ongoing",
    sortOrder: 1,
    isVisible: true,
    categoryId: catMap["full-stack"].id,
    category: catMap["full-stack"],
    images: [
      {
        id: "img-konser-1",
        url: "/images/projects/with-me-konser-hero.jpg",
        captionEn: "WITH ME KONSER — Landing & Hero Interface",
        captionId: "WITH ME KONSER — Tampilan Beranda & Hero",
        sortOrder: 1,
      },
    ],
  },
  {
    id: "proj-digital-library",
    slug: "digital-library",
    title: "Digital Library",
    subtitleEn: "Full-stack library catalog, borrowing lifecycle & administration platform",
    subtitleId: "Platform katalog perpustakaan full-stack, siklus peminjaman & administrasi",
    shortDescEn:
      "Library management platform supporting book catalog browsing, user authentication, borrowing workflows, favorites, borrowing history, and admin collection management.",
    shortDescId:
      "Platform manajemen perpustakaan yang mendukung penjelajahan katalog buku, autentikasi pengguna, peminjaman buku, daftar favorit, riwayat peminjaman, dan pengelolaan admin.",
    overviewEn:
      "Digital Library streamlines how readers discover books and how librarians track loans, returns, and catalog availability in a unified web application.",
    overviewId:
      "Digital Library menyederhanakan cara pembaca menemukan buku serta memudahkan pustakawan melacak peminjaman, pengembalian, dan ketersediaan koleksi dalam satu aplikasi web.",
    backgroundEn:
      "Manual book tracking and disconnected spreadsheets create friction for both students and library administrators. This project digitizes catalog search, borrowing logs, and user booklists.",
    backgroundId:
      "Pencatatan buku manual menyulitkan siswa maupun pengelola perpustakaan. Proyek ini mendigitalisasi pencarian katalog, catatan peminjaman, dan daftar bacaan pengguna.",
    problemEn:
      "Users needed a clear way to browse books, save favorites, and monitor active loans without relying on paper ledgers.",
    problemId:
      "Pengguna membutuhkan cara yang jelas untuk menelusuri buku, menyimpan favorit, dan memantau peminjaman aktif tanpa catatan manual.",
    objectivesEn:
      "Build a reliable authentication flow, searchable catalog, borrowing and history tracking, personal favorites, and clean admin CRUD management.",
    objectivesId:
      "Membangun alur autentikasi yang aman, katalog yang mudah dicari, pelacakan peminjaman dan riwayat, fitur favorit pribadi, serta pengelolaan CRUD admin yang rapi.",
    roleEn: "Full Stack Developer",
    roleId: "Full Stack Developer",
    processEn:
      "Designed relational tables for users, books, categories, favorites, and loan records; implemented authenticated routes, role checks, and responsive catalog interfaces.",
    processId:
      "Merancang tabel relasional untuk pengguna, buku, kategori, favorit, dan catatan pinjaman; mengimplementasikan rute terautentikasi, pemeriksaan peran, serta antarmuka katalog responsif.",
    challengesEn:
      "Ensuring stock counts remain accurate across borrow/return transitions and protecting admin management routes from unauthorized access.",
    challengesId:
      "Memastikan jumlah stok tetap akurat pada setiap transisi peminjaman/pengembalian serta melindungi rute manajemen admin dari akses tidak sah.",
    solutionsEn:
      "Used server-side validation, transactional loan status updates, and role-based route protection.",
    solutionsId:
      "Menggunakan validasi sisi server, pembaruan status pinjaman secara transaksional, serta proteksi rute berbasis peran.",
    outcomesEn:
      "Delivered a complete library management system covering member discovery, borrowing history, favorites, and administrative collection oversight.",
    outcomesId:
      "Menghasilkan sistem manajemen perpustakaan lengkap yang mencakup penjelajahan anggota, riwayat peminjaman, favorit, dan pengawasan koleksi oleh admin.",
    featuresEn: [
      "Searchable book catalog",
      "Role-based user authentication",
      "Book borrowing & return tracking",
      "Personal favorites collection",
      "Borrowing history log",
      "Admin book & user management",
    ],
    featuresId: [
      "Katalog buku dengan fitur pencarian",
      "Autentikasi pengguna berbasis peran",
      "Pelacakan peminjaman & pengembalian buku",
      "Koleksi buku favorit pribadi",
      "Catatan riwayat peminjaman",
      "Manajemen buku & pengguna oleh admin",
    ],
    techStack: ["HTML", "CSS", "JavaScript", "PHP", "MySQL"],
    status: "COMPLETED",
    featured: true,
    thumbnailUrl: null,
    githubUrl: null,
    liveUrl: null,
    year: "Academic Project",
    sortOrder: 2,
    isVisible: true,
    categoryId: catMap["full-stack"].id,
    category: catMap["full-stack"],
    images: [],
  },
  {
    id: "proj-complaint",
    slug: "public-complaint-management-system",
    title: "Public Complaint Management System",
    subtitleEn: "Structured civic reporting portal with evidence uploads and admin triage",
    subtitleId: "Portal pelaporan publik terstruktur dengan unggah bukti dan tindak lanjut admin",
    shortDescEn:
      "Full-stack public reporting application featuring user authentication, structured complaint submission, image evidence uploads, status tracking, and an admin management dashboard.",
    shortDescId:
      "Aplikasi pelaporan publik full-stack dengan autentikasi pengguna, pengiriman pengaduan, unggah bukti gambar, pengelolaan laporan, dan dasbor admin.",
    overviewEn:
      "The Public Complaint Management System provides citizens or community members a transparent digital channel to submit issues with photographic evidence and track administrative responses.",
    overviewId:
      "Sistem Pengaduan Publik ini menyediakan kanal digital yang transparan bagi masyarakat untuk menyampaikan laporan lengkap dengan bukti foto dan memantau tindak lanjut admin.",
    backgroundEn:
      "Public feedback submitted through informal chat channels is easily lost or unverified. A dedicated reporting application ensures every submission is documented, categorized, and auditable.",
    backgroundId:
      "Laporan masyarakat melalui kanal pesan informal mudah tenggelam atau sulit diverifikasi. Aplikasi khusus memastikan setiap pengaduan terdokumentasi, terkategori, dan dapat ditinjau.",
    problemEn:
      "Need for a dependable workflow connecting authenticated reporters with administrators who review evidence, update statuses, and respond.",
    problemId:
      "Diperlukan alur kerja yang andal untuk menghubungkan pelapor terautentikasi dengan administrator yang meninjau bukti, memperbarui status, dan memberi tanggapan.",
    objectivesEn:
      "Create secure user registration/login, validated complaint forms with image attachments, report lifecycle management, and an organized admin dashboard.",
    objectivesId:
      "Membangun registrasi/login aman, formulir pengaduan tervalidasi dengan lampiran gambar, pengelolaan siklus laporan, dan dasbor admin yang tertata.",
    roleEn: "Full Stack Developer",
    roleId: "Full Stack Developer",
    processEn:
      "Structured user/complaint/response database schemas, built secure file upload validation, and implemented separate reporter and admin workflows.",
    processId:
      "Menyusun skema basis data pengguna/laporan/tanggapan, membangun validasi unggah berkas yang aman, serta memisahkan alur pelapor dan admin.",
    challengesEn:
      "Validating uploaded image files safely and giving administrators clear visibility over incoming vs. resolved reports.",
    challengesId:
      "Memvalidasi berkas gambar unggahan secara aman dan memberikan visibilitas status laporan masuk maupun selesai bagi admin.",
    solutionsEn:
      "Enforced strict MIME/size checks on uploads and built status-filtered queues inside the administrative view.",
    solutionsId:
      "Menerapkan pemeriksaan tipe MIME dan ukuran berkas secara ketat serta antrean terfilter berdasarkan status di tampilan admin.",
    outcomesEn:
      "Completed a functional end-to-end reporting workflow supporting authenticated submissions, image attachments, and administrative resolution tracking.",
    outcomesId:
      "Menyelesaikan alur pelaporan end-to-end yang mendukung pengiriman terautentikasi, lampiran gambar, dan pelacakan penyelesaian oleh admin.",
    featuresEn: [
      "User authentication & session handling",
      "Structured complaint submission form",
      "Image evidence upload support",
      "Report status & response management",
      "Dedicated admin triage dashboard",
    ],
    featuresId: [
      "Autentikasi pengguna & pengelolaan sesi",
      "Formulir pengaduan terstruktur",
      "Dukungan unggah gambar bukti laporan",
      "Pengelolaan status & tanggapan laporan",
      "Dasbor admin khusus penanganan laporan",
    ],
    techStack: ["React.js", "Node.js", "Express.js", "MySQL", "REST API"],
    status: "COMPLETED",
    featured: true,
    thumbnailUrl: null,
    githubUrl: null,
    liveUrl: null,
    year: "Project",
    sortOrder: 3,
    isVisible: true,
    categoryId: catMap["full-stack"].id,
    category: catMap["full-stack"],
    images: [],
  },
  {
    id: "proj-dtd-ui",
    slug: "dtd-universitas-indonesia-website",
    title: "DTD Universitas Indonesia Website",
    subtitleEn: "WordPress customization, layout refinement & maintenance during internship",
    subtitleId: "Kustomisasi WordPress, penyempurnaan tata letak & pemeliharaan selama magang",
    shortDescEn:
      "Website development and customization work carried out during an internship at DTD Universitas Indonesia, covering layout improvements, content management, and QA maintenance.",
    shortDescId:
      "Pengembangan dan kustomisasi situs web selama masa magang di DTD Universitas Indonesia, meliputi perbaikan tata letak, pengelolaan konten, pengujian, dan pemeliharaan.",
    overviewEn:
      "During my internship at DTD Universitas Indonesia, I contributed to improving and maintaining the institutional web presence using WordPress—focusing on layout polish, content structuring, and reliability.",
    overviewId:
      "Selama menjalani magang di DTD Universitas Indonesia, saya berkontribusi dalam pengembangan dan pemeliharaan situs web berbasis WordPress—berfokus pada kerapian tata letak, struktur konten, dan keandalan situs.",
    backgroundEn:
      "Institutional websites require consistent visual hierarchy, up-to-date content, and cross-device stability so visitors and stakeholders can access information smoothly.",
    backgroundId:
      "Situs web institusional memerlukan hierarki visual yang konsisten, konten yang selalu mutakhir, dan stabilitas lintas perangkat agar pengunjung dapat mengakses informasi dengan lancar.",
    problemEn:
      "Sections needed layout refinement, clearer content organization, and systematic testing across viewports before updates went live.",
    problemId:
      "Beberapa bagian memerlukan penyempurnaan tata letak, penataan konten yang lebih jelas, serta pengujian sistematis lintas ukuran layar sebelum dipublikasikan.",
    objectivesEn:
      "Customize WordPress layouts cleanly, streamline content updates, verify responsive behavior, and support ongoing site maintenance.",
    objectivesId:
      "Melakukan kustomisasi tata letak WordPress secara rapi, merapikan pembaruan konten, memverifikasi responsivitas, serta mendukung pemeliharaan berkala.",
    roleEn: "Web Development Intern",
    roleId: "Web Development Intern",
    processEn:
      "Reviewed existing pages, refined theme layouts and styling, organized CMS content blocks, and ran responsive and functional checks.",
    processId:
      "Meninjau halaman yang ada, menyempurnakan tata letak dan gaya tema, menata blok konten CMS, serta melakukan pengujian responsif dan fungsional.",
    challengesEn:
      "Working cleanly within existing WordPress templates and plugins without breaking visual consistency or content workflows.",
    challengesId:
      "Bekerja rapi di dalam template dan plugin WordPress yang sudah ada tanpa mengganggu konsistensi visual maupun alur pengelolaan konten.",
    solutionsEn:
      "Applied targeted layout refinements, structured reusable page patterns, and performed methodical pre-publish testing.",
    solutionsId:
      "Menerapkan penyesuaian tata letak yang terarah, menyusun pola halaman yang konsisten, serta melakukan pengujian menyeluruh sebelum publikasi.",
    outcomesEn:
      "Gained hands-on professional internship experience collaborating on real institutional web updates, layout quality, and maintenance routines.",
    outcomesId:
      "Memperoleh pengalaman magang profesional secara langsung dalam pembaruan web institusional, peningkatan kualitas tata letak, dan rutinitas pemeliharaan.",
    featuresEn: [
      "WordPress theme & section customization",
      "Responsive layout & visual hierarchy improvements",
      "Structured CMS content management",
      "Cross-device testing & routine maintenance",
    ],
    featuresId: [
      "Kustomisasi tema & bagian halaman WordPress",
      "Perbaikan tata letak responsif & hierarki visual",
      "Pengelolaan konten CMS terstruktur",
      "Pengujian lintas perangkat & pemeliharaan rutin",
    ],
    techStack: ["WordPress", "HTML", "CSS", "JavaScript", "PHP"],
    status: "COMPLETED",
    featured: false,
    thumbnailUrl: null,
    githubUrl: null,
    liveUrl: null,
    year: "Internship",
    sortOrder: 4,
    isVisible: true,
    categoryId: catMap["wordpress"].id,
    category: catMap["wordpress"],
    images: [],
  },
  {
    id: "proj-together-booth",
    slug: "together-booth",
    title: "Together Booth",
    subtitleEn: "Interactive remote photobooth concept powered by WebRTC",
    subtitleId: "Konsep photobooth jarak jauh interaktif berbasis WebRTC",
    shortDescEn:
      "Creative interactive photobooth concept enabling friends to capture shared photo strips remotely via private invitation links and real-time WebRTC camera interaction.",
    shortDescId:
      "Konsep photobooth interaktif kreatif yang memungkinkan teman-teman berfoto bersama dari jarak jauh melalui tautan undangan privat dan kamera real-time WebRTC.",
    overviewEn:
      "Together Booth explores how real-time browser media APIs and WebRTC peer connections can recreate the playful social experience of a physical photobooth—even when friends are miles apart.",
    overviewId:
      "Together Booth mengeksplorasi bagaimana API media browser real-time dan koneksi peer WebRTC dapat menghadirkan kembali keseruan photobooth fisik meski teman-teman berada di lokasi berbeda.",
    backgroundEn:
      "Distance shouldn't stop friends from sharing spontaneous photobooth moments. Together Booth was conceived as an expressive creative web experiment uniting camera streams, synchronized countdowns, and shareable invitation rooms.",
    backgroundId:
      "Jarak seharusnya tidak menghalangi momen foto bersama yang spontan. Together Booth digagas sebagai eksperimen web kreatif yang menyatukan stream kamera, hitung mundur sinkron, dan ruang undangan privat.",
    problemEn:
      "Standard video calls feel utilitarian and don't produce synchronized, stylized photobooth compositions.",
    problemId:
      "Panggilan video biasa terasa kaku dan tidak menghasilkan komposisi strip foto yang tersinkronisasi.",
    objectivesEn:
      "Design a low-friction private room invitation flow, real-time WebRTC camera preview composition, and playful countdown capture interactions.",
    objectivesId:
      "Merancang alur undangan ruang privat yang praktis, pratinjau kamera WebRTC real-time, serta interaksi pengambilan gambar dengan hitung mundur.",
    roleEn: "Creative Developer & Concept Designer",
    roleId: "Creative Developer & Perancang Konsep",
    processEn:
      "Defined room signaling architecture, explored WebRTC media stream compositing on HTML canvas, and designed the interactive booth UI concept.",
    processId:
      "Merumuskan arsitektur signaling ruangan, mengeksplorasi komposisi stream media WebRTC pada kanvas HTML, dan merancang konsep antarmuka booth interaktif.",
    challengesEn:
      "Synchronizing shutter countdowns across peers with varying network latency and compositing multiple video feeds smoothly.",
    challengesId:
      "Menyelaraskan hitung mundur rana antar pengguna dengan latensi jaringan berbeda serta menggabungkan beberapa umpan video secara mulus.",
    solutionsEn:
      "Planned timestamp-aligned capture triggers alongside lightweight WebRTC peer signaling and canvas frame compositing.",
    solutionsId:
      "Merancang pemicu tangkapan berbasis penanda waktu yang selaras dengan signaling WebRTC ringan dan komposisi frame kanvas.",
    outcomesEn:
      "Currently preserved as an active creative concept and architecture blueprint for future real-time web experimentation.",
    outcomesId:
      "Saat ini terdokumentasi sebagai konsep kreatif dan cetak biru arsitektur untuk eksperimen web real-time selanjutnya.",
    featuresEn: [
      "Remote multi-person photobooth concept",
      "Private invitation link rooms",
      "Real-time camera stream interaction",
      "WebRTC peer-to-peer architecture",
      "Collaborative friends photobooth experience",
    ],
    featuresId: [
      "Konsep photobooth jarak jauh multi-pengguna",
      "Ruang dengan tautan undangan privat",
      "Interaksi kamera secara real-time",
      "Arsitektur peer-to-peer WebRTC",
      "Pengalaman photobooth kolaboratif bersama teman",
    ],
    techStack: ["Next.js", "TypeScript", "WebRTC", "Tailwind CSS", "Node.js"],
    status: "CONCEPT",
    featured: true,
    thumbnailUrl: null,
    githubUrl: null,
    liveUrl: null,
    year: "Concept",
    sortOrder: 5,
    isVisible: true,
    categoryId: catMap["creative-projects"].id,
    category: catMap["creative-projects"],
    images: [],
  },
  {
    id: "proj-mobile-app",
    slug: "mobile-application-project",
    title: "Mobile Application Project",
    subtitleEn: "Cross-platform mobile application built with React Native & Expo",
    subtitleId: "Aplikasi seluler lintas platform dibangun dengan React Native & Expo",
    shortDescEn:
      "Cross-platform mobile application project built using React Native and Expo, focusing on responsive mobile patterns, clean navigation, and API-driven architecture.",
    shortDescId:
      "Proyek aplikasi seluler lintas platform menggunakan React Native dan Expo, berfokus pada pola antarmuka mobile responsif, navigasi rapi, dan arsitektur berbasis API.",
    overviewEn:
      "This ongoing mobile development project extends my full-stack foundation into native Android and iOS interfaces using React Native and the Expo ecosystem.",
    overviewId:
      "Proyek pengembangan seluler yang sedang berjalan ini memperluas fondasi full-stack saya ke antarmuka Android dan iOS menggunakan React Native dan ekosistem Expo.",
    backgroundEn:
      "Modern digital products increasingly require cohesive mobile companions alongside web platforms. Building with Expo allows rapid iteration while maintaining native performance characteristics.",
    backgroundId:
      "Produk digital modern semakin membutuhkan aplikasi pendamping seluler yang selaras dengan platform web. Membangun dengan Expo memungkinkan iterasi cepat dengan tetap menjaga performa native.",
    problemEn:
      "Translating web-centric layouts into touch-first mobile navigation, gesture ergonomics, and resilient network state handling.",
    problemId:
      "Menerjemahkan tata letak web menjadi navigasi sentuh seluler, ergonomi gestur, serta penanganan status jaringan yang tangguh.",
    objectivesEn:
      "Establish a clean Expo project architecture, reusable mobile UI primitives, structured navigation, and REST API integration.",
    objectivesId:
      "Membangun arsitektur proyek Expo yang rapi, komponen UI mobile yang dapat digunakan ulang, navigasi terstruktur, dan integrasi REST API.",
    roleEn: "Mobile Application Developer",
    roleId: "Mobile Application Developer",
    processEn:
      "Configured Expo workspace, structured screen navigation stacks, built mobile-first UI components, and integrated backend endpoints.",
    processId:
      "Mengonfigurasi ruang kerja Expo, menyusun tumpukan navigasi layar, membangun komponen UI mobile-first, dan mengintegrasikan endpoint backend.",
    challengesEn:
      "Balancing consistent visual styling across Android and iOS screen dimensions while keeping animations fluid on mid-range hardware.",
    challengesId:
      "Menjaga konsistensi tampilan di berbagai dimensi layar Android dan iOS sekaligus menjaga animasi tetap mulus di perangkat kelas menengah.",
    solutionsEn:
      "Adopted modular styling tokens, safe-area aware layouts, and lightweight native navigation transitions.",
    solutionsId:
      "Menerapkan token gaya modular, tata letak sadar safe-area, dan transisi navigasi native yang ringan.",
    outcomesEn:
      "In active development as an evolving cross-platform mobile build editable from the portfolio CMS.",
    outcomesId:
      "Dalam pengembangan aktif sebagai aplikasi seluler lintas platform yang terus diperbarui melalui CMS portofolio.",
    featuresEn: [
      "Cross-platform Android & iOS support via Expo",
      "Touch-optimized mobile navigation",
      "REST API data integration",
      "Modular reusable UI components",
    ],
    featuresId: [
      "Dukungan lintas platform Android & iOS via Expo",
      "Navigasi seluler yang dioptimalkan untuk sentuhan",
      "Integrasi data REST API",
      "Komponen UI modular yang dapat digunakan ulang",
    ],
    techStack: ["React Native", "Expo", "TypeScript", "REST API"],
    status: "IN_DEVELOPMENT",
    featured: false,
    thumbnailUrl: null,
    githubUrl: null,
    liveUrl: null,
    year: "Ongoing",
    sortOrder: 6,
    isVisible: true,
    categoryId: catMap["mobile-development"].id,
    category: catMap["mobile-development"],
    images: [],
  },
];

export const DEFAULT_SKILL_CATEGORIES: SkillCategoryDTO[] = [
  {
    id: "sc-frontend",
    slug: "frontend",
    nameEn: "Frontend",
    nameId: "Frontend",
    sortOrder: 1,
    skills: [
      { id: "sk-html", name: "HTML", slug: "html", iconKey: "html", logoUrl: null, levelEn: "Core", levelId: "Utama", descriptionEn: "Semantic document structure, accessibility landmarks, and SEO-friendly markup.", descriptionId: "Struktur dokumen semantik, aksesibilitas, dan markup ramah SEO.", sortOrder: 1 },
      { id: "sk-css", name: "CSS", slug: "css", iconKey: "css", logoUrl: null, levelEn: "Core", levelId: "Utama", descriptionEn: "Modern Grid, Flexbox, custom properties, responsive layouts, and fluid motion.", descriptionId: "Grid modern, Flexbox, variabel kustom, tata letak responsif, dan transisi halus.", sortOrder: 2 },
      { id: "sk-js", name: "JavaScript", slug: "javascript", iconKey: "javascript", logoUrl: null, levelEn: "Core", levelId: "Utama", descriptionEn: "ES6+ asynchronous programming, DOM orchestration, and modular client logic.", descriptionId: "Pemrograman asinkron ES6+, orkestrasi DOM, dan logika klien modular.", sortOrder: 3 },
      { id: "sk-ts", name: "TypeScript", slug: "typescript", iconKey: "typescript", logoUrl: null, levelEn: "Core", levelId: "Utama", descriptionEn: "End-to-end type safety across React interfaces, API contracts, and schemas.", descriptionId: "Keamanan tipe menyeluruh dari antarmuka React, kontrak API, hingga skema data.", sortOrder: 4 },
      { id: "sk-react", name: "React.js", slug: "react-js", iconKey: "react", logoUrl: null, levelEn: "Core", levelId: "Utama", descriptionEn: "Component-driven architecture, hooks, state management, and interactive UI.", descriptionId: "Arsitektur berbasis komponen, hooks, manajemen state, dan UI interaktif.", sortOrder: 5 },
      { id: "sk-next", name: "Next.js", slug: "next-js", iconKey: "nextjs", logoUrl: null, levelEn: "Core", levelId: "Utama", descriptionEn: "App Router, Server Components, API routes, SSR/ISR, and production optimization.", descriptionId: "App Router, Server Components, rute API, SSR/ISR, dan optimasi produksi.", sortOrder: 6 },
      { id: "sk-tw", name: "Tailwind CSS", slug: "tailwind-css", iconKey: "tailwind", logoUrl: null, levelEn: "Core", levelId: "Utama", descriptionEn: "Design-system tokenization, utility composition, and dark/light theming.", descriptionId: "Tokenisasi sistem desain, komposisi utilitas, dan tema gelap/terang.", sortOrder: 7 },
    ],
  },
  {
    id: "sc-backend",
    slug: "backend",
    nameEn: "Backend",
    nameId: "Backend",
    sortOrder: 2,
    skills: [
      { id: "sk-node", name: "Node.js", slug: "node-js", iconKey: "nodejs", logoUrl: null, levelEn: "Proficient", levelId: "Mahir", descriptionEn: "Server-side JavaScript runtime for APIs, authentication, and backend services.", descriptionId: "Runtime JavaScript sisi server untuk API, autentikasi, dan layanan backend.", sortOrder: 1 },
      { id: "sk-express", name: "Express.js", slug: "express-js", iconKey: "express", logoUrl: null, levelEn: "Proficient", levelId: "Mahir", descriptionEn: "Structured routing, middleware pipelines, and RESTful backend servers.", descriptionId: "Routing terstruktur, pipeline middleware, dan server backend RESTful.", sortOrder: 2 },
      { id: "sk-rest", name: "REST API", slug: "rest-api", iconKey: "api", logoUrl: null, levelEn: "Core", levelId: "Utama", descriptionEn: "Clean resource design, Zod request validation, and consistent status semantics.", descriptionId: "Desain resource yang bersih, validasi Zod, dan semantik status yang konsisten.", sortOrder: 3 },
      { id: "sk-jwt", name: "JWT Authentication", slug: "jwt-authentication", iconKey: "shield", logoUrl: null, levelEn: "Proficient", levelId: "Mahir", descriptionEn: "Stateless token signing, HTTP-only cookie sessions, and protected admin routes.", descriptionId: "Penandatanganan token stateless, sesi cookie HTTP-only, dan proteksi rute admin.", sortOrder: 4 },
      { id: "sk-php", name: "PHP", slug: "php", iconKey: "php", logoUrl: null, levelEn: "Proficient", levelId: "Mahir", descriptionEn: "Server-side web application logic, MySQL integration, and WordPress customization.", descriptionId: "Logika aplikasi web sisi server, integrasi MySQL, dan kustomisasi WordPress.", sortOrder: 5 },
      { id: "sk-py", name: "Python", slug: "python", iconKey: "python", logoUrl: null, levelEn: "Familiar", levelId: "Terbiasa", descriptionEn: "Clean scripting, backend prototyping, and general-purpose problem solving.", descriptionId: "Skrip bersih, purwarupa backend, dan pemecahan masalah pemrograman umum.", sortOrder: 6 },
      { id: "sk-flask", name: "Flask", slug: "flask", iconKey: "flask", logoUrl: null, levelEn: "Familiar", levelId: "Terbiasa", descriptionEn: "Lightweight Python micro-framework for rapid REST services and APIs.", descriptionId: "Micro-framework Python ringan untuk layanan REST dan API cepat.", sortOrder: 7 },
    ],
  },
  {
    id: "sc-db",
    slug: "database",
    nameEn: "Database",
    nameId: "Basis Data",
    sortOrder: 3,
    skills: [
      { id: "sk-mysql", name: "MySQL", slug: "mysql", iconKey: "mysql", logoUrl: null, levelEn: "Proficient", levelId: "Mahir", descriptionEn: "Relational schema modeling, foreign keys, indexing, and structured queries.", descriptionId: "Pemodelan skema relasional, foreign key, indexing, dan kueri terstruktur.", sortOrder: 1 },
      { id: "sk-prisma", name: "Prisma ORM", slug: "prisma-orm", iconKey: "prisma", logoUrl: null, levelEn: "Proficient", levelId: "Mahir", descriptionEn: "Type-safe database modeling, migrations, seeding, and relational queries.", descriptionId: "Pemodelan basis data type-safe, migrasi, seeding, dan kueri relasional.", sortOrder: 2 },
    ],
  },
  {
    id: "sc-mobile",
    slug: "mobile-development",
    nameEn: "Mobile Development",
    nameId: "Pengembangan Mobile",
    sortOrder: 4,
    skills: [
      { id: "sk-rn", name: "React Native", slug: "react-native", iconKey: "reactnative", logoUrl: null, levelEn: "Proficient", levelId: "Mahir", descriptionEn: "Cross-platform mobile UI components and native device interactions.", descriptionId: "Komponen UI seluler lintas platform dan interaksi perangkat native.", sortOrder: 1 },
      { id: "sk-expo", name: "Expo", slug: "expo", iconKey: "expo", logoUrl: null, levelEn: "Proficient", levelId: "Mahir", descriptionEn: "Streamlined React Native development, navigation, testing, and mobile builds.", descriptionId: "Pengembangan React Native terpadu, navigasi, pengujian, dan build seluler.", sortOrder: 2 },
    ],
  },
  {
    id: "sc-tools",
    slug: "tools",
    nameEn: "Tools",
    nameId: "Perkakas & Tools",
    sortOrder: 5,
    skills: [
      { id: "sk-git", name: "Git", slug: "git", iconKey: "git", logoUrl: null, levelEn: "Proficient", levelId: "Mahir", descriptionEn: "Version control workflows, branching, clean commits, and collaboration.", descriptionId: "Alur kontrol versi, branching, commit yang rapi, dan kolaborasi.", sortOrder: 1 },
      { id: "sk-gh", name: "GitHub", slug: "github", iconKey: "github", logoUrl: null, levelEn: "Proficient", levelId: "Mahir", descriptionEn: "Repository hosting, pull requests, issue tracking, and project showcase.", descriptionId: "Hosting repositori, pull request, pelacakan isu, dan etalase proyek.", sortOrder: 2 },
      { id: "sk-vscode", name: "Visual Studio Code", slug: "visual-studio-code", iconKey: "vscode", logoUrl: null, levelEn: "Core", levelId: "Utama", descriptionEn: "Primary development IDE with TypeScript tooling, linting, and debugging.", descriptionId: "IDE pengembangan utama dengan perkakas TypeScript, linting, dan debugging.", sortOrder: 3 },
      { id: "sk-laragon", name: "Laragon", slug: "laragon", iconKey: "laragon", logoUrl: null, levelEn: "Proficient", levelId: "Mahir", descriptionEn: "Local full-stack server environment for PHP, MySQL, and Node.js testing.", descriptionId: "Lingkungan server lokal full-stack untuk pengembangan PHP, MySQL, dan Node.js.", sortOrder: 4 },
      { id: "sk-wb", name: "MySQL Workbench", slug: "mysql-workbench", iconKey: "workbench", logoUrl: null, levelEn: "Proficient", levelId: "Mahir", descriptionEn: "Visual ERD modeling, query inspection, and database administration.", descriptionId: "Pemodelan ERD visual, inspeksi kueri, dan administrasi basis data.", sortOrder: 5 },
      { id: "sk-vercel", name: "Vercel", slug: "vercel", iconKey: "vercel", logoUrl: null, levelEn: "Proficient", levelId: "Mahir", descriptionEn: "Production Next.js deployment, preview environments, and edge configuration.", descriptionId: "Deployment produksi Next.js, lingkungan pratinjau, dan konfigurasi edge.", sortOrder: 6 },
      { id: "sk-figma", name: "Figma", slug: "figma", iconKey: "figma", logoUrl: null, levelEn: "Proficient", levelId: "Mahir", descriptionEn: "UI/UX wireframing, visual systems, prototyping, and developer handoff.", descriptionId: "Wireframing UI/UX, sistem visual, prototipe, dan serah terima desain.", sortOrder: 7 },
      { id: "sk-wp", name: "WordPress", slug: "wordpress", iconKey: "wordpress", logoUrl: null, levelEn: "Proficient", levelId: "Mahir", descriptionEn: "CMS customization, layout engineering, content management, and maintenance.", descriptionId: "Kustomisasi CMS, rekayasa tata letak, pengelolaan konten, dan pemeliharaan.", sortOrder: 8 },
    ],
  },
];

export const DEFAULT_EDUCATIONS: EducationDTO[] = [
  {
    id: "edu-smk-tb",
    institution: "SMK Taruna Bhakti",
    degreeEn: "Vocational High School (SMK)",
    degreeId: "Sekolah Menengah Kejuruan (SMK)",
    fieldEn: "Software Engineering (Rekayasa Perangkat Lunak)",
    fieldId: "Rekayasa Perangkat Lunak (RPL)",
    location: "Depok, Indonesia",
    startDate: "Editable Period",
    endDate: "Present",
    isCurrent: true,
    descriptionEn:
      "Studying Software Engineering fundamentals including web development, relational databases, object-oriented programming, UI/UX design, and collaborative software project workflows.",
    descriptionId:
      "Mempelajari dasar-dasar Rekayasa Perangkat Lunak meliputi pengembangan web, basis data relasional, pemrograman berorientasi objek, desain UI/UX, serta alur kerja proyek perangkat lunak kolaboratif.",
    highlightsEn: [
      "Full-stack web and database application development",
      "Software engineering principles and system modeling",
      "Collaborative project builds and practical problem solving",
    ],
    highlightsId: [
      "Pengembangan aplikasi web full-stack dan basis data",
      "Prinsip rekayasa perangkat lunak dan pemodelan sistem",
      "Pembangunan proyek kolaboratif dan pemecahan masalah praktis",
    ],
    imageUrl: null,
    sortOrder: 1,
  },
];

export const DEFAULT_EXPERIENCES: ExperienceDTO[] = [
  {
    id: "exp-dtd-ui",
    roleEn: "Web Development Intern",
    roleId: "Magang Pengembangan Web",
    organization: "DTD Universitas Indonesia",
    location: "Depok, Indonesia",
    type: "INTERNSHIP",
    startDate: "Editable Date",
    endDate: "Editable Date",
    isCurrent: false,
    descriptionEn:
      "Contributed to website development and customization for DTD Universitas Indonesia, supporting layout improvements, CMS content updates, testing, and routine maintenance.",
    descriptionId:
      "Berkontribusi dalam pengembangan dan kustomisasi situs web DTD Universitas Indonesia, mendukung perbaikan tata letak, pembaruan konten CMS, pengujian, dan pemeliharaan rutin.",
    responsibilitiesEn: [
      "WordPress theme and page customization",
      "Website layout and visual consistency improvements",
      "Structured content management and publishing",
      "Cross-device website testing and maintenance",
    ],
    responsibilitiesId: [
      "Kustomisasi tema dan halaman WordPress",
      "Perbaikan tata letak dan konsistensi visual situs web",
      "Pengelolaan dan penerbitan konten terstruktur",
      "Pengujian lintas perangkat dan pemeliharaan situs web",
    ],
    techStack: ["WordPress", "HTML", "CSS", "JavaScript", "PHP"],
    imageUrl: null,
    sortOrder: 1,
  },
  {
    id: "exp-projects",
    roleEn: "Independent Full Stack & Creative Developer",
    roleId: "Full Stack & Creative Developer Independen",
    organization: "Personal Software Projects",
    location: "Depok, Indonesia",
    type: "PROJECT",
    startDate: "Ongoing",
    endDate: "Present",
    isCurrent: true,
    descriptionEn:
      "Designing and engineering end-to-end web, mobile, and creative concepts—ranging from concert ticketing (WITH ME KONSER) and library/complaint systems to WebRTC photobooth experiments.",
    descriptionId:
      "Merancang dan membangun proyek web, mobile, dan konsep kreatif end-to-end—mulai dari tiket konser (WITH ME KONSER), sistem perpustakaan & pengaduan, hingga eksperimen photobooth WebRTC.",
    responsibilitiesEn: [
      "Architecting full-stack Next.js, TypeScript, Prisma, and MySQL applications",
      "Designing responsive editorial UI/UX interfaces in Figma and Tailwind CSS",
      "Exploring cross-platform mobile apps with React Native & Expo",
    ],
    responsibilitiesId: [
      "Merancang arsitektur aplikasi full-stack Next.js, TypeScript, Prisma, dan MySQL",
      "Mendesain antarmuka UI/UX editorial yang responsif di Figma dan Tailwind CSS",
      "Mengeksplorasi aplikasi mobile lintas platform dengan React Native & Expo",
    ],
    techStack: ["Next.js", "TypeScript", "React Native", "Expo", "MySQL", "Three.js"],
    imageUrl: null,
    sortOrder: 2,
  },
  {
    id: "exp-future",
    roleEn: "Future Career Milestone — Full Stack & Creative Engineer",
    roleId: "Target Karier Mendatang — Full Stack & Creative Engineer",
    organization: "Open to Engineering Teams & Digital Studios",
    location: "Indonesia / Remote",
    type: "CAREER_GOAL",
    startDate: "Next Chapter",
    endDate: "Future",
    isCurrent: false,
    descriptionEn:
      "Aiming to join high-craft product engineering teams or creative digital studios where full-stack architecture, thoughtful UI/UX, and interactive front-end engineering intersect.",
    descriptionId:
      "Bertujuan bergabung dengan tim rekayasa produk berkualitas tinggi atau studio digital kreatif tempat arsitektur full-stack, UI/UX yang matang, dan rekayasa front-end interaktif bertemu.",
    responsibilitiesEn: [
      "Building scalable, production-grade web and mobile software",
      "Elevating product quality through interactive motion and clean systems",
      "Collaborating across design, backend, and deployment pipelines",
    ],
    responsibilitiesId: [
      "Membangun perangkat lunak web dan mobile skala produksi yang skalabel",
      "Meningkatkan kualitas produk melalui motion interaktif dan sistem yang bersih",
      "Berkolaborasi lintas desain, backend, dan alur deployment",
    ],
    techStack: ["Next.js", "TypeScript", "System Design", "UI/UX", "Creative Coding"],
    imageUrl: null,
    sortOrder: 3,
  },
];

export const DEFAULT_SERVICES: ServiceDTO[] = [
  {
    id: "svc-web",
    slug: "website-development",
    titleEn: "Website Development",
    titleId: "Pengembangan Website",
    descriptionEn: "Custom-built, fast, responsive websites engineered with clean semantic HTML, modern CSS, and interactive JavaScript.",
    descriptionId: "Pembuatan situs web kustom yang cepat dan responsif dengan HTML semantik bersih, CSS modern, dan JavaScript interaktif.",
    deliverablesEn: ["Responsive multi-device layout", "SEO & semantic structure", "Clean source code"],
    deliverablesId: ["Tata letak responsif lintas perangkat", "Struktur semantik & SEO", "Kode sumber yang rapi"],
    iconKey: "globe",
    sortOrder: 1,
  },
  {
    id: "svc-fullstack",
    slug: "full-stack-development",
    titleEn: "Full Stack Development",
    titleId: "Pengembangan Full Stack",
    descriptionEn: "End-to-end web applications combining intuitive frontends, secure authentication, REST APIs, and relational MySQL databases.",
    descriptionId: "Aplikasi web menyeluruh yang menggabungkan frontend intuitif, autentikasi aman, REST API, dan basis data relasional MySQL.",
    deliverablesEn: ["Database schema & Prisma/SQL", "Protected admin & user flows", "Production deployment setup"],
    deliverablesId: ["Skema basis data & Prisma/SQL", "Alur admin & pengguna terproteksi", "Penyiapan deployment produksi"],
    iconKey: "layers",
    sortOrder: 2,
  },
  {
    id: "svc-mobile",
    slug: "mobile-application-development",
    titleEn: "Mobile Application Development",
    titleId: "Pengembangan Aplikasi Mobile",
    descriptionEn: "Cross-platform mobile apps powered by React Native and Expo with touch-focused navigation and backend API sync.",
    descriptionId: "Aplikasi seluler lintas platform berbasis React Native dan Expo dengan navigasi sentuh dan sinkronisasi API backend.",
    deliverablesEn: ["Android & iOS Expo codebase", "Responsive mobile UI", "REST API integration"],
    deliverablesId: ["Basis kode Expo Android & iOS", "Antarmuka mobile responsif", "Integrasi REST API"],
    iconKey: "smartphone",
    sortOrder: 3,
  },
  {
    id: "svc-landing",
    slug: "landing-page-development",
    titleEn: "Landing Page Development",
    titleId: "Pengembangan Landing Page",
    descriptionEn: "High-impact editorial landing pages with purposeful motion, crisp typography, and clear conversion paths.",
    descriptionId: "Landing page editorial berdampak tinggi dengan animasi terarah, tipografi tegas, dan alur konversi yang jelas.",
    deliverablesEn: ["Custom visual hierarchy", "Micro-interactions & motion", "Performance optimization"],
    deliverablesId: ["Hierarki visual kustom", "Mikro-interaksi & animasi", "Optimasi performa"],
    iconKey: "sparkles",
    sortOrder: 4,
  },
  {
    id: "svc-redesign",
    slug: "website-redesign",
    titleEn: "Website Redesign",
    titleId: "Redesain Website",
    descriptionEn: "Modernizing outdated interfaces into cohesive, accessible, mobile-first digital experiences without losing core content.",
    descriptionId: "Memodernisasi antarmuka lama menjadi pengalaman digital yang kohesif, aksesibel, dan mobile-first tanpa kehilangan konten inti.",
    deliverablesEn: ["UI/UX audit & Figma layout", "Responsive overhaul", "Improved readability & speed"],
    deliverablesId: ["Audit UI/UX & tata letak Figma", "Pembaruan responsif menyeluruh", "Peningkatan keterbacaan & kecepatan"],
    iconKey: "palette",
    sortOrder: 5,
  },
  {
    id: "svc-wp",
    slug: "wordpress-development",
    titleEn: "WordPress Development",
    titleId: "Pengembangan WordPress",
    descriptionEn: "Custom WordPress layouts, theme refinements, content structuring, and manageable publishing workflows.",
    descriptionId: "Kustomisasi tata letak WordPress, penyempurnaan tema, penataan konten, dan alur publikasi yang mudah dikelola.",
    deliverablesEn: ["Theme & layout customization", "CMS structure & cleanup", "Cross-browser verification"],
    deliverablesId: ["Kustomisasi tema & tata letak", "Penataan struktur CMS", "Verifikasi lintas browser"],
    iconKey: "layout",
    sortOrder: 6,
  },
  {
    id: "svc-api",
    slug: "api-integration",
    titleEn: "API Integration",
    titleId: "Integrasi API",
    descriptionEn: "Connecting applications with third-party REST APIs, email providers, cloud storage, and secure data pipelines.",
    descriptionId: "Menghubungkan aplikasi dengan REST API pihak ketiga, layanan email, penyimpanan cloud, dan jalur data aman.",
    deliverablesEn: ["Typed API client & validation", "Error & rate-limit handling", "Secure server-side secrets"],
    deliverablesId: ["Klien API tervalidasi", "Penanganan error & rate-limit", "Keamanan kredensial sisi server"],
    iconKey: "plug",
    sortOrder: 7,
  },
  {
    id: "svc-maint",
    slug: "website-maintenance",
    titleEn: "Website Maintenance",
    titleId: "Pemeliharaan Website",
    descriptionEn: "Ongoing updates, bug fixes, dependency checks, content adjustments, and layout monitoring to keep sites healthy.",
    descriptionId: "Pembaruan berkala, perbaikan bug, pemeriksaan dependensi, penyesuaian konten, dan pemantauan tata letak agar situs tetap prima.",
    deliverablesEn: ["Routine QA & bug resolution", "Content & asset updates", "Stability & uptime checks"],
    deliverablesId: ["QA rutin & perbaikan bug", "Pembaruan konten & aset", "Pemeriksaan stabilitas situs"],
    iconKey: "wrench",
    sortOrder: 8,
  },
];

export const DEFAULT_SOCIAL_LINKS: SocialLinkDTO[] = [
  { id: "soc-github", platform: "github", label: "GitHub", url: "https://github.com/jidanbasir222-collab", handle: "@jidanbasir222-collab", iconKey: "github", sortOrder: 1, isVisible: true },
  { id: "soc-linkedin", platform: "linkedin", label: "LinkedIn", url: "https://linkedin.com/in/ahmad-zaidan-basir", handle: "Ahmad Zaidan Basir", iconKey: "linkedin", sortOrder: 2, isVisible: true },
  { id: "soc-instagram", platform: "instagram", label: "Instagram", url: "https://www.instagram.com/ahmzaidn?hvrq=MXZseHdzbWtwYXR3NQ==", handle: "@ahmzaidn", iconKey: "instagram", sortOrder: 3, isVisible: true },
  { id: "soc-email", platform: "email", label: "Email", url: "mailto:jidanbasir222@gmail.com", handle: "jidanbasir222@gmail.com", iconKey: "mail", sortOrder: 4, isVisible: true },
];

export function buildDefaultBundle(
  profile: PortfolioDataBundle["profile"],
  settings: PortfolioDataBundle["settings"]
): PortfolioDataBundle {
  return {
    profile,
    settings,
    categories: DEFAULT_CATEGORIES,
    projects: DEFAULT_PROJECTS,
    skillCategories: DEFAULT_SKILL_CATEGORIES,
    experiences: DEFAULT_EXPERIENCES,
    educations: DEFAULT_EDUCATIONS,
    certificates: [],
    services: DEFAULT_SERVICES,
    socialLinks: DEFAULT_SOCIAL_LINKS,
  };
}
