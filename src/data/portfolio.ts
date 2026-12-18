export interface NavItem {
  id: string;
  label: string;
  javaneseNumeral: string;
}

export interface EducationItem {
  institution: string;
  degree: string;
  period: string;
  location: string;
  focus: string;
  highlights: string[];
}

export interface JourneyItem {
  id: string;
  period: string;
  title: string;
  organization: string;
  category: "Akademik" | "Organisasi" | "Riset & Kompetisi" | "Riset & Akademik";
  description: string;
  tags: string[];
}

export interface ProjectImage {
  src: string;
  alt: string;
  caption?: string;
}

export interface ProjectVideo {
  src: string;
  title: string;
  caption?: string;
}

export interface ProjectItem {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  category: string;
  year: string;
  featured?: boolean;
  summary: string;
  architecture: string;
  highlights: string[];
  techStack: string[];
  metrics: { label: string; value: string }[];
  images: ProjectImage[];
  video?: ProjectVideo;
  repoUrl?: string;
}

export interface SkillDomain {
  id: string;
  title: string;
  javaneseSubtitle: string;
  description: string;
  coreTools: string[];
  capabilities: { name: string; level: number }[];
}

export interface AchievementItem {
  id: string;
  title: string;
  issuer: string;
  year: string;
  category: "Kompetisi Robotika" | "Sertifikasi Teknis" | "Akademik";
  credentialId?: string;
  description: string;
  images?: string[];
}

export interface SocialLink {
  id: string;
  label: string;
  handle: string;
  href: string;
}

export const SITE_CONFIG = {
  brand: "ARUNIKA",
  tagline: "Portofolio Akademik · Web, IoT & Robotika",
  owner: "Eky Bryan Ramadhana",
  role: "Mahasiswa Teknologi Informasi · Web, IoT & Robotika",
  location: "Indonesia",
  email: "ekybryan.ramadhana@gmail.com",
  arjunaImagePath: "/images/arjuna.png",
  javaneseQuote: {
    text: "Sura Dira Jayaningrat, Lebur Dening Pangastuti",
    meaning:
      "Pepatah Jawa tentang pentingnya ketenangan, ketekunan, dan sikap rendah hati saat menghadapi persoalan.",
  },
};

export const NAV_ITEMS: NavItem[] = [
  { id: "home", label: "Home", javaneseNumeral: "01" },
  { id: "about", label: "About", javaneseNumeral: "02" },
  { id: "journey", label: "Journey", javaneseNumeral: "03" },
  { id: "projects", label: "Projects", javaneseNumeral: "04" },
  { id: "skills", label: "Skills", javaneseNumeral: "05" },
  { id: "achievements", label: "Achievements", javaneseNumeral: "06" },
  { id: "contact", label: "Contact", javaneseNumeral: "07" },
];

export const HERO_DATA = {
  eyebrow: "ARUNIKA — PORTOFOLIO AKADEMIK",
  greeting: "Halo, saya",
  name: "Eky Bryan Ramadhana",
  headline: "Web Development, IoT & Robotika",
  description:
    "Saya mahasiswa sistem komputer yang tertarik pada pengembangan web, mikrokontroler, dan sistem berbasis IoT. Sebagian besar proyek yang saya kerjakan berawal dari tugas perkuliahan, kegiatan robotika kampus, dan eksperimen mandiri.",
  primaryCta: { label: "Lihat Proyek", href: "#projects" },
  secondaryCta: { label: "Riwayat & Pengalaman", href: "#journey" },
  editorialMetrics: [
    { label: "Bidang Utama", value: "Web · IoT · Robotika" },
    { label: "Proyek Utama", value: "4 Proyek Terdokumentasi" },
    { label: "Konsep Visual", value: "Modern Javanese Heritage" },
  ],
};

export const ABOUT_DATA = {
  sectionLabel: "02 · PROFIL & PENDIDIKAN",
  title: "Tentang Saya",
  lead: "Saya menggunakan nama ARUNIKA untuk merangkum catatan kuliah, eksperimen perangkat keras, dan proyek web yang saya bangun selama masa studi.",
  paragraphs: [
    "Ketertarikan saya berawal dari rasa penasaran tentang bagaimana sensor dan mikrokontroler dapat membaca kondisi sekitar lalu mengirimkannya ke antarmuka web yang mudah dipantau. Dari situ, saya mulai belajar pemrograman C/C++ untuk embedded system sekaligus mendalami Next.js dan TypeScript di sisi frontend.",
    "Di luar kelas, saya banyak menghabiskan waktu merakit robot, melakukan kalibrasi sensor, dan memperbaiki rangkaian yang sering bermasalah saat diuji coba. Proses debugging perangkat keras dan perangkat lunak inilah yang paling banyak membentuk cara kerja saya.",
  ],
  education: [
    {
      institution: "ITB STIKOM BALI",
      degree: "Mahasiswa Sarjana Sistem Komputer",
      period: "Sedang Menempuh Studi",
      location: "Indonesia",
      focus: "Pengembangan Web, Internet of Things, dan Robotika",
      highlights: [
        "Mengerjakan proyek terapan berbasis ESP32/ESP8266 dan antarmuka web.",
        "Terlibat dalam perakitan dan pemrograman robot untuk kebutuhan latihan dan kompetisi.",
        "Mempelajari struktur data, jaringan komputer, serta integrasi sensor dan aktuator.",
      ],
    },
    {
      institution: "SMAN 1 KUTA SELATAN",
      degree: "Sekolah Menengah Atas / Kejuruan",
      period: "Lulus",
      location: "Indonesia",
      focus: "Dasar Pemrograman, dan Logika Pemrograman",
      highlights: [
        "Mulai mengenal dasar elektronika, penyolderan komponen, dan logika pemrograman awal.",
      ],
    },
  ] satisfies EducationItem[],
};

export const JOURNEY_DATA: JourneyItem[] = [
  {
    id: "j-1",
    period: "Proyek Terbaru",
    title: "Smart Attendance System",
    organization: "Eksperimen Mandiri & Tugas Terapan",
    category: "Riset & Akademik",
    description:
      "Sistem presensi berbasis RFID yang mengintegrasikan mikrokontroler dengan aplikasi web untuk membantu pencatatan dan pemantauan kehadiran siswa.",
    tags: ["ESP8266", "RC522 RFID", "Next.js", "TypeScript"],
  },
  {
    id: "j-2",
    period: "Kegiatan Robotika",
    title: "Perakitan & Pemrograman Mini Soccer",
    organization: "Tim Robotika Komunitas",
    category: "Organisasi",
    description:
      "Mini Soccer Robot merupakan proyek robotika yang dikembangkan sebagai persiapan mengikuti kompetisi robot sepak bola. Proyek ini menjadi pengalaman dalam menerapkan pengetahuan elektronika, pemrograman mikrokontroler, dan sistem kendali robot, sekaligus mewakili komunitas dalam kegiatan perlombaan",
    tags: ["ESP32", "C++", "Custom MCU", "PS3 Controller"],
  },
  {
    id: "j-3",
    period: "Proyek Perkuliahan",
    title: "Prototipe Smart Parking Berbasis IoT",
    organization: "Tugas Kuliah & Praktikum",
    category: "Akademik",
    description:
      "Membuat maket sistem parkir otomatis menggunakan sensor jarak di tiap slot dan motor servo sebagai palang pintu. Data ketersediaan slot ditampilkan langsung pada halaman web sederhana agar mudah dipantau.",
    tags: ["ESP32", "Ultrasonic", "Servo", "Web Dashboard"],
  },
  {
    id: "j-4",
    period: "Kompetisi & Latihan",
    title: "Pengembangan Robot Line Follower",
    organization: "Kegiatan Robotika",
    category: "Riset & Kompetisi",
    description:
      "Belajar menyusun logika pembacaan array sensor garis dan melakukan tuning PID secara berulang di lintasan uji. Bagian yang paling menantang adalah menjaga robot tetap stabil saat melewati tikungan tajam dan persimpangan.",
    tags: ["PID Control", "IR Sensor", "Embedded C", "PCB"],
  },
  {
    id: "j-5",
    period: "Awal Kuliah",
    title: "Dasar Pemrograman & Elektronika",
    organization: "Perkuliahan Semester Awal",
    category: "Akademik",
    description:
      "Mempelajari dasar bahasa C/C++, algoritma, HTML/CSS/JavaScript, serta rangkaian dasar mikrokontroler sebagai bekal sebelum masuk ke proyek IoT dan robotika.",
    tags: ["C/C++", "JavaScript", "Python", "Mikrokontroler"],
  },
];

export const PROJECTS_DATA: ProjectItem[] = [
  {
    id: "senscro",
    slug: "senscro",
    title: "Smart Attendance System (SENSCRO)",
    subtitle: "Sistem Presensi Siswa Berbasis RFID dan Web",
    category: "IoT & Embedded",
    year: "2026",
    featured: true,
    summary:
      "Sistem presensi yang mengintegrasikan kartu RFID dengan aplikasi web untuk mencatat dan memantau kehadiran siswa. (Catatan: repository GitHub tidak dapat diakses secara publik sehingga detail implementasi lanjutan perlu dilengkapi manual).",
    architecture:
      "Berdasarkan dokumentasi awal yang tersedia, perangkat menggunakan ESP8266 yang terhubung dengan modul RFID RC522 untuk membaca UID kartu siswa saat ditempelkan, lalu mengirimkan data presensi ke aplikasi web. [Perlu dilengkapi dari repository privat: detail endpoint API, skema database, dan alur tampilan dashboard].",
    highlights: [
      "Mengintegrasikan modul RFID RC522 dengan ESP8266 untuk membaca identitas kartu siswa.",
      "Menampilkan antarmuka web untuk pencatatan dan pemantauan kehadiran.",
      "[Perlu dilengkapi]: Verifikasi struktur database, endpoint, dan fitur laporan dari repository SENSCRO.",
    ],
    techStack: ["ESP8266", "RC522 RFID", "LCD 16x2", "Next.js", "TypeScript", "Tailwind CSS"],
    metrics: [
      { label: "Perangkat & Antarmuka", value: "ESP8266 · RC522 · Web" },
      { label: "Fokus", value: "Pencatatan Presensi" },
      { label: "Status Data", value: "Perlu Verifikasi Repo" },
    ],
    images: [
      {
        src: "/images/senscro-1.png",
        alt: "Dokumentasi Smart Attendance System (SENSCRO)",
        caption: "Perangkat ESP8266, modul RFID RC522, dan tampilan dashboard presensi.",
      },
    ],
    repoUrl: "https://github.com/ky-bram/sibertani-next.git",
  },
  {
    id: "smart-parking",
    slug: "smart-parking",
    title: "Smart Parking System",
    subtitle: "Sistem Monitoring Slot Parkir dan Booking Otomatis",
    category: "IoT & Embedded System",
    year: "2026",
    summary:
      "Proyek sistem parkir berbasis IoT yang memanfaatkan sensor untuk mendeteksi ketersediaan slot parkir. Sistem dilengkapi RFID untuk akses kendaraan serta website untuk monitoring dan pemesanan tempat parkir.",
    architecture:
      "Sistem ini menggunakan ESP32 sebagai pusat kendali yang terhubung dengan sensor inframerah untuk mendeteksi ketersediaan tempat parkir. Informasi dari setiap slot diproses oleh mikrokontroler dan ditampilkan melalui LCD serta dashboard website. Sistem juga dilengkapi RFID untuk akses kendaraan dan fitur pemesanan slot parkir melalui web.",
    highlights: [
      "Menghubungkan sensor inframerah dengan ESP32 untuk mendeteksi kondisi slot parkir.",
      "Mengintegrasikan RFID sebagai sistem identifikasi akses kendaraan.",
      "Mengembangkan mekanisme palang otomatis menggunakan motor servo.",
      "Membuat dashboard untuk menampilkan status parkir dan fitur pemesanan tempat.",
    ],
    techStack: ["ESP32", "RFID RC522", "LCD 16x2 I2C", "IR Sensor", "Sensor Ultrasonik", "Motor Servo", "React / Next.js"],
    metrics: [
      { label: "Perangkat & Antarmuka", value: "ESP32 · RFID · Web" },
      { label: "Mekanisme & Deteksi", value: "Palang Servo · IR & Ultrasonik" },
      { label: "Fokus", value: "Monitoring & Booking Slot" },
    ],
    images: [
      {
        src: "/images/smart-parking-1.png",
        alt: "Dokumentasi Smart Parking System",
        caption: "Prototipe sistem parkir berbasis ESP32, palang servo, dan monitoring web.",
      },
    ],
    repoUrl: "https://github.com/ky-bram",
  },
  {
    id: "line-follower",
    slug: "robot-line-follower",
    title: "Robot Line Follower",
    subtitle: "Robot Pengikut Garis Berbasis ESP32 dan Sensor LDR",
    category: "Robotics & Embedded System",
    year: "2024 - Now",
    summary:
      "Robot yang dirancang untuk mengikuti lintasan garis menggunakan ESP32 sebagai mikrokontroler, sensor LDR sebagai pendeteksi lintasan, dan motor DC sebagai penggerak robot.",
    architecture:
      "Sensor LDR membaca perbedaan intensitas cahaya antara permukaan lintasan dan garis jalur, lalu mengirimkan nilai pembacaan ke ESP32. ESP32 memproses hasil pembacaan sensor tersebut sebagai dasar pengambilan keputusan untuk mengatur pergerakan motor DC sehingga robot dapat mengikuti lintasan.",
    highlights: [
      "Merancang pemasangan sensor LDR pada bagian bawah robot untuk membaca kondisi lintasan.",
      "Menghubungkan pembacaan sensor LDR ke ESP32 sebagai mikrokontroler utama.",
      "Membuat program di ESP32 untuk mengolah hasil pembacaan sensor dan mengatur pergerakan motor DC.",
      "Melakukan pengujian serta penyesuaian respons pergerakan robot terhadap perubahan jalur.",
    ],
    techStack: ["ESP32", "Sensor LDR", "Motor DC", "Embedded C"],
    metrics: [
      { label: "Perangkat & Antarmuka", value: "ESP32 · Sensor LDR" },
      { label: "Penggerak", value: "Motor DC" },
      { label: "Fokus", value: "Pelacakan Garis Lintasan" },
    ],
    images: [
      {
        src: "/images/line-follower-1.png",
        alt: "Dokumentasi Robot Line Follower",
        caption: "Unit Robot Line Follower berbasis ESP32, sensor LDR, dan motor DC.",
      },
    ],
    video: {
      src: "/videos/line-follower-demo.mp4",
      title: "Dokumentasi Robot Line Follower",
      caption: "Rekaman uji coba pergerakan Robot Line Follower mengikuti lintasan.",
    },
    repoUrl: "https://github.com/ekybryan",
  },
  {
    id: "mini-soccer",
    slug: "mini-soccer-robot",
    title: "Mini Soccer Robot",
    subtitle: "Robot Sepak Bola Kendali PS3 Controller (Format 2 vs 2)",
    category: "Robotics & Competition",
    year: "2026 - Now",
    summary:
      "Proyek robot mini soccer yang dikembangkan untuk pertandingan format 2 vs 2 robot dengan tujuan mempertahankan gawang sendiri dan mencetak gol ke gawang lawan.",
    architecture:
      "Perintah gerak dikirimkan oleh operator melalui PS3 Controller dan diterima oleh ESP32 sebagai pengendali. Sinyal kendali yang diproses ESP32 diteruskan melalui custom MCU untuk menggerakkan motor DC sehingga robot dapat bermanuver mempertahankan gawang sendiri serta menggiring dan mencetak gol ke gawang lawan dalam pertandingan 2 vs 2.",
    highlights: [
      "Menghubungkan input kendali dari PS3 Controller ke ESP32 sebagai pengendali robot.",
      "Mengintegrasikan custom MCU sebagai bagian dari sistem kendali dan rangkaian elektronik robot.",
      "Mengatur pergerakan motor DC untuk manuver bertahan dan mencetak gol.",
      "Melakukan pengujian serta persiapan robot untuk pertandingan format 2 vs 2 mewakili komunitas.",
    ],
    techStack: ["ESP32", "PS3 Controller", "Custom MCU", "Motor DC", "C++"],
    metrics: [
      { label: "Perangkat & Antarmuka", value: "ESP32 · PS3 Controller · Custom MCU" },
      { label: "Penggerak", value: "Motor DC" },
      { label: "Fokus", value: "Pertandingan 2 vs 2 (Bertahan & Gol)" },
    ],
    images: [
      {
        src: "/images/mini-soccer-1.png",
        alt: "Dokumentasi Mini Soccer Robot",
        caption: "Unit Mini Soccer Robot dengan kendali PS3 Controller, ESP32, dan custom MCU.",
      },
    ],
    repoUrl: "https://github.com/ekybryan",
  },
];

export const SKILLS_DATA: SkillDomain[] = [
  {
    id: "web",
    title: "Web Development",
    javaneseSubtitle: "Antarmuka & Aplikasi Web",
    description:
      "Saya menggunakan stack web modern untuk membangun halaman portofolio, formulir interaktif, serta dashboard pemantauan yang terhubung dengan proyek IoT.",
    coreTools: ["Next.js", "React", "TypeScript", "Tailwind CSS", "HTML/CSS", "Git"],
    capabilities: [
      { name: "Penyusunan Komponen Next.js & React", level: 85 },
      { name: "Penulisan Kode Terstruktur dengan TypeScript", level: 80 },
      { name: "Tata Letak Responsif dengan Tailwind CSS", level: 88 },
      { name: "Integrasi Tampilan Data Sensor ke Web", level: 78 },
    ],
  },
  {
    id: "iot",
    title: "IoT",
    javaneseSubtitle: "Mikrokontroler & Sensor",
    description:
      "Berpengalaman merangkai mikrokontroler dengan berbagai sensor dan aktuator, lalu mengirimkan datanya melalui jaringan lokal maupun internet.",
    coreTools: ["ESP32", "ESP8266", "Arduino", "MQTT / HTTP", "Ultrasonik", "Servo"],
    capabilities: [
      { name: "Pemrograman Node ESP32 & ESP8266", level: 85 },
      { name: "Pembacaan & Kalibrasi Sensor", level: 82 },
      { name: "Pengiriman Data via HTTP / MQTT", level: 78 },
      { name: "Kendali Aktuator (Servo & Relay)", level: 84 },
    ],
  },
  {
    id: "programming",
    title: "Programming",
    javaneseSubtitle: "Bahasa & Logika Pemrograman",
    description:
      "Bahasa yang paling sering saya pakai menyesuaikan kebutuhan proyek: C/C++ untuk mikrokontroler dan robot, serta TypeScript/JavaScript untuk web.",
    coreTools: ["C / C++", "TypeScript", "JavaScript", "Python", "Embedded C", "SQL Dasar"],
    capabilities: [
      { name: "C / C++ untuk Sistem Tertanam", level: 85 },
      { name: "TypeScript & JavaScript", level: 82 },
      { name: "Python untuk Skrip & Eksperimen", level: 75 },
      { name: "Debugging & Pemecahan Masalah", level: 83 },
    ],
  },
  {
    id: "robotics",
    title: "Robotics",
    javaneseSubtitle: "Kontrol & Perakitan Robot",
    description:
      "Terbiasa mengerjakan integrasi antara rangka mekanik, rangkaian elektronik, driver motor, dan logika kendali pada robot otonom.",
    coreTools: ["PID Control", "Driver Motor", "Sensor IR", "Sensor Jarak", "Penyolderan", "Desain Sasis"],
    capabilities: [
      { name: "Tuning PID untuk Line Follower", level: 86 },
      { name: "Logika Navigasi & State Machine", level: 82 },
      { name: "Perakitan Rangkaian & Driver Motor", level: 80 },
      { name: "Pengujian & Kalibrasi Lapangan", level: 84 },
    ],
  },
];

export const ACHIEVEMENTS_DATA: AchievementItem[] = [
  {
    id: "ach-1",
    title: "Partisipasi Tim Robotika Mini Soccer Robot",
    issuer: "Kegiatan Kompetisi Robotika",
    year: "Robotika",
    category: "Kompetisi Robotika",
    description:
      "Terlibat langsung dalam pengembangan sistem kendali, perakitan komponen elektronik, serta persiapan teknis Mini Soccer Robot untuk mewakili komunitas dalam perlombaan.",
    images: ["/images/achievements/pencapaian-1.png"],
  },
  {
    id: "ach-2",
    title: "Pengembangan & Uji Coba Robot Line Follower",
    issuer: "Latihan & Kompetisi Robotika",
    year: "Robotika",
    category: "Kompetisi Robotika",
    description:
      "Merancang program kendali motor berbasis ESP32 dan sensor LDR untuk mengikuti lintasan garis pada berbagai kondisi uji.",
    images: ["/images/achievements/pencapaian-2.png"],
  },
  {
    id: "ach-3",
    title: "Penyelesaian Proyek Terapan Smart Parking System",
    issuer: "Kegiatan Akademik",
    year: "Akademik",
    category: "Akademik",
    description:
      "Menyelesaikan prototipe sistem parkir otomatis berbasis ESP32, sensor inframerah, RFID, dan motor servo yang terhubung ke halaman pemantauan.",
    images: ["/images/achievements/pencapaian-3.png"],
  },
  {
    id: "ach-4",
    title: "Implementasi Smart Attendance System (SENSCRO)",
    issuer: "Eksperimen & Riset Mandiri",
    year: "IoT & Web",
    category: "Sertifikasi Teknis",
    description:
      "Mengintegrasikan modul RFID RC522 dan ESP8266 dengan aplikasi web berbasis Next.js untuk pencatatan dan pemantauan presensi siswa.",
    images: ["/images/achievements/pencapaian-4.png"],
  },
  {
    id: "ach-5",
    title: "Pembelajaran Mandiri Web Modern (Next.js & TypeScript)",
    issuer: "Portofolio & Studi Mandiri",
    year: "Web",
    category: "Sertifikasi Teknis",
    description:
      "Menerapkan komponen reusable, TypeScript, dan Tailwind CSS untuk membangun website portofolio serta antarmuka monitoring.",
    images: ["/images/achievements/pencapaian-5.png"],
  },
];

export const CONTACT_DATA = {
  sectionLabel: "07 · KONTAK",
  title: "Hubungi Saya",
  description:
    "Jika ingin berdiskusi tentang proyek web, IoT, robotika, atau peluang kolaborasi, silakan hubungi saya melalui email atau tautan di bawah ini.",
  email: "kuliahkyy@gmail.com",
  socials: [
    {
      id: "github",
      label: "GitHub",
      handle: "github.com/ky-bram",
      href: "https://github.com/ky-bram",
    },
    {
      id: "linkedin",
      label: "LinkedIn",
      handle: "linkedin.com/in/eky-bryan-ramadhana",
      href: "https://www.linkedin.com/in/eky-bryan-ramadhana-810365424?utm_source=share_via&utm_content=profile&utm_medium=member_android",
    },
    {
      id: "instagram",
      label: "Instagram",
      handle: "@ky_bram",
      href: "https://instagram.com/ky_bram",
    },
  ] satisfies SocialLink[],
};
