import { Instagram, MessageCircle, Mail, BookOpen } from 'lucide-react'
import AuthorSlider from '../components/AuthorSlider'

export default function About() {
  return (
    <div className="min-h-screen py-12">
      <div className="max-w-4xl mx-auto px-5">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl sm:text-5xl font-serif font-normal text-charcoal mb-4">
            Tentang Penulis
          </h1>
          <p className="text-lg text-slate">
            Penulis, pencerita, dan penjelajah kondisi kemanusiaan
          </p>
        </div>

        {/* Author Portrait */}
        <div className="flex justify-center mb-12">
          <div className="relative">
            <div className="w-64 h-64 sm:w-72 sm:h-72 rounded-2xl bg-sage/20 p-2">
              <AuthorSlider />
            </div>
          </div>
        </div>

        {/* Biography Section */}
        <div className="bg-ivory rounded-2xl p-8 sm:p-12 mb-12">
          <div className="prose-reading">
            <h2 className="text-3xl font-serif font-normal text-charcoal mb-6">
              Abdullah Elardasy
            </h2>
            
            <p className="mb-4">
              Abdullah Elardasy adalah suara literasi kontemporer yang mendedikasikan diri untuk mengeksplorasi kedalaman emosi manusia melalui narasi yang dirangkai dengan cermat. Tulisannya menangkap keindahan halus yang ditemukan dalam momen sehari-hari, mengubah pengalaman biasa menjadi refleksi mendalam tentang kehidupan, cinta, dan ruang-ruang di antaranya.
            </p>

            <p className="mb-4">
              Dengan latar belakang yang mencakup penulisan kreatif dan studi budaya, Abdullah membawa perspektif unik ke dalam karya literasinya. Cerita-ceritanya sering kali menenun tema-tema identitas, rasa memiliki, dan ketahanan sunyi dari jiwa manusia. Setiap karya dikonstruksi dengan hati-hati dengan perhatian pada bahasa, ritme, dan keaslian emosional.
            </p>

            <p className="mb-4">
              Perjalanan literasi Abdullah dimulai dengan kecintaan mendalam pada membaca yang berkembang menjadi gairah untuk menciptakan dunia melalui kata-kata. Mengambil inspirasi dari literatur klasik dan kontemporer, ia merangkai narasi yang menghormati tradisi literasi sembari berbicara pada sensibilitas modern.
            </p>

            <h3 className="text-2xl font-serif font-normal text-charcoal mt-8 mb-4">
              Filosofi Menulis
            </h3>

            <p className="mb-4">
              "Menulis, bagi saya, adalah tindakan menghubungkan—jembatan antara momen kesendirian dan pengalaman bersama. Saya percaya pada kekuatan cerita untuk menerangi yang terabaikan, memberi suara pada yang tak terucapkan, dan mengingatkan kita akan kemanusiaan bersama kita."
            </p>

            <h3 className="text-2xl font-serif font-normal text-charcoal mt-8 mb-4">
              Tema & Genre
            </h3>

            <ul className="list-disc ml-6 space-y-2 mb-4">
              <li>Fiksi Literasi & Cerita Pendek</li>
              <li>Esai Personal & Refleksi</li>
              <li>Puisi & Prosa Liris</li>
              <li>Komentar Budaya & Ulasan Buku</li>
              <li>Jurnal Intim & Observasi</li>
            </ul>
          </div>
        </div>

        {/* Collaboration CTA */}
        <div className="bg-gradient-to-br from-sage/10 to-peach/10 rounded-2xl p-8 sm:p-12">
          <div className="text-center mb-8">
            <BookOpen className="mx-auto mb-4 text-sage" size={48} />
            <h2 className="text-3xl font-serif font-normal text-charcoal mb-4">
              Mari Berkolaborasi
            </h2>
            <p className="text-lg text-slate mb-8 max-w-2xl mx-auto">
              Saya terbuka untuk peluang kolaborasi, undangan berbicara, tinjauan naskah, dan komisi penulisan. Baik Anda seorang penerbit, sesama penulis, atau penggemar literasi, saya senang untuk terhubung.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-2xl mx-auto">
            <a
              href="https://wa.me/6285704530262?text=Halo%20Abdullah%2C%20saya%20baru%20saja%20mengunjungi%20website%20penulis%20Anda..."
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center space-x-3 px-6 py-4 bg-sage hover:bg-sage-dark text-white rounded-xl font-medium transition-colors shadow-sm"
            >
              <MessageCircle size={20} />
              <div className="text-left">
                <div className="text-sm opacity-90">WhatsApp</div>
                <div className="font-semibold">085704530262</div>
              </div>
            </a>

            <a
              href="https://instagram.com/abdullah_elardasy"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center space-x-3 px-6 py-4 bg-ivory hover:bg-mist text-charcoal rounded-xl font-medium transition-colors border-2 border-mist"
            >
              <Instagram size={20} />
              <div className="text-left">
                <div className="text-sm text-slate">Instagram</div>
                <div className="font-semibold">@abdullah_elardasy</div>
              </div>
            </a>
          </div>

          <div className="mt-8 text-center">
            <p className="text-sm text-slate">
              Tersedia untuk: Pemesanan buku • Undangan berbicara • Komisi penulisan • 
              Konsultasi naskah • Kolaborasi literasi
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
