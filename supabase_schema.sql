-- =============================================================================
-- SUPABASE DATABASE SCHEMA FOR ABDULLAH ELARDASY AUTHOR PORTFOLIO
-- =============================================================================

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- =============================================================================
-- TABLE: posts (Writings / Blog)
-- =============================================================================

CREATE TABLE posts (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title TEXT NOT NULL,
    slug TEXT UNIQUE NOT NULL,
    category TEXT NOT NULL CHECK (category IN ('Cerpen', 'Esai', 'Puisi', 'Catatan', 'Ulasan Buku')),
    excerpt TEXT,
    content TEXT NOT NULL,
    cover_url TEXT,
    reading_time INT4 DEFAULT 1,
    status TEXT DEFAULT 'published' CHECK (status IN ('published', 'draft')),
    written_date DATE,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Index for faster queries
CREATE INDEX idx_posts_status ON posts(status);
CREATE INDEX idx_posts_slug ON posts(slug);
CREATE INDEX idx_posts_created_at ON posts(created_at DESC);

-- =============================================================================
-- TABLE: works (Books / Anthologies / Literary Projects)
-- =============================================================================

CREATE TABLE works (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title TEXT NOT NULL,
    type TEXT NOT NULL,
    year TEXT,
    synopsis TEXT NOT NULL,
    sample_chapter TEXT,
    cover_url TEXT,
    external_link TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Index for faster queries
CREATE INDEX idx_works_created_at ON works(created_at DESC);

-- =============================================================================
-- TABLE: comments (Reader Comments)
-- =============================================================================

CREATE TABLE comments (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    post_id UUID NOT NULL REFERENCES posts(id) ON DELETE CASCADE,
    reader_name TEXT NOT NULL,
    content TEXT NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Index for faster queries
CREATE INDEX idx_comments_post_id ON comments(post_id);
CREATE INDEX idx_comments_created_at ON comments(created_at DESC);

-- =============================================================================
-- ROW LEVEL SECURITY (RLS) POLICIES
-- =============================================================================

-- Enable RLS on all tables
ALTER TABLE posts ENABLE ROW LEVEL SECURITY;
ALTER TABLE works ENABLE ROW LEVEL SECURITY;
ALTER TABLE comments ENABLE ROW LEVEL SECURITY;

-- Posts Policies
-- Public users can SELECT published posts
CREATE POLICY "Public can view published posts"
    ON posts FOR SELECT
    USING (status = 'published');

-- Authenticated users can do everything
CREATE POLICY "Authenticated users can manage posts"
    ON posts FOR ALL
    USING (auth.role() = 'authenticated');

-- Works Policies
-- Public users can SELECT all works
CREATE POLICY "Public can view all works"
    ON works FOR SELECT
    USING (true);

-- Authenticated users can do everything
CREATE POLICY "Authenticated users can manage works"
    ON works FOR ALL
    USING (auth.role() = 'authenticated');

-- Comments Policies
-- Public users can SELECT all comments
CREATE POLICY "Public can view all comments"
    ON comments FOR SELECT
    USING (true);

-- Public users can INSERT comments
CREATE POLICY "Public can create comments"
    ON comments FOR INSERT
    WITH CHECK (true);

-- Authenticated users can DELETE comments (moderation)
CREATE POLICY "Authenticated users can delete comments"
    ON comments FOR DELETE
    USING (auth.role() = 'authenticated');

-- =============================================================================
-- STORAGE BUCKET: author-assets
-- =============================================================================

-- Create storage bucket for images
INSERT INTO storage.buckets (id, name, public)
VALUES ('author-assets', 'author-assets', true)
ON CONFLICT (id) DO NOTHING;

-- Storage Policies
-- Public can view files
CREATE POLICY "Public can view author assets"
    ON storage.objects FOR SELECT
    USING (bucket_id = 'author-assets');

-- Authenticated users can upload files
CREATE POLICY "Authenticated users can upload author assets"
    ON storage.objects FOR INSERT
    WITH CHECK (bucket_id = 'author-assets' AND auth.role() = 'authenticated');

-- Authenticated users can update files
CREATE POLICY "Authenticated users can update author assets"
    ON storage.objects FOR UPDATE
    USING (bucket_id = 'author-assets' AND auth.role() = 'authenticated');

-- Authenticated users can delete files
CREATE POLICY "Authenticated users can delete author assets"
    ON storage.objects FOR DELETE
    USING (bucket_id = 'author-assets' AND auth.role() = 'authenticated');

-- =============================================================================
-- SEED DATA (Indonesian Content)
-- =============================================================================

-- Seed Post 1: Literary Essay
INSERT INTO posts (title, slug, category, excerpt, content, reading_time, status)
VALUES (
    'Bobot Kata: Tentang Menulis dan Menjadi',
    'bobot-kata-tentang-menulis-dan-menjadi',
    'Esai',
    'Eksplorasi mengapa kita menulis, apa yang kita cari dalam cerita, dan bagaimana bahasa membentuk lanskap kehidupan batin kita.',
    $$<h2>Bobot Kata: Tentang Menulis dan Menjadi</h2>

<p>Ada jenis keheningan tertentu yang mengikuti selesainya sebuah cerita—bukan keheningan kekosongan, melainkan keheningan kepenuhan. Ini adalah momen ketika kalimat terakhir menetap di halaman, ketika karakter yang telah Anda jalani selama berminggu-minggu atau berbulan-bulan akhirnya beristirahat, dan Anda ditinggal sendirian dengan gema dari apa yang telah diciptakan.</p>

<p>Saya menulis karena saya terdorong untuk memberi bentuk pada yang tak berbentuk. Kekacauan emosi, kompleksitas ikatan manusia, keindahan sunyi dari momen yang diamati—hal-hal ini menuntut ekspresi. Menulis bukan hanya sekadar kerajinan atau profesi; ini adalah tindakan menyaksikan. Ini adalah pengakuan bahwa kehidupan batin kita penting, bahwa pikiran yang kita bawa dalam kesendirian layak untuk dibagikan.</p>

<p>Cerita adalah jembatan. Mereka menghubungkan diri yang terisolasi dengan pengalaman manusia bersama. Ketika saya menulis tentang kesepian, saya tidak hanya mendokumentasikan milik saya sendiri; saya menjangkau ke sebrang kekosongan untuk menyentuh kesepian dalam diri Anda. Ketika saya menggambarkan tekstur kesedihan, cara ia melunak dengan waktu namun tak pernah sepenuhnya hilang, saya berbicara kebenaran yang dimiliki oleh kita semua.</p>

<p>Tugas penulis adalah mengubah yang partikular menjadi yang universal. Mengambil satu kehidupan, satu momen, satu perasaan, dan menghadirkannya dengan presisi dan kejujuran sedemikian rupa sehingga menjadi milik semua orang. Ini adalah alkimia literasi—transmutasi yang singular menjadi yang bersama.</p>

<p>Namun menulis juga adalah tindakan keberanian. Meletakkan kata-kata di halaman adalah membuat diri rentan. Ini adalah mengatakan, "Ini yang saya lihat. Ini yang saya rasakan. Beginilah saya memahami dunia." Dan dalam melakukannya, kita mengambil risiko kesalahpahaman, penolakan, ketidakpedulian. Namun kita tetap menulis, karena alternatifnya—keheningan—adalah sejenis kematian.</p>

<p>Saya menganggap menulis sebagai percakapan dengan masa depan. Pembaca yang saya bayangkan mungkin belum ada. Mereka mungkin datang ke kata-kata ini bertahun-tahun dari sekarang, di dunia yang tak bisa saya bayangkan, membawa kesedihan dan kegembiraan yang tak bisa saya prediksi. Namun saya menulis untuk mereka, dengan keyakinan bahwa bahasa melampaui waktu, bahwa kata yang dipilih dengan baik dapat menjangkau melintasi dekade dan menyentuh hati yang belum lahir.</p>

<p>Pada akhirnya, kita menulis karena kita harus. Karena cerita di dalam diri kita menuntut untuk diceritakan. Karena keheningan, betapapun nyamannya, adalah pengkhianatan terhadap kebenaran yang kita bawa. Dan karena di suatu tempat, di dunia yang luas dan beragam, ada pembaca yang menunggu—jiwa yang serupa yang akan mengenali diri mereka dalam kata-kata kita dan merasa, untuk sesaat, tidak sendirian.</p>

<p>Ini adalah bobot kata. Ini adalah hadiah dan beban menjadi penulis.</p>$$,
    6,
    'published'
);

-- Seed Post 2: Short Story opening
INSERT INTO posts (title, slug, category, excerpt, content, reading_time, status)
VALUES (
    'Kafe di Ujung Gang Kenangan',
    'kafe-di-ujung-gang-kenangan',
    'Cerpen',
    'Seorang asing masuk ke kafe yang familiar, dan masa lalu mulai terurai dengan cara yang tak terduga.',
    $$<h2>Kafe di Ujung Gang Kenangan</h2>

<p>Hujan telah turun selama tiga hari berturut-turut ketika Maya akhirnya memutuskan untuk kembali ke kafe itu. Ini bukan jenis hujan yang mengumumkan dirinya dengan guntur dan drama, melainkan jenis yang sunyi dan gigih yang menetap di tulang dan membuat Anda mengingat hal-hal yang Anda pikir telah terlupakan.</p>

<p>Kafe itu terlihat persis seperti yang ia ingat—kecil, terjepit di antara toko buku dan penjahit, dengan jendela yang berkabut di musim dingin dan papan nama yang berayun lembut tertiup angin. Lonceng di atas pintu berdenting saat ia masuk, melodi dua nada yang sama yang telah ia dengar seribu kali sebelumnya.</p>

<p>Di dalam, udara berbau kopi dan kayu manis, kayu tua dan kesabaran. Meja-meja yang sama berjajar di dinding, permukaannya ditandai oleh tahun-tahun cangkir kopi dan percakapan. Jazz lembut yang sama dimainkan dari pengeras suara yang tak pernah bisa ia temukan. Dan di balik meja, mustahil, berdiri barista yang sama yang telah melayaninya sepuluh tahun lalu.</p>

<p>Ia mendongak saat Maya mendekat, matanya berkerut dengan pengenalan, meski wajahnya tidak menunjukkan kejutan.</p>

<p>"Yang biasa?" tanyanya, seolah tak ada waktu yang telah berlalu sama sekali.</p>

<p>Maya ragu. Apakah ia bahkan masih ingat yang biasanya? Orang yang dulu memesan minuman itu adalah seseorang yang telah ia habiskan satu dekade mencoba melupakan—atau mungkin mencoba menjadi lagi. Ia tidak yakin yang mana.</p>

<p>"Ya," katanya akhirnya. "Yang biasa."</p>

<p>Ia mengangguk dan berbalik ke mesin espresso, gerakannya terlatih dan tanpa tergesa. Maya mengambil tempat duduk lamanya di dekat jendela, yang menghadap ke persimpangan di mana Gang Kenangan bertemu dengan Jalan Masa Kini. Ia dulu duduk di sini berjam-jam, menulis di buku catatan yang telah lama hilang, mengamati orang-orang berlalu dan membayangkan cerita mereka.</p>

<p>Kopi tiba dalam cangkir biru retak yang sama yang ia ingat. Ia membungkus tangannya di sekelilingnya, merasakan kehangatannya meresap ke telapak tangannya, dan mengizinkan dirinya, untuk pertama kalinya dalam bertahun-tahun, untuk mengingat.</p>

<p>Ia mengingat mimpi yang ia bawa ke kafe ini setiap hari—novel yang akan ia tulis, kehidupan yang akan ia bangun, orang yang akan ia jadi. Ia mengingat harapan yang terasa nyata seperti meja di bawah tangannya. Dan ia mengingat hari ketika ia berjalan keluar, menutup pintu pada semua itu, memilih kepraktisan di atas gairah, keamanan di atas cerita.</p>

<p>Namun ia di sini lagi, sepuluh tahun kemudian, dengan hujan yang sama turun di luar dan pertanyaan yang sama bergema di benaknya: Bagaimana jika?</p>

<p>Barista itu muncul di samping mejanya, menyeka tangannya di apronnya.</p>

<p>"Tahukah Anda," katanya pelan, "beberapa orang berpikir kafe ini hanya muncul ketika Anda membutuhkannya. Bahwa ia ada di persimpangan masa lalu dan masa kini, kenangan dan kemungkinan."</p>

<p>Maya menatapnya, benar-benar menatapnya untuk pertama kalinya. Wajahnya muda sekaligus purba, familiar sekaligus asing.</p>

<p>"Dan apa yang Anda pikir?" tanyanya.</p>

<p>Ia tersenyum. "Saya pikir setiap kafe berada di persimpangan itu. Setiap momen adalah. Pertanyaannya adalah apakah Anda bersedia melangkah melewati pintu."</p>

<p>Di luar, hujan terus turun. Di dalam, Maya membuka tasnya dan mengeluarkan buku catatan baru. Ia membuka tutup penanya, menyesap kopinya, dan mulai menulis.</p>

<p><em>Hujan telah turun selama tiga hari berturut-turut...</em></p>$$,
    7,
    'published'
);

-- Seed Work: Featured Book
INSERT INTO works (title, type, year, synopsis, sample_chapter, external_link)
VALUES (
    'Gema Keheningan',
    'Buku Solo',
    '2024',
    'Kumpulan cerpen yang saling terhubung mengeksplorasi tema kehilangan, kenangan, dan momen sunyi yang mendefinisikan kita. Melalui kehidupan orang-orang yang tampak biasa—seorang pustakawan yang berbicara dengan buku, penjaga mercusuar yang telah melupakan laut, musisi yang bermain hanya untuk yang telah pergi—Gema Keheningan mengungkap yang luar biasa dalam keseharian. Setiap cerita adalah meditasi tentang apa yang kita bawa, apa yang kita tinggalkan, dan gema yang tetap ada.',
    $$PROLOG: SUARA MELUPAKAN

Ada momen, tepat sebelum Anda tertidur, ketika batas antara kenangan dan mimpi larut. Suara-suara hari memudar menjadi bisikan. Wajah-wajah yang Anda kenal menjadi bayangan. Dan dalam ruang liminal itu, Anda mengingat hal-hal yang tak pernah terjadi dan melupakan hal-hal yang terjadi.

Inilah momen yang Sarah Chen jalani.

Ia pernah menjadi pemain biola paling terkenal di kota, bermain di aula-aula yang menampung seribu orang dan seribu kenangan lagi. Namun itu sebelum keheningan datang—bukan ketiadaan suara, melainkan kebalikannya: kepenuhan yang begitu lengkap sehingga menenggelamkan segalanya.

Dokter menyebutnya tinnitus. Sarah menyebutnya gema.

Ini dimulai pada malam penampilan terakhirnya, di momen antara nada terakhir dan tepuk tangan pertama. Dalam pecahan keheningan itu, ia mendengarnya: suara seperti lautan mengingat apa ia sebelum menjadi air, seperti bintang-bintang bernyanyi dalam frekuensi yang terlalu tua untuk telinga manusia.

Tepuk tangan datang, namun Sarah tidak mendengarnya. Ia hanya mendengar gema.

Ia mencoba melanjutkan, tentu saja. Musisi tidak begitu saja berhenti. Namun setiap kali ia mengangkat busurnya, gema tumbuh lebih keras, hingga biolanya menjadi sekadar instrumen lain yang mencoba bersaing dengan simfoni di kepalanya.

Maka ia meletakkan busurnya.

Itu tiga tahun lalu.

Kini ia tinggal di apartemen kecil di atas toko buku di lingkungan tempat tak seorang pun tahu namanya atau sejarahnya. Ia menghabiskan hari-harinya mendengarkan suara kota—penggiling kopi di kafe, tawa anak-anak di taman, desahan rem bis, irama hujan di kaca.

Ia belajar, katanya pada diri sendiri, mendengar secara berbeda. Menemukan musik bukan dalam pertunjukan melainkan dalam kehadiran. Memahami bahwa keheningan bukanlah ketiadaan suara melainkan ruang di mana semua suara hidup sebelum mereka lahir.

Pada Selasa pagi, ia sukarela di perpustakaan, menata ulang buku di bagian sunyi. Kepala pustakawan, seorang pria lanjut usia bernama Pak Okafor, tak pernah bertanya tentang masa lalunya. Ia hanya menugaskannya di bagian puisi dan membiarkannya sendirian dengan kata-kata yang telah mati.

Di sinilah, di antara bait-bait yang dilunakkan oleh seribu pembacaan, Sarah mulai memahami apa yang gema coba katakan padanya.

Kenangan adalah sejenis musik. Kehilangan adalah sejenis lagu. Dan keheningan—keheningan sejati—hanyalah ruang yang kita ciptakan untuk suara-suara baru dilahirkan.

Ini adalah kisah tentang ruang itu. Dan orang-orang yang hidup di sana.

---

BAB SATU: PUSTAKAWAN YANG BERBICARA DENGAN BUKU

[Cerita berlanjut dengan pengenalan Pak Okafor, kepala pustakawan, dan praktik rahasianya membaca dengan suara keras untuk buku-buku yang belum dipinjam selama bertahun-tahun, percaya bahwa mereka kesepian di rak...]$$,
    NULL
);

-- Success message
SELECT 'Database schema created successfully!' AS message;
SELECT 'Total posts inserted: ' || COUNT(*) AS posts FROM posts;
SELECT 'Total works inserted: ' || COUNT(*) AS works FROM works;
SELECT 'Next steps: Create an admin user in Supabase Authentication panel' AS next_step;
