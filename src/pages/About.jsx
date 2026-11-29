import { Instagram, MessageCircle, Mail, BookOpen, Feather, Heart, PenTool } from 'lucide-react'
import AuthorSlider from '../components/AuthorSlider'
import BotanicalLineart from '../components/BotanicalLineart'

export default function About() {
  return (
    <div className="min-h-screen bg-cream py-16 relative overflow-hidden">
      <BotanicalLineart variant="corner" position="top-right" background="cream" className="w-28 h-28 sm:w-36 sm:h-36" />
      <BotanicalLineart variant="branch" position="bottom-left" background="cream" className="w-24 h-24 sm:w-32 sm:h-32" />
      <div className="max-w-4xl mx-auto px-5 relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-block mb-4">
            <span className="text-xs font-medium tracking-[0.2em] uppercase text-olive">
              PROFIL PENULIS
            </span>
          </div>
          <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-espresso mb-4">
            Tentang Penulis
          </h1>
          <BotanicalLineart variant="divider" position="top-center" background="cream" className="w-full max-w-xs h-4 mx-auto my-4" />
          <p className="text-lg text-espresso/70">
            Penulis, pencerita, dan penjelajah kondisi kemanusiaan
          </p>
        </div>

        {/* Author Portrait */}
        <div className="flex justify-center mb-16">
          <div className="relative">
            <div className="rounded-[28px] overflow-hidden shadow-lg">
              <div className="w-64 h-64 sm:w-72 sm:h-72">
                <AuthorSlider />
              </div>
            </div>
          </div>
        </div>

        {/* Biography Section */}
        <div className="bg-sand border border-border rounded-3xl p-8 sm:p-12 mb-12">
          <div className="space-y-6">
            <h2 className="font-serif text-3xl font-semibold text-espresso mb-6">
              Abdullah Elardasy
            </h2>
            
            <p className="text-espresso/80 leading-relaxed">
              Abdullah Elardasy adalah suara literasi kontemporer yang mendedikasikan diri untuk mengeksplorasi kedalaman emosi manusia melalui narasi yang dirangkai dengan cermat. Tulisannya menangkap keindahan halus yang ditemukan dalam momen sehari-hari, mengubah pengalaman biasa menjadi refleksi mendalam tentang kehidupan, cinta, dan ruang-ruang di antaranya.
            </p>

            <p className="text-espresso/80 leading-relaxed">
              Dengan latar belakang yang mencakup penulisan kreatif dan studi budaya, Abdullah membawa perspektif unik ke dalam karya literasinya. Cerita-ceritanya sering kali menenun tema-tema identitas, rasa memiliki, dan ketahanan sunyi dari jiwa manusia. Setiap karya dikonstruksi dengan hati-hati dengan perhatian pada bahasa, ritme, dan keaslian emosional.
            </p>

            <p className="text-espresso/80 leading-relaxed">
              Perjalanan literasi Abdullah dimulai dengan kecintaan mendalam pada membaca yang berkembang menjadi gairah untuk menciptakan dunia melalui kata-kata. Mengambil inspirasi dari literatur klasik dan kontemporer, ia merangkai narasi yang menghormati tradisi literasi sembari berbicara pada sensibilitas modern.
            </p>

            <div className="bg-olive/10 border border-olive/20 rounded-2xl p-6 my-8">
              <h3 className="font-serif text-2xl font-semibold text-espresso mb-4">
                Filosofi Menulis
              </h3>
              <blockquote className="text-espresso/80 italic leading-relaxed border-l-4 border-olive pl-4">
                "Menulis, bagi saya, adalah tindakan menghubungkan—jembatan antara momen kesendirian dan pengalaman bersama. Saya percaya pada kekuatan cerita untuk menerangi yang terabaikan, memberi suara pada yang tak terucapkan, dan mengingatkan kita akan kemanusiaan bersama kita."
              </blockquote>
            </div>
          </div>
        </div>

        {/* Themes & Genres Section */}
        <div className="bg-sand border border-border rounded-3xl p-8 sm:p-12 mb-12">
          <h3 className="font-serif text-2xl font-semibold text-espresso mb-8">
            Tema & Genre
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="flex items-start space-x-4">
              <div className="w-12 h-12 rounded-full bg-olive/10 flex items-center justify-center flex-shrink-0">
                <Feather className="text-olive" size={20} />
              </div>
              <div>
                <h4 className="font-semibold text-espresso mb-2">Fiksi Literasi</h4>
                <p className="text-espresso/70 text-sm leading-relaxed">
                  Cerpen dan narasi panjang yang mengeksplorasi kompleksitas kehidupan manusia
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <div className="w-12 h-12 rounded-full bg-olive/10 flex items-center justify-center flex-shrink-0">
                <PenTool className="text-olive" size={20} />
              </div>
              <div>
                <h4 className="font-semibold text-espresso mb-2">Esai Reflektif</h4>
                <p className="text-espresso/70 text-sm leading-relaxed">
                  Pemikiran mendalam tentang spiritualitas, tasawwuf, dan filosofi kehidupan
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <div className="w-12 h-12 rounded-full bg-olive/10 flex items-center justify-center flex-shrink-0">
                <Heart className="text-olive" size={20} />
              </div>
              <div>
                <h4 className="font-semibold text-espresso mb-2">Puisi & Lirik</h4>
                <p className="text-espresso/70 text-sm leading-relaxed">
                  Ekspresi puitis yang menangkap emosi dan momen kehidupan yang bermakna
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <div className="w-12 h-12 rounded-full bg-olive/10 flex items-center justify-center flex-shrink-0">
                <BookOpen className="text-olive" size={20} />
              </div>
              <div>
                <h4 className="font-semibold text-espresso mb-2">Fiksi Sejarah</h4>
                <p className="text-espresso/70 text-sm leading-relaxed">
                  Narasi yang menenun masa lalu dengan sensibilitas modern dan riset mendalam
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Achievements & Milestones */}
        <div className="bg-sand border border-border rounded-3xl p-8 sm:p-12 mb-12">
          <h3 className="font-serif text-2xl font-semibold text-espresso mb-8">
            Pencapaian & Perjalanan
          </h3>

          <div className="space-y-6">
            <div className="flex items-start space-x-4 pb-6 border-b border-border">
              <div className="w-2 h-2 rounded-full bg-olive mt-2 flex-shrink-0"></div>
              <div>
                <div className="font-semibold text-espresso">2017</div>
                <p className="text-espresso/70 text-sm">Memulai perjalanan menulis dengan fokus pada cerpen dan esai reflektif</p>
              </div>
            </div>

            <div className="flex items-start space-x-4 pb-6 border-b border-border">
              <div className="w-2 h-2 rounded-full bg-olive mt-2 flex-shrink-0"></div>
              <div>
                <div className="font-semibold text-espresso">2019 - 2021</div>
                <p className="text-espresso/70 text-sm">Mengembangkan voice literasi unik melalui berbagai publikasi dan karya kolaboratif</p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <div className="w-2 h-2 rounded-full bg-olive mt-2 flex-shrink-0"></div>
              <div>
                <div className="font-semibold text-espresso">2022 - Sekarang</div>
                <p className="text-espresso/70 text-sm">Fokus pada naskah panjang, manuskrip, dan proyek literasi yang lebih mendalam</p>
              </div>
            </div>
          </div>
        </div>

        {/* Connect CTA */}
        <div className="bg-olive text-cream rounded-3xl p-8 sm:p-12 text-center">
          <h3 className="font-serif text-2xl sm:text-3xl font-semibold mb-4">
            Mari Terhubung
          </h3>
          <p className="text-cream/90 mb-8 max-w-2xl mx-auto leading-relaxed">
            Bagikan kesan Anda, diskusikan karya, atau ajukan kolaborasi literasi. Saya senang mendengar dari Anda.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a
              href="https://instagram.com/abdullah_elardasy"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-2 bg-cream text-olive rounded-full px-6 py-3 font-medium hover:bg-cream/90 transition-all"
            >
              <Instagram size={20} />
              <span>@abdullah_elardasy</span>
            </a>
            <a
              href="https://wa.me/6285704530262?text=Halo,%20saya%20ingin%20terhubung..."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-2 border-2 border-cream text-cream rounded-full px-6 py-3 font-medium hover:bg-cream/10 transition-all"
            >
              <MessageCircle size={20} />
              <span>Kirim Pesan</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}
