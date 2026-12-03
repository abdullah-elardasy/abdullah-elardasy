import { BookOpen, Calendar, ArrowRight } from 'lucide-react'
import BotanicalLineart from '../components/BotanicalLineart'

export default function Works() {
  // Hardcoded authentic books - remove dummy English data
  const AUTHENTIC_BOOKS = [
    {
      id: 1,
      title: "Lelaki Pengejar Senja",
      year: "2019",
      category: "Antologi Cerpen Bersama",
      description: "Kumpulan cerita pendek yang merekam dinamika keseharian, persahabatan, dan perenungan spiritual di balik dinding pesantren.",
      sample_chapter: `"Senja itu bukan sekadar pertemuan langit dan bumi, tetapi pergulatan antara cahaya dan kegelapan—antara harapan yang masih bersisa dan kenyataan yang menjelang. Kami, para santri di sudut pesantren ini, selalu menanti senja. Bukan karena ia membawa istirahat, melainkan karena ia mengajarkan kami untuk melepas—melepas semua yang berat di siang hari, semua yang tak terucap di kelas ngaji, semua yang tertahan di dada."

Lelaki Pengejar Senja menceritakan perjalanan emosional para santri yang mencari makna di balik rutinitas harian pesantren—dari pagi yang dingin hingga malam yang sunyi, dari persahabatan yang tulus hingga kegundahan yang tersembunyi.`
    },
    {
      id: 2,
      title: "Jazirah Al Janain",
      year: "2021",
      category: "Buku Antologi Cerpen Solo",
      description: "Menghimpun karya-karya spekulatif, filosofis, dan reflektif pilihan dengan sentuhan tasawuf dan imajinasi lintas dimensi.",
      sample_chapter: `"Di pulau yang tak pernah tercatat dalam peta dunia, ada sebuah jazirah yang konon menjadi persimpangan antara alam nyata dan alam batin. Konon, siapa yang sampai ke sana dengan hati yang bersih akan melihat surga dalam bentuk yang tak terbayangkan. Namun siapa yang datang dengan niat keliru, akan tersesat dalam labirin ingatannya sendiri."

Jazirah Al Janain adalah kumpulan cerita spekulatif yang menjelajahi batas-batas realitas, spiritualitas, dan imajinasi. Dari kisah tentang pencari kebenaran yang tersesat dalam mimpi hingga legenda tentang cahaya yang menuntun jiwa-jiwa yang gelisah, setiap cerpen di dalam buku ini mengajak pembaca untuk merenung lebih dalam tentang makna eksistensi.`
    },
    {
      id: 3,
      title: "Antologi Cerpen Angkatan Maqoshidana",
      year: "2023",
      category: "Antologi Cerpen Bersama",
      description: "Karya buku ketiga yang merangkum mozaik kisah dan kenangan perjalanan santri bersama angkatan.",
      sample_chapter: `"Angkatan Maqoshidana—nama yang kami pilih bukan tanpa makna. Maqoshid berarti tujuan, maksud, atau esensi dari sesuatu. Kami ingin cerita-cerita kami memiliki maksud yang jelas: berbagi, mengingat, dan merayakan perjalanan kami sebagai santri yang tumbuh bersama di pesantren ini."

Buku ini adalah mozaik kenangan—cerita tentang tawa di kamar asrama, perdebatan di perpustakaan, tangis di sudut masjid, dan keheningan di malam Jumat. Setiap penulis membawa suaranya sendiri, namun semuanya disatukan oleh ikatan persaudaraan yang terjalin selama bertahun-tahun di pondok pesantren.`
    }
  ]

  return (
    <div className="min-h-screen bg-cream py-16 relative overflow-hidden">
      <BotanicalLineart variant={8} tone="cream" position="top-right" className="w-24 sm:w-32" />
      <div className="max-w-6xl mx-auto px-5 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-block mb-4">
            <span className="text-xs font-medium tracking-[0.2em] uppercase text-olive">
              PORTOFOLIO KARYA
            </span>
          </div>
          <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-espresso mb-6">
            Karya Panjang
          </h1>
          <p className="text-lg text-espresso/70 max-w-2xl mx-auto leading-relaxed">
            Naskah, manuskrip, dan karya literasi panjang yang dikurasi dengan cermat dan penuh makna.
          </p>
        </div>

        {/* Works Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {AUTHENTIC_BOOKS.map((work) => (
            <div
              key={work.id}
              className="bg-sand border border-border rounded-3xl overflow-hidden hover:shadow-lg transition-all"
            >
              {/* Content */}
              <div className="p-8">
                {/* Category Badge */}
                <div className="mb-4">
                  <span className="inline-block px-4 py-1.5 bg-olive/10 text-olive text-xs font-medium rounded-full">
                    {work.category}
                  </span>
                </div>

                {/* Title */}
                <h2 className="font-serif text-2xl font-semibold text-olive mb-2">
                  {work.title}
                </h2>

                {/* Year */}
                <div className="flex items-center space-x-3 text-sm text-olive/60 mb-6">
                  <Calendar size={16} />
                  <span>Tahun: {work.year}</span>
                </div>

                {/* Description */}
                <p className="text-olive/80 leading-relaxed mb-6">
                  {work.description}
                </p>

                {/* Sample Chapter */}
                {work.sample_chapter && (
                  <div className="border-t border-border pt-6">
                    <h3 className="font-serif text-lg font-semibold text-olive mb-3 flex items-center space-x-2">
                      <BookOpen size={18} />
                      <span>Kutipan Pembuka</span>
                    </h3>
                    <div className="bg-cream rounded-2xl p-5 max-h-64 overflow-y-auto">
                      <p className="font-reading text-olive/80 text-sm leading-relaxed whitespace-pre-wrap">
                        {work.sample_chapter}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="mt-16 bg-olive text-cream rounded-3xl p-8 sm:p-12 text-center">
          <h2 className="font-serif text-2xl sm:text-3xl font-semibold mb-4">
            Kolaborasi Literasi
          </h2>
          <p className="text-cream/90 mb-8 max-w-2xl mx-auto leading-relaxed">
            Tertarik untuk berkolaborasi dalam proyek literasi atau mendiskusikan karya? Mari terhubung dan ciptakan sesuatu yang bermakna bersama.
          </p>
          <a
            href="https://wa.me/6285704530262?text=Halo,%20saya%20tertarik%20untuk%20berkolaborasi..."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center space-x-2 bg-cream text-olive rounded-full px-8 py-3 font-medium hover:bg-cream/90 transition-all"
          >
            <span>Hubungi Saya</span>
            <ArrowRight size={18} />
          </a>
        </div>
      </div>
    </div>
  )
}
