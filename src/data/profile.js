/**
 * =============================================================================
 * PROFILE CONFIGURATION - Abdullah Elardasy
 * =============================================================================
 * 
 * This file centralizes all personal information, branding, and content.
 * Edit this file directly to update author details, books, biography, etc.
 * Changes here will automatically reflect across the entire website.
 */

export const profile = {
  /**
   * AUTHOR INFORMATION
   * Basic personal details and social media links
   */
  author: {
    name: "Abdullah Elardasy",
    fullName: "Abdullah Haidir",
    brand: "Elardasy.",
    nameBrand: "Elardasy.", // For Navbar/Footer compatibility
    roleEyebrow: "PENULIS • SASTRA & REFLEKSI",
    
    // Social Media
    instagram: "@abdullah_elardasy",
    instagramUrl: "https://instagram.com/abdullah_elardasy",
    whatsappNumber: "6285704530262",
    whatsappUrl: "https://wa.me/6285704530262",
    
    // Location
    location: "Lamongan, Jawa Timur"
  },

  /**
   * HERO SECTION
   * Homepage hero headline, rotating words, and statistics
   */
  hero: {
    headlinePrefix: "Merangkai Kisah yang Menyelami Kedalaman",
    rotatingWords: ["Rasa.", "Makna.", "Sunyi."],
    subheadline: "Ruang berbagi cerita, esai reflektif, dan catatan perjalanan literasi yang menyentuh keindahan sunyi dalam keseharian.",
    
    // Statistics displayed below the hero
    stats: [
      { value: "3", label: "Buku Terbit" },
      { value: "30+", label: "Cerpen & Esai" },
      { value: "2016", label: "Mulai Berkarya" }
    ]
  },

  /**
   * FEATURED BOOKS
   * Books displayed in the fanned stack on homepage
   * Images should be placed in public/ folder: book-1.jpg, book-2.jpg, book-3.jpg
   */
  featuredBooks: [
    {
      id: 1,
      title: "Lelaki Pengejar Senja",
      type: "Antologi Cerpen Bersama",
      year: "2019",
      publisher: "FKJS Langitan",
      synopsis: "Kumpulan cerita pendek yang merekam dinamika keseharian, persahabatan, dan perenungan spiritual di balik dinding pesantren.",
      coverFile: "book-1.jpg" // Place this image in public/ folder
    },
    {
      id: 2,
      title: "Jazirah Al Janain",
      type: "Buku Antologi Cerpen Solo",
      year: "2021",
      publisher: "FKJS Langitan",
      synopsis: "Menghimpun karya-karya spekulatif, filosofis, dan reflektif pilihan dengan sentuhan tasawuf dan imajinasi lintas dimensi.",
      coverFile: "book-2.jpg" // Place this image in public/ folder
    },
    {
      id: 3,
      title: "Antologi Cerpen Angkatan Maqoshidana",
      type: "Antologi Cerpen Bersama",
      year: "2023",
      publisher: "FKJS Langitan",
      synopsis: "Karya buku ketiga yang merangkum mozaik kisah dan kenangan perjalanan santri bersama angkatan.",
      coverFile: "book-3.jpg" // Place this image in public/ folder
    }
  ],

  /**
   * ABOUT / BIOGRAPHY
   * Complete author biography and philosophy
   */
  bio: {
    // Short tagline for footer
    tagline: "Ruang berbagi cerita, esai reflektif, dan catatan perjalanan literasi yang menyentuh keindahan sunyi dalam keseharian."
  },

  about: {
    // Biography paragraphs
    biography: [
      "Abdullah Elardasy adalah suara literasi kontemporer yang mendedikasikan diri untuk mengeksplorasi kedalaman emosi manusia melalui narasi yang dirangkai dengan cermat. Tulisannya menangkap keindahan halus yang ditemukan dalam momen sehari-hari, mengubah pengalaman biasa menjadi refleksi mendalam tentang kehidupan, cinta, dan ruang-ruang di antaranya.",
      
      "Dengan latar belakang yang mencakup penulisan kreatif dan studi budaya, Abdullah membawa perspektif unik ke dalam karya literasinya. Cerita-ceritanya sering kali menenun tema-tema identitas, rasa memiliki, dan ketahanan sunyi dari jiwa manusia. Setiap karya dikonstruksi dengan hati-hati dengan perhatian pada bahasa, ritme, dan keaslian emosional.",
      
      "Perjalanan literasi Abdullah dimulai dengan kecintaan mendalam pada membaca yang berkembang menjadi gairah untuk menciptakan dunia melalui kata-kata. Mengambil inspirasi dari literatur klasik dan kontemporer, ia merangkai narasi yang menghormati tradisi literasi sembari berbicara pada sensibilitas modern."
    ],

    // Philosophy quote
    philosophy: "Menulis, bagi saya, adalah tindakan menghubungkan—jembatan antara momen kesendirian dan pengalaman bersama. Saya percaya pada kekuatan cerita untuk menerangi yang terabaikan, memberi suara pada yang tak terucapkan, dan mengingatkan kita akan kemanusiaan bersama kita.",

    // Literary pillars/focus areas
    pillars: [
      {
        icon: "Feather",
        title: "Cerpen & Fiksi Sejarah",
        description: "Narasi yang menenun kisah kehidupan dan masa lalu"
      },
      {
        icon: "FileText",
        title: "Esai Reflektif & Tasawwuf",
        description: "Pemikiran mendalam tentang spiritualitas dan kehidupan"
      },
      {
        icon: "PenTool",
        title: "Puisi & Catatan Sunyi",
        description: "Ekspresi liris dari pengalaman dan perenungan"
      },
      {
        icon: "BookOpen",
        title: "Naskah & Manuskrip",
        description: "Karya panjang yang dikurasi dengan hati-hati"
      }
    ],

    // Timeline / achievements
    timeline: [
      {
        year: "2017",
        description: "Memulai perjalanan menulis dengan fokus pada cerpen dan esai reflektif"
      },
      {
        year: "2019 - 2021",
        description: "Mengembangkan voice literasi unik melalui berbagai publikasi dan karya kolaboratif"
      },
      {
        year: "2022 - Sekarang",
        description: "Fokus pada naskah panjang, manuskrip, dan proyek literasi yang lebih mendalam"
      }
    ]
  }
}

export default profile
