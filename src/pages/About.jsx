import { Instagram, MessageCircle, Palette, Camera, Code, BookOpen, Feather, Heart, PenTool, Sparkles, Calendar } from 'lucide-react'
import AuthorSlider from '../components/AuthorSlider'
import BotanicalLineart from '../components/BotanicalLineart'

export default function About() {
  return (
    <div className="min-h-screen bg-cream py-16 relative overflow-hidden">
      <BotanicalLineart variant={7} tone="cream" position="top-right" className="w-24 sm:w-32" />
      <div className="max-w-4xl mx-auto px-5 relative z-10">
        {/* Hero/Intro Singkat */}
        <div className="text-center mb-16">
          <div className="inline-block mb-4">
            <span className="text-xs font-medium tracking-[0.2em] uppercase text-olive">
              PROFIL PENULIS
            </span>
          </div>
          <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-espresso mb-6">
            Abdullah Elardasy
          </h1>
          <p className="text-lg sm:text-xl text-espresso/70 max-w-2xl mx-auto leading-relaxed">
            Penulis cerpen dan esai yang menenun realisme pesantren, folklor Nusantara, dan filsafat tasawuf dengan imajinasi spekulatif—menciptakan narasi berlapis yang puitis, satir, dan sinematik.
          </p>
        </div>

        {/* Author Portrait */}
        <div className="flex justify-center mb-16">
          <div className="relative">
            <div className="rounded-[28px] overflow-hidden shadow-lg border-2 border-olive/10">
              <div className="w-64 h-64 sm:w-80 sm:h-80">
                <AuthorSlider />
              </div>
            </div>
          </div>
        </div>

        {/* Identitas Dasar */}
        <div className="bg-sand border border-border rounded-3xl p-8 sm:p-12 mb-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
            <div>
              <div className="text-sm text-espresso/60 mb-1">Nama Pena</div>
              <div className="font-semibold text-espresso text-lg">Abdullah Elardasy</div>
            </div>
            <div>
              <div className="text-sm text-espresso/60 mb-1">Nama Asli</div>
              <div className="font-semibold text-espresso text-lg">Abdullah Haidir</div>
            </div>
            <div>
              <div className="text-sm text-espresso/60 mb-1">Kelahiran</div>
              <div className="font-semibold text-espresso text-lg">Lamongan, 18 Maret 2003</div>
            </div>
            <div>
              <div className="text-sm text-espresso/60 mb-1">Pendidikan Saat Ini</div>
              <div className="font-semibold text-espresso text-lg">S1 Informatika, UNISLA</div>
            </div>
          </div>
        </div>

        {/* Biografi & Perjalanan Literasi */}
        <div className="bg-sand border border-border rounded-3xl p-8 sm:p-12 mb-12">
          <h2 className="font-serif text-3xl font-semibold text-espresso mb-8">
            Biografi & Perjalanan Literasi
          </h2>
          
          <div className="space-y-6 text-espresso/80 leading-relaxed">
            <p>
              Perjalanan literasi Abdullah Elardasy dimulai pada <strong>akhir 2016</strong>, saat ia masih santri di Pondok Pesantren Langitan, Lamongan. Terinspirasi dari pengalaman nyata kehidupan pesantren, ia mulai menulis cerpen pertamanya di buku binder—sebuah langkah awal yang kelak membentuk DNA sastranya yang khas.
            </p>

            <p>
              Tahun <strong>2017</strong> menjadi titik balik ketika ia bergabung sebagai kru perpustakaan pesantren, yang secara otomatis menjadikannya bagian dari kepengurusan <strong>Forum Kajian Jurnalistik dan Sastra (FKJS)</strong>. Akses ke beragam koleksi buku—dari sastra klasik hingga kontemporer, dari filsafat hingga fiksi spekulatif—menjadi jembatan menuju kepenulisan tingkat lanjut. Di sini, ia tak hanya membaca, tetapi mulai menemukan suaranya sendiri.
            </p>

            <p>
              Sepanjang <strong>2018–2023</strong>, Abdullah aktif sebagai penulis, desainer tata letak, dan editor di <em>Majalah Harakah</em>, serta kontributor di <em>Majalah Langitan</em>. Kemampuannya meramu kata dengan kepekaan visual membuatnya menjadi aset berharga dalam tim redaksi. Pada periode yang sama, ia juga meraih <strong>Juara 1 lomba menulis Class Meeting</strong> sebanyak <strong>empat kali</strong> (2018, 2019, 2020, 2022)—prestasi yang mencerminkan konsistensi dan kematangan teknis dalam bercerita.
            </p>

            <p>
              Tahun <strong>2021</strong> menandai fase baru: Abdullah dipercaya menjadi <strong>mentor kelas menulis FKJS</strong>, membimbing generasi penulis muda pesantren. Di tahun yang sama, ia mulai ber-<em>khidmah</em> sebagai admin akun Instagram <em>Menara Langitan</em> (Media Dakwah Langitan) sejak <strong>akhir 2021 hingga 2024</strong>, memadukan narasi dakwah dengan estetika konten yang menarik.
            </p>

            <p>
              Setelah lulus dari jenjang pendidikan formal (Aliyah) di Pondok Pesantren Langitan pada <strong>2023</strong>, Abdullah melanjutkan jenjang <strong>Musyawirin</strong> selama setahun (<strong>2023–2024</strong>)—tingkatan pasca-Aliyah di Langitan yang berfokus khusus pada pendalaman <em>ngaji</em> tanpa sekolah formal—sekaligus melengkapi syarat kepengurusan dalam menuntaskan masa <em>khidmah</em> sebagai admin Instagram <em>Menara Langitan</em> yang telah diemban sejak akhir 2021. Pada <strong>awal 2024</strong>, ia tampil sebagai narasumber pembicara dalam Festival Literasi yang diselenggarakan oleh FKJS—berbagi pengalaman dan filosofi kepenulisannya kepada komunitas literasi pesantren.
            </p>

            <p>
              Kini, pada <strong>akhir 2024–sekarang</strong>, Abdullah melanjutkan studi S1 pada <strong>Program Studi Informatika, Fakultas Sains dan Teknologi, Universitas Islam Lamongan (UNISLA)</strong>. Perpaduan antara sastra dan teknologi ini membuka dimensi baru dalam praktik kreatifnya—dari storytelling digital hingga eksplorasi web sebagai medium ekspresi literasi.
            </p>
          </div>
        </div>

        {/* Gaya Sastra (Literary DNA) */}
        <div className="bg-olive/5 border border-olive/20 rounded-3xl p-8 sm:p-12 mb-12">
          <h2 className="font-serif text-3xl font-semibold text-espresso mb-8">
            DNA Sastra & Gaya Kepenulisan
          </h2>

          <div className="space-y-8">
            {/* Persimpangan Genre */}
            <div>
              <h3 className="font-serif text-xl font-semibold text-espresso mb-4 flex items-center space-x-2">
                <Sparkles className="text-olive" size={20} />
                <span>Persimpangan Genre</span>
              </h3>
              <p className="text-espresso/80 leading-relaxed">
                Karya Abdullah menggabungkan <strong>realisme pesantren</strong>, <strong>folklor Jawa-Nusantara</strong>, dan <strong>filsafat tasawuf</strong> dengan imajinasi spekulatif—mulai dari fantasi, horor-sejarah, misteri psikologis, hingga fiksi ilmiah. Ia tidak terkungkung dalam satu genre, melainkan bebas melintasi batas-batas naratif untuk menemukan bentuk terbaik bagi setiap cerita.
              </p>
            </div>

            {/* Dualisme Ekspresi */}
            <div>
              <h3 className="font-serif text-xl font-semibold text-espresso mb-4 flex items-center space-x-2">
                <Heart className="text-olive" size={20} />
                <span>Dualisme Ekspresi: Melankolis-Puitis vs. Satiris-Jenaka</span>
              </h3>
              <p className="text-espresso/80 leading-relaxed">
                Abdullah mampu menulis kisah puitis yang lirih dan santun dengan metafora alam—<em>hujan</em>, <em>kabut</em>, <em>senja</em>, <em>cahaya bintang</em>—sekaligus meracik humor satir pesantren yang tajam dan menghibur. Dualisme ini menciptakan tekstur emosional yang kaya: pembaca bisa tertawa di satu halaman, lalu merenungi kedalaman filosofis di halaman berikutnya.
              </p>
            </div>

            {/* Arsitektur Cerita Berlapis */}
            <div>
              <h3 className="font-serif text-xl font-semibold text-espresso mb-4 flex items-center space-x-2">
                <BookOpen className="text-olive" size={20} />
                <span>Arsitektur Cerita Berlapis</span>
              </h3>
              <p className="text-espresso/80 leading-relaxed">
                Gemar membangun ketegangan perlahan lewat <strong>catatan harian</strong>, <strong>rahasia masa lalu</strong>, dan <strong>akhir cerita ber-plot twist yang emosional</strong>. Setiap lapisannya dirancang dengan teliti, mengundang pembaca untuk membongkar misteri dan menemukan makna tersembunyi di balik permukaan narasi.
              </p>
            </div>

            {/* Sensibilitas Sinematik */}
            <div>
              <h3 className="font-serif text-xl font-semibold text-espresso mb-4 flex items-center space-x-2">
                <Camera className="text-olive" size={20} />
                <span>Sensibilitas Sinematik</span>
              </h3>
              <p className="text-espresso/80 leading-relaxed">
                Deskripsi adegan dibangun dengan <strong>presisi visual layaknya bidikan kamera</strong>. Pembaca tidak hanya membaca, tetapi <em>melihat</em> dan <em>merasakan</em> atmosfer—dari kabut pagi yang menyelimuti halaman pesantren hingga detak jantung karakter dalam momen kritis. Setiap detail dipilih untuk memperkuat <em>mood</em> dan <em>tone</em> cerita.
              </p>
            </div>

            {/* Quote Filosofi */}
            <div className="bg-cream border border-olive/20 rounded-2xl p-6 mt-8">
              <blockquote className="text-espresso/80 italic leading-relaxed border-l-4 border-olive pl-4">
                "Menulis adalah upaya menemukan cahaya dalam kegelapan, memberi bentuk pada yang tak berbentuk, dan menjembatani sunyi antara satu jiwa dengan jiwa lainnya. Setiap cerita adalah doa—untuk dipahami, untuk diingat, untuk tetap hidup."
              </blockquote>
              <div className="text-right mt-4 text-sm text-espresso/60">— Abdullah Elardasy</div>
            </div>
          </div>
        </div>

        {/* Timeline Perjalanan (2015–Sekarang) */}
        <div className="bg-sand border border-border rounded-3xl p-8 sm:p-12 mb-12">
          <h2 className="font-serif text-3xl font-semibold text-espresso mb-8 flex items-center space-x-3">
            <Calendar className="text-olive" size={28} />
            <span>Lini Masa Perjalanan</span>
          </h2>

          <div className="space-y-6">
            <div className="flex items-start space-x-4 pb-6 border-b border-border last:border-0 last:pb-0">
              <div className="w-24 flex-shrink-0">
                <div className="font-serif font-semibold text-olive text-lg">2015</div>
              </div>
              <div className="flex-1">
                <p className="text-espresso/80 leading-relaxed">
                  Masuk Pondok Pesantren Langitan setamat SD. Awal perjalanan spiritual dan intelektual yang membentuk fondasi karakter dan wawasan.
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-4 pb-6 border-b border-border last:border-0 last:pb-0">
              <div className="w-24 flex-shrink-0">
                <div className="font-serif font-semibold text-olive text-lg">Akhir 2016</div>
              </div>
              <div className="flex-1">
                <p className="text-espresso/80 leading-relaxed">
                  Menulis cerpen pertama di buku binder, terinspirasi dari pengalaman nyata kehidupan pondok. Langkah awal kepenulisan yang otentik dan personal.
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-4 pb-6 border-b border-border last:border-0 last:pb-0">
              <div className="w-24 flex-shrink-0">
                <div className="font-serif font-semibold text-olive text-lg">2017</div>
              </div>
              <div className="flex-1">
                <p className="text-espresso/80 leading-relaxed">
                  Bergabung sebagai kru perpustakaan pesantren dan otomatis menjadi bagian dari kepengurusan <strong>Forum Kajian Jurnalistik dan Sastra (FKJS)</strong>. Akses ke koleksi buku beragam menjadi jembatan menuju kepenulisan tingkat lanjut.
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-4 pb-6 border-b border-border last:border-0 last:pb-0">
              <div className="w-24 flex-shrink-0">
                <div className="font-serif font-semibold text-olive text-lg">2018–2023</div>
              </div>
              <div className="flex-1">
                <p className="text-espresso/80 leading-relaxed">
                  Penulis, desainer tata letak, dan editor di <em>Majalah Harakah</em>, serta kontributor di <em>Majalah Langitan</em>. Meraih <strong>Juara 1 lomba menulis Class Meeting</strong> sebanyak <strong>4 kali</strong> (2018, 2019, 2020, 2022).
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-4 pb-6 border-b border-border last:border-0 last:pb-0">
              <div className="w-24 flex-shrink-0">
                <div className="font-serif font-semibold text-olive text-lg">2019</div>
              </div>
              <div className="flex-1">
                <p className="text-espresso/80 leading-relaxed">
                  Menerbitkan <strong><em>Lelaki Pengejar Senja</em></strong>—buku antologi cerpen pertama bertema cerita pendek santri.
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-4 pb-6 border-b border-border last:border-0 last:pb-0">
              <div className="w-24 flex-shrink-0">
                <div className="font-serif font-semibold text-olive text-lg">2021</div>
              </div>
              <div className="flex-1">
                <p className="text-espresso/80 leading-relaxed">
                  Menjadi <strong>mentor kelas menulis FKJS</strong>, menerbitkan <strong><em>Jazirah Al Janain</em></strong> (pertengahan 2021)—buku antologi cerpen solo berisi kumpulan karya spekulatif, filosofis, dan reflektif pilihan—serta mulai ber-<em>khidmah</em> sebagai admin Instagram <em>Menara Langitan</em> (Media Dakwah Langitan) sejak akhir 2021 hingga 2024.
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-4 pb-6 border-b border-border last:border-0 last:pb-0">
              <div className="w-24 flex-shrink-0">
                <div className="font-serif font-semibold text-olive text-lg">2023</div>
              </div>
              <div className="flex-1">
                <p className="text-espresso/80 leading-relaxed">
                  Lulus dari jenjang pendidikan formal (Aliyah) di Pondok Pesantren Langitan dan menerbitkan <strong><em>Antologi Cerpen Angkatan Maqoshidana</em></strong> (pertengahan 2023)—buku antologi cerpen bersama angkatan (buku ketiga).
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-4 pb-6 border-b border-border last:border-0 last:pb-0">
              <div className="w-24 flex-shrink-0">
                <div className="font-serif font-semibold text-olive text-lg">2023–2024</div>
              </div>
              <div className="flex-1">
                <p className="text-espresso/80 leading-relaxed">
                  Melanjutkan jenjang <strong>Musyawirin</strong> selama setahun—tingkatan pasca-Aliyah di Langitan yang berfokus khusus pada pendalaman <em>ngaji</em> tanpa sekolah formal—sekaligus melengkapi syarat kepengurusan dalam menuntaskan masa <em>khidmah</em> sebagai admin Instagram <em>Menara Langitan</em> yang telah diemban sejak akhir 2021.
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-4 pb-6 border-b border-border last:border-0 last:pb-0">
              <div className="w-24 flex-shrink-0">
                <div className="font-serif font-semibold text-olive text-lg">Awal 2024</div>
              </div>
              <div className="flex-1">
                <p className="text-espresso/80 leading-relaxed">
                  Menjadi narasumber pembicara dalam <strong>Festival Literasi yang diselenggarakan oleh FKJS</strong>.
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-4 pb-6 border-b border-border last:border-0 last:pb-0">
              <div className="w-24 flex-shrink-0">
                <div className="font-serif font-semibold text-olive text-lg">2024</div>
              </div>
              <div className="flex-1">
                <p className="text-espresso/80 leading-relaxed">
                  Menerbitkan <strong><em>Cahaya dari Bintang yang Mati</em></strong>—karya cerpen unggulan bernuansa realisme-kontemplatif lintas latar pesantren dan pedalaman Kalimantan.
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <div className="w-24 flex-shrink-0">
                <div className="font-serif font-semibold text-olive text-lg">Akhir 2024–Sekarang</div>
              </div>
              <div className="flex-1">
                <p className="text-espresso/80 leading-relaxed">
                  Melanjutkan kuliah S1 pada Program Studi <strong>Informatika, Fakultas Sains dan Teknologi, Universitas Islam Lamongan (UNISLA)</strong>. Mengeksplorasi perpaduan antara sastra dan teknologi.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Rak Buku & Karya Unggulan */}
        <div className="bg-sand border border-border rounded-3xl p-8 sm:p-12 mb-12">
          <h2 className="font-serif text-3xl font-semibold text-espresso mb-8">
            Rak Buku & Karya Unggulan
          </h2>

          <div className="space-y-8">
            {/* Buku 1 */}
            <div className="bg-cream border border-olive/10 rounded-2xl p-6 hover:shadow-md transition-shadow">
              <div className="flex items-start justify-between mb-3">
                <h3 className="font-serif text-xl font-semibold text-espresso">
                  Lelaki Pengejar Senja
                </h3>
                <span className="text-sm font-medium text-olive bg-olive/10 px-3 py-1 rounded-full">2019</span>
              </div>
              <p className="text-espresso/70 leading-relaxed mb-3">
                Buku antologi cerpen pertama bertema cerita pendek santri. Menghadirkan potret kehidupan pesantren dengan kepekaan dan kejujuran, menangkap momen-momen kecil yang bermakna dalam keseharian santri.
              </p>
              <div className="text-xs text-espresso/50">Antologi Cerpen</div>
            </div>

            {/* Buku 2 */}
            <div className="bg-cream border border-olive/10 rounded-2xl p-6 hover:shadow-md transition-shadow">
              <div className="flex items-start justify-between mb-3">
                <h3 className="font-serif text-xl font-semibold text-espresso">
                  Jazirah Al Janain
                </h3>
                <span className="text-sm font-medium text-olive bg-olive/10 px-3 py-1 rounded-full">Pertengahan 2021</span>
              </div>
              <p className="text-espresso/70 leading-relaxed mb-3">
                Buku antologi cerpen solo berisi kumpulan karya spekulatif, filosofis, dan reflektif pilihan. Menjelajahi batas-batas realitas dan imajinasi, menggabungkan elemen fantasi, misteri, dan spiritualitas dalam satu kesatuan naratif yang kohesif.
              </p>
              <div className="text-xs text-espresso/50">Antologi Cerpen Solo</div>
            </div>

            {/* Buku 3 */}
            <div className="bg-cream border border-olive/10 rounded-2xl p-6 hover:shadow-md transition-shadow">
              <div className="flex items-start justify-between mb-3">
                <h3 className="font-serif text-xl font-semibold text-espresso">
                  Antologi Cerpen Angkatan Maqoshidana
                </h3>
                <span className="text-sm font-medium text-olive bg-olive/10 px-3 py-1 rounded-full">Pertengahan 2023</span>
              </div>
              <p className="text-espresso/70 leading-relaxed mb-3">
                Buku antologi cerpen bersama angkatan (buku ketiga). Kolaborasi dengan rekan seperjuangan di pesantren, merekam keragaman suara dan perspektif generasi muda santri dalam merespons dunia sekitar.
              </p>
              <div className="text-xs text-espresso/50">Antologi Cerpen Bersama</div>
            </div>

            {/* Buku 4 - Featured Work */}
            <div className="bg-olive/5 border-2 border-olive/30 rounded-2xl p-6 hover:shadow-md transition-shadow">
              <div className="flex items-center space-x-2 mb-4">
                <Sparkles className="text-olive" size={20} />
                <span className="text-xs font-medium tracking-wider uppercase text-olive">Karya Unggulan</span>
              </div>
              <div className="flex items-start justify-between mb-3">
                <h3 className="font-serif text-xl font-semibold text-espresso">
                  Cahaya dari Bintang yang Mati
                </h3>
                <span className="text-sm font-medium text-olive bg-olive/10 px-3 py-1 rounded-full">2024</span>
              </div>
              <p className="text-espresso/70 leading-relaxed mb-3">
                Karya cerpen unggulan bernuansa realisme-kontemplatif lintas latar pesantren dan pedalaman Kalimantan. Mengeksplorasi tema kehilangan, ingatan, dan pencarian makna melalui narasi yang kaya akan simbolisme dan kedalaman emosional.
              </p>
              <div className="text-xs text-espresso/50">Cerpen Unggulan • Realisme-Kontemplatif</div>
            </div>
          </div>
        </div>

        {/* Keahlian Lintas Disiplin & Persona */}
        <div className="bg-olive/5 border border-olive/20 rounded-3xl p-8 sm:p-12 mb-12">
          <h2 className="font-serif text-3xl font-semibold text-espresso mb-8">
            Keahlian Lintas Disiplin & Persona
          </h2>

          <div className="space-y-8">
            {/* Keahlian Kreatif & Teknis */}
            <div>
              <h3 className="font-serif text-xl font-semibold text-espresso mb-6">
                Keahlian Kreatif & Teknis
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex items-center space-x-3 bg-cream rounded-xl p-4">
                  <Feather className="text-olive flex-shrink-0" size={20} />
                  <span className="text-espresso/80">Menulis Fiksi & Esai</span>
                </div>
                <div className="flex items-center space-x-3 bg-cream rounded-xl p-4">
                  <Palette className="text-olive flex-shrink-0" size={20} />
                  <span className="text-espresso/80">Melukis Potret Realistis</span>
                </div>
                <div className="flex items-center space-x-3 bg-cream rounded-xl p-4">
                  <PenTool className="text-olive flex-shrink-0" size={20} />
                  <span className="text-espresso/80">Desain Grafis & Layout Editorial</span>
                </div>
                <div className="flex items-center space-x-3 bg-cream rounded-xl p-4">
                  <Camera className="text-olive flex-shrink-0" size={20} />
                  <span className="text-espresso/80">Fotografi</span>
                </div>
                <div className="flex items-center space-x-3 bg-cream rounded-xl p-4">
                  <BookOpen className="text-olive flex-shrink-0" size={20} />
                  <span className="text-espresso/80">Penyuntingan Majalah</span>
                </div>
                <div className="flex items-center space-x-3 bg-cream rounded-xl p-4">
                  <Code className="text-olive flex-shrink-0" size={20} />
                  <span className="text-espresso/80">Pengembangan Web & Komputasi</span>
                </div>
              </div>
            </div>

            {/* Karakter & Persona */}
            <div>
              <h3 className="font-serif text-xl font-semibold text-espresso mb-6">
                Karakter & Persona
              </h3>
              <div className="bg-cream rounded-2xl p-6 space-y-4">
                <p className="text-espresso/80 leading-relaxed">
                  <strong>Pribadi pendiam</strong> yang menyukai ketenangan dan kedalaman. Lebih senang mendengar daripada berbicara, namun ketika berdiskusi, pemikirannya tajam dan <strong>out of the box</strong>.
                </p>
                <p className="text-espresso/80 leading-relaxed">
                  <strong>Penyuka kucing</strong> dan segala hal yang lembut serta penuh misteri. Apresiasi terhadap keindahan sederhana ini tercermin dalam narasi-narasinya yang penuh perhatian pada detail kecil.
                </p>
                <p className="text-espresso/80 leading-relaxed">
                  <strong>Berwawasan luas</strong> karena gemar membaca lintas genre dan disiplin. Nyambung diajak berdiskusi tentang sastra, filsafat, teknologi, sinema, hingga isu sosial kontemporer.
                </p>
                <p className="text-espresso/80 leading-relaxed">
                  <strong>Pemikir kritis</strong> dengan gagasan inovatif. Tidak takut mempertanyakan konvensi dan mencari perspektif baru dalam memandang dunia.
                </p>
                <p className="text-espresso/80 leading-relaxed">
                  <strong>Penikmat estetika sinematik</strong>—tertarik pada bagaimana visual, suara, dan ritme menciptakan pengalaman emosional yang mendalam. Sensibilitas ini membawa dimensi sinematik ke dalam prosa-prosanya.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Connect CTA */}
        <div className="bg-olive text-cream rounded-3xl p-8 sm:p-12 text-center">
          <h3 className="font-serif text-2xl sm:text-3xl font-semibold mb-4">
            Mari Terhubung & Berbincang
          </h3>
          <p className="text-cream/90 mb-8 max-w-2xl mx-auto leading-relaxed">
            Bagikan kesan Anda, diskusikan karya, atau ajukan kolaborasi literasi dan kreatif. Saya senang mendengar dari Anda dan berbincang tentang cerita, ide, serta segala hal yang bermakna.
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
