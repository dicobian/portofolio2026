// ============================================================
// FOTO PROFIL
// Ganti src <img id="profile-photo"> dengan path/URL 
// ============================================================

// ============================================================
// 1. TRANSLATIONS — TEKS UI (ID + EN)
// ============================================================
export const nama = 'Ahmad Habib'
export const foto = './foto.jpg'
export const translations = {
    id: {
    nav_about: "Tentang",
    nav_skill: "Keahlian",
    nav_experience: "Pengalaman",
    nav_projects: "Projek",
    nav_cert: "Sertifikasi",
    nav_contact: "Kontak",
    hero_badge: "IT SUPPORT & WEB DEVELOPER",
    hero_iam: "Halo, saya",
    about_short: "Spesialis Operasional & Dukungan IT dengan pengalaman 2 tahun di infrastruktur perangkat keras, jaringan, dan pengembangan web (Laravel).",
    hero_cta1: "Lihat Pengalaman →",
    hero_cta2: "Hubungi Saya",
    title_skill: "⚡ Keahlian",
    title_experience: "💼 Pengalaman Kerja",
    title_projects: "🚀 Projek",
    projects_subtitle: "Beberapa proyek yang pernah saya kerjakan, dari pengembangan aplikasi internal hingga deployment server.",
    title_education: "🎓 Pendidikan",
    title_cert: "📜 Kursus & Sertifikasi",
    title_contact: "✉️ Kontak",
    contact_desc: "Punya proyek atau butuh bantuan teknis?<br><strong>Jangan ragu hubungi saya!</strong>",
    contact_cta: "Kirim Email Sekarang",
    marquee_1: "✦ TERBUKA UNTUK PELUANG BARU",
    marquee_2: "✦ IT SUPPORT & WEB DEVELOPER",
    marquee_3: "✦ MARI BERKOLABORASI",
    footer_made: "Dibuat dengan",
    footer_coffee: "dan banyak kopi.",
    footer_rights: "All rights reserved.",
    back_top: "Kembali ke atas",
    ipk: "IPK",
    status_completed: "Selesai",
    status_ongoing: "Berjalan",
    view_detail: "Lihat Detail",
    },
    en: {
    nav_about: "About",
    nav_skill: "Skills",
    nav_experience: "Experience",
    nav_projects: "Projects",
    nav_cert: "Certifications",
    nav_contact: "Contact",
    hero_badge: "IT SUPPORT & WEB DEVELOPER",
    hero_iam: "Hello, I'm",
    about_short: "IT Operations & Support Specialist with 2 years of experience in hardware infrastructure, networking, and web development (Laravel).",
    hero_cta1: "View Experience →",
    hero_cta2: "Contact Me",
    title_skill: "⚡ Skills",
    title_experience: "💼 Work Experience",
    title_projects: "🚀 Projects",
    projects_subtitle: "Some projects I've worked on, from internal application development to server deployment.",
    title_education: "🎓 Education",
    title_cert: "📜 Courses & Certifications",
    title_contact: "✉️ Contact",
    contact_desc: "Have a project or need technical help?<br><strong>Don't hesitate to reach out!</strong>",
    contact_cta: "Send Email Now",
    marquee_1: "✦ OPEN TO NEW OPPORTUNITIES",
    marquee_2: "✦ IT SUPPORT & WEB DEVELOPER",
    marquee_3: "✦ LET'S COLLABORATE",
    footer_made: "Made with",
    footer_coffee: "and lots of coffee.",
    footer_rights: "All rights reserved.",
    back_top: "Back to top",
    ipk: "GPA",
    status_completed: "Completed",
    status_ongoing: "Ongoing",
    view_detail: "View Detail",
    }
};

// ============================================================
// 2. DATA KONTAK & META
// ============================================================
export const metaData = [
    { icon: "📍", text: { id: "Pandeglang, Banten", en: "Pandeglang, Banten" } },
    { icon: "✉", text: "dirosah.ilmahdi@gmail.com", link: "mailto:dirosah.ilmahdi@gmail.com" },
    { icon: "📱", text: "+62 857-7380-2545", link: "tel:+6285773802545" },
    { icon: "🔗", text: "linkedin.com/in/ahmadhabib-a58285205", link: "https://www.linkedin.com/in/ahmadhabib-a58285205" },
    { icon: "🌐", text: "https://github.com/dicobian", link: "https://github.com/dicobian" },
];

// ============================================================
// 3. DATA SKILL (tanpa level)
// ============================================================
export const skillsData = {
    id: [
    "Perakitan PC Desktop",
    "Diagnostik Perangkat Keras",
    "Pemeliharaan Preventif",
    "Penggantian & Peningkatan Komponen",
    "Linux",
    "Shared Hosting (Hostinger)",
    "Google Cloud Platform",
    "Email Server",
    "Apache Web Server",
    "PHP (Laravel)",
    "JavaScript",
    "Windows",
    "macOS",
    "Firewall",
    "Quality of Service",
    "Network Management",
    "Wireless",
    "Bridging",
    "Routing",
    "Tunnels",
    "Konfigurasi Router",
    "Instalasi Infrastruktur Jaringan",
    ],
    en: [
    "Desktop PC Assembly",
    "Hardware Diagnostics",
    "Preventive Maintenance",
    "Component Replacement & Upgrade",
    "Linux",
    "Shared Hosting (Hostinger)",
    "Google Cloud Platform",
    "Email Server",
    "Apache Web Server",
    "PHP (Laravel)",
    "JavaScript",
    "Windows",
    "macOS",
    "Firewall",
    "Quality of Service",
    "Network Management",
    "Wireless",
    "Bridging",
    "Routing",
    "Tunnels",
    "Router Configuration",
    "Network Infrastructure Installation",
    ]
};

// ============================================================
// 4. DATA PENGALAMAN KERJA
// ============================================================
export const experiencesData = [
    {
    period: { id: "November 2024 — November 2025", en: "November 2024 — November 2025" },
    title: { id: "IT Staff & Software Developer", en: "IT Staff & Software Developer" },
    company: "Isolutions Indonesia – Bekasi Selatan",
    points: {
        id: [
        "Manajemen Infrastruktur & Jaringan: Instalasi dan pemeliharaan perangkat keras (PC, Server, Printer), instalasi jaringan fisik, dan konfigurasi router.",
        "Pengembangan Aplikasi: Mengembangkan aplikasi web internal menggunakan PHP (Laravel) serta membuat website company profile dengan WordPress.",
        "Server Deployment: Mengelola deployment aplikasi web di server internal produksi dan platform shared hosting (Hostinger).",
        "Technical Support: Menangani insiden teknikal harian secara remote maupun langsung, mencakup masalah jaringan, Windows & macOS, serta hardware."
        ],
        en: [
        "Infrastructure & Network Management: Installed and maintained hardware (PCs, Servers, Printers), physical network setup, and router configuration.",
        "Application Development: Developed internal web applications using PHP (Laravel) and built company profile websites with WordPress.",
        "Server Deployment: Managed web application deployment on internal production servers and shared hosting (Hostinger).",
        "Technical Support: Handled daily technical incidents remotely and on-site, covering network, Windows & macOS, and hardware issues."
        ]
    }
    },
    {
    period: { id: "Juni 2023 — Desember 2023", en: "June 2023 — December 2023" },
    title: { id: "IT Staff Intern", en: "IT Staff Intern" },
    company: "Resindo – Bekasi Selatan",
    points: {
        id: [
        "Pengembangan Aplikasi: Mengembangkan aplikasi web internal menggunakan PHP (Laravel) dan membuat website company profile dengan WordPress.",
        "Server Deployment: Mengelola deployment aplikasi web di server internal produksi dan platform shared hosting (Hostinger).",
        "Technical Support: Menangani insiden teknikal harian secara remote maupun langsung, mencakup masalah jaringan, Windows & macOS, serta hardware."
        ],
        en: [
        "Application Development: Developed internal web applications using PHP (Laravel) and built company profile websites with WordPress.",
        "Server Deployment: Managed web application deployment on internal production servers and shared hosting (Hostinger).",
        "Technical Support: Handled daily technical incidents remotely and on-site, covering network, Windows & macOS, and hardware issues."
        ]
    }
    },
];

// ============================================================
// 5. DATA PROJEK (BARU — mudah diedit)
//    - status: "completed" atau "ongoing"
//    - link: opsional (isi "#" atau URL)
// ============================================================
export const projectsData = [
    {
    emoji: "🏢",
    status: "completed",
    title: {
        id: "Aplikasi Internal Perusahaan",
        en: "Company Internal Application"
    },
    desc: {
        id: "Aplikasi web internal berbasis Laravel untuk kebutuhan operasional perusahaan, mencakup manajemen data dan alur kerja tim.",
        en: "Laravel-based internal web application for company operations, covering data management and team workflows."
    },
    tags: ["Laravel", "PHP", "MySQL", "Bootstrap"],
    link: "#"
    },
    {
    emoji: "🌐",
    status: "completed",
    title: {
        id: "Website Company Profile",
        en: "Company Profile Website"
    },
    desc: {
        id: "Website company profile responsif menggunakan WordPress, lengkap dengan halaman layanan, portofolio, dan kontak.",
        en: "Responsive company profile website built with WordPress, complete with services, portfolio, and contact pages."
    },
    tags: ["WordPress", "Elementor", "SEO"],
    link: "#"
    },
    {
    emoji: "🖥️",
    status: "completed",
    title: {
        id: "Deployment Server Produksi",
        en: "Production Server Deployment"
    },
    desc: {
        id: "Mengelola deployment aplikasi web di server internal produksi dan shared hosting Hostinger, termasuk konfigurasi domain & SSL.",
        en: "Managed web app deployment on internal production servers and Hostinger shared hosting, including domain & SSL configuration."
    },
    tags: ["Linux", "Apache", "Hostinger", "SSL"],
    link: "#"
    },
    {
    emoji: "🔧",
    status: "ongoing",
    title: {
        id: "Setup Infrastruktur Jaringan",
        en: "Network Infrastructure Setup"
    },
    desc: {
        id: "Instalasi dan konfigurasi jaringan fisik kantor: kabel, router, wireless access point, dan firewall dasar untuk keamanan.",
        en: "Office physical network installation and configuration: cabling, routers, wireless access points, and basic firewall for security."
    },
    tags: ["Routing", "Wireless", "Firewall", "Mikrotik"],
    link: "#"
    },
    {
    emoji: "☁️",
    status: "completed",
    title: {
        id: "Cloud & Email Server Setup",
        en: "Cloud & Email Server Setup"
    },
    desc: {
        id: "Konfigurasi layanan Google Cloud Platform (GCP) core service dan setup email server untuk kebutuhan internal perusahaan.",
        en: "Configured Google Cloud Platform (GCP) core services and set up email servers for internal company needs."
    },
    tags: ["GCP", "Email Server", "Cloud"],
    link: "#"
    },
    {
    emoji: "🛠️",
    status: "ongoing",
    title: {
        id: "Maintenance & Troubleshooting",
        en: "Maintenance & Troubleshooting"
    },
    desc: {
        id: "Pemeliharaan preventif perangkat keras & perbaikan PC/laptop, serta penanganan insiden teknis harian (Windows, macOS, jaringan).",
        en: "Preventive hardware maintenance & PC/laptop repair, plus daily technical incident handling (Windows, macOS, network)."
    },
    tags: ["Hardware", "Windows", "macOS", "Support"],
    link: "#"
    },
];

// ============================================================
// 6. DATA PENDIDIKAN
// ============================================================
export const educationData = {
    degree: { id: "Sarjana Teknik Informatika", en: "Bachelor of Informatics Engineering" },
    university: "Universitas Muhammadiyah Prof. DR. Hamka",
    ipk: "3.35",
    period: { id: "2020 — 2024", en: "2020 — 2024" },
};

// ============================================================
// 7. DATA SERTIFIKASI
// ============================================================
export const certificationsData = [
    { year: "2023", name: "MBKM Program Bangkit — Cloud Computing Learning Path" },
    { year: "2023", name: "Coursera — The Bits and Bytes of Computer Networking" },
    { year: "2023", name: "System Administration and IT Infrastructure Services" },
    { year: "2025", name: "Dicoding — Memulai Pemrograman dengan Python" },
    { year: "2026", name: "Cisco NetAcad — Basic Networking" },
    { year: "2026", name: "MTCNA — Pelatihan & Sertifikasi Jaringan Mikrotik" },
];
