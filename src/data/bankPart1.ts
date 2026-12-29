import { QuestionItem, StimulusGroup } from '../types/quiz';

export const GROUPS_PART_1: StimulusGroup[] = [
  {
    id: 1,
    label: 'Teks 1',
    title: 'Kelaparan Tersembunyi dan Paradoks Beban Ganda Gizi',
    domain: 'Kesehatan Masyarakat',
    sourceNote: 'Adaptasi artikel kajian gizi masyarakat dan epidemiologi klinis (2026).',
    stimulusType: 'paragraf-panjang',
    questionRange: [1, 5],
    paragraphs: [
      {
        text: 'Di balik meningkatnya konsumsi makanan cepat saji dan produk ultra-olahan di kawasan perkotaan maupun pesisir Indonesia, para pakar gizi menyoroti ancaman yang jarang kasatmata, yaitu kelaparan tersembunyi (hidden hunger). Berbeda dari kelaparan akut yang ditandai rasa lapar kronis, kondisi ini merujuk pada defisiensi mikronutrien—seperti zat besi, seng, yodium, serta vitamin A dan D—pada individu yang asupan kalorinya tampak mencukupi atau bahkan berlebih. Fenomena ini melahirkan paradoks beban ganda malnutrisi: dalam satu rumah tangga yang sama dapat ditemukan balita dengan hambatan pertumbuhan linear akibat kekurangan nutrisi esensial sekaligus orang dewasa yang mengalami obesitas sentral akibat dominasi karbohidrat sederhana dan lemak jenuh. Apabila berlangsung menahun tanpa intervensi diet seimbang, ketidakseimbangan tersebut memicu penurunan imunitas, kerentanan terhadap infeksi berulang, serta peningkatan risiko penyakit tidak menular pada usia produktif.',
      },
      {
        text: 'Spektrum gejala klinis defisiensi mikronutrien sering kali menyerupai kelelahan harian sehingga terlambat dikenali masyarakat. Tanda-tanda yang lazim muncul meliputi rambut mudah rontok, kuku rapuh berbentuk cekung, luka di sudut bibir, rabun senja ringan, penurunan daya fokus kognitif, dan gangguan pemulihan otot pascaaktivitas. Secara epidemiologis, kelompok yang paling rentan terdampak mencakup ibu hamil, balita pada periode emas seribu hari pertama kehidupan, remaja putri yang mengalami peningkatan kebutuhan zat besi, serta penduduk berpenghasilan menengah ke bawah yang bergantung pada pangan murah padat kalori. Pada anak usia dini, kekurangan zat gizi mikro berkepanjangan dapat mengganggu mielinisasi jaringan saraf dan berkontribusi pada sekitar 38% kasus gangguan perkembangan kognitif subklinis yang sulit dipulihkan sepenuhnya setelah melewati usia lima tahun.',
      },
      {
        text: 'Deteksi dini malnutrisi terselubung tidak cukup hanya mengandalkan timbangan berat badan semata karena anak dengan berat badan normal atau berlebih pun tetap dapat menyimpan defisiensi mikronutrien berat. Di layanan kesehatan primer, petugas memadukan pemeriksaan biokimia darah terbatas dengan evaluasi antropometri komprehensif—mencakup indeks tinggi badan menurut umur (TB/U), berat badan menurut tinggi badan (BB/TB), serta pengukuran lingkar lengan atas (LiLA)—kemudian membandingkannya terhadap ambang Z-score standar pertumbuhan WHO. Khusus bagi pasien dewasa yang menjalani rawat inap, pemantauan klinis mengklasifikasikan seseorang mengalami penurunan status gizi bermakna apabila terjadi penyusutan massa tubuh tanpa sengaja melebihi 3% dalam waktu kurang dari 10 hari perawatan, mencapai minimal 6% selama rentang 10 hingga 28 hari perawatan, atau melampaui 12% apabila dirawat lebih dari 28 hari.',
      },
      {
        text: 'Faktor pemicu kelaparan tersembunyi bersifat multifaktorial, mulai dari rendahnya diversifikasi pangan lokal, keterbatasan akses terhadap sumber protein hewani segar, gangguan penyerapan saluran cerna akibat infeksi parasit kronis, hingga isolasi sosial dan tekanan psikologis yang menurunkan nafsu makan. Pada kelompok lanjut usia (lansia), kerentanan tersebut berkelindan langsung dengan kemunduran kapasitas fungsional harian. Survei kesehatan komunitas memperkirakan risiko malnutrisi terselubung pada lansia mencapai 11,4% pada perempuan dan 7,8% pada laki-laki. Kondisi ini terutama dipengaruhi oleh gangguan menelan (disfagia), penyusutan indra pengecap dan penciuman akibat penuaan, hilangnya gigi yang membatasi tekstur makanan bergizi, efek samping konsumsi obat jangka panjang, serta penurunan memori yang membuat lansia kerap melewatkan jadwal makan secara tidak sadar.',
      },
    ],
  },
  {
    id: 2,
    label: 'Teks 2',
    title: 'Reinkarnasi Vokal AI dan Batas Etika Hak Kepribadian',
    domain: 'Teknologi & Hukum Kreatif',
    sourceNote: 'Adaptasi laporan jurnalisme teknologi dan diskusi hukum kekayaan intelektual (2026).',
    stimulusType: 'paragraf-panjang',
    questionRange: [6, 10],
    boldNote: 'Perhatikan frasa bercetak tebal pada paragraf 4 untuk menjawab soal nomor 9.',
    paragraphs: [
      {
        text: 'Menjelang pertengahan tahun 2026, lini masa media sosial diramaikan oleh gelombang unggahan bertema "Reinkarnasi Vokal"—sebuah praktik penyusunan dialog iklan, pembacaan puisi, hingga drama audio menggunakan teknologi kloning suara berbasis kecerdasan buatan yang meniru warna suara khas para maestro radio, narator dokumenter legendaris, maupun pesinden klasik. Teknologi generasi terbaru bernama VocaSynth Pro diklaim sanggup merekonstruksi timbre, getaran napas, dan pola artikulasi hanya dari sampel rekaman berdurasi sembilan puluh detik. Kemudahan tersebut memicu lonjakan konten hiburan yang membangkitkan nostalgia lintas generasi, tetapi secara bersamaan menyalakan alarm etis di kalangan pekerja seni suara yang merasa identitas profesionalnya direduksi menjadi deretan data sintesis.',
      },
      {
        text: 'Penolakan paling keras datang dari Ardiansyah Pratama, sutradara drama radio sekaligus pengisi suara senior yang telah berkarya lebih dari tiga dekade. Dalam wawancara khusus bertajuk Di Balik Mikrofon: Suara yang Tak Terjual, Ardiansyah diperlihatkan cuplikan eksperimen mahasiswa desain suara yang membacakan naskah tragedi menggunakan model tiruan suaranya sendiri tanpa latihan aktor sungguhan. "Saya sungguh geram. Mengapa kalian mereduksi getaran batin manusia menjadi algoritma dingin seperti ini? Jika alat ini dimasukkan ke ruang produksi, bukan sekadar efisiensi yang lahir, melainkan penghinaan terhadap disiplin olah vokal yang kami asah puluhan tahun," tegas Ardiansyah. Ketika salah seorang peneliti muda berdalih bahwa eksperimen itu hanya bertujuan memetakan kemiripan akustik tanpa niat menggantikan manusia, Ardiansyah tetap bergeming. Menurutnya, dorongan meniru ekspresi manusia lewat mesin justru menunjukkan krisis keyakinan kreator terhadap daya cipta dirinya sendiri.',
      },
      {
        text: 'Di sisi lain, pengembang utama VocaSynth Pro menilai polemik tersebut sebagai fase penyesuaian wajar dalam sejarah inovasi audio. Direktur eksekutifnya bahkan mempromosikan pembaruan fitur itu dengan mengunggah pesan pembukaan rapat tahunan perusahaan yang dibacakan oleh model suara sintetis. Dalam dokumen teknis yang dirilis ke publik, perusahaan berjanji menerapkan "pengamanan berlapis", misalnya menyisipkan tanda air digital tak terdengar (inaudible watermark) serta memblokir peniruan nama tokoh tanpa verifikasi tertulis. Meski demikian, para pengamat menilai kebijakan itu masih menyimpan celah besar karena pengunggahan sampel suara tanpa izin melalui akun anonim sulit diawasi secara menyeluruh.',
      },
      {
        text: 'Pakar hukum kekayaan intelektual Nadia Kusumawardhani menyoroti risiko gugatan perdata apabila **entitas pengembang tersebut** terus memperluas komersialisasi model vokal tanpa transparansi asal data pelatihan. Nadia mempertanyakan apakah dataset jutaan jam siaran radio klasik dan rekaman panggung telah mengantongi lisensi sah dari pemilik hak terkait maupun ahli warisnya. Ia menjelaskan bahwa secara doktrinal, warna suara murni belum tentu mendapat perlindungan hak cipta sebagaimana karya tulis atau komposisi musik. Kendati begitu, elemen spesifik dari identitas vokal seseorang—seperti pola prosodi khas, jeda dramatik, serta frasa penutup ikonik dalam sebuah segmen siaran legendaris—berpotensi menjadi bukti kuat dalam perkara pelanggaran hak kepribadian (right of publicity) apabila dibandingkan langsung dengan keluaran audio sintetis yang menampilkan kemiripan mencolok dan berpotensi menyesatkan publik.',
      },
    ],
  },
];

export const QUESTIONS_PART_1: QuestionItem[] = [
  // ================= TEKS 1 (SOAL 1–5) =================
  {
    number: 1,
    groupId: 1,
    competency: 'Evaluasi argumen pendukung kebijakan',
    hotsLevel: 'C5 Evaluasi',
    stem: 'Apabila seorang pakar kebijakan publik secara tegas mendukung wajib fortifikasi mikronutrien pada bahan pangan pokok yang disubsidi pemerintah, fakta dari bacaan yang paling kuat dan paling langsung mendasari sikap tersebut adalah...',
    options: [
      {
        key: 'A',
        text: 'Makanan cepat saji dan produk ultra-olahan semakin mendominasi pola konsumsi masyarakat perkotaan maupun pesisir.',
      },
      {
        key: 'B',
        text: 'Kekurangan zat gizi mikro berkepanjangan pada anak usia dini berkontribusi pada sekitar 38% kasus gangguan perkembangan kognitif subklinis yang sulit dipulihkan.',
      },
      {
        key: 'C',
        text: 'Deteksi dini malnutrisi terselubung memerlukan kombinasi pemeriksaan biokimia darah terbatas dan pengukuran antropometri seperti TB/U serta LiLA.',
      },
      {
        key: 'D',
        text: 'Survei komunitas memperkirakan risiko malnutrisi terselubung pada lansia perempuan mencapai 11,4%, lebih tinggi daripada laki-laki sebesar 7,8%.',
      },
      {
        key: 'E',
        text: 'Gejala klinis defisiensi mikronutrien sering kali menyerupai kelelahan harian sehingga terlambat dikenali oleh masyarakat umum.',
      },
    ],
    correctKey: 'B',
    irtA: 1.32,
    irtB: 0.45,
    formal: {
      coreProblem:
        'Menentukan bukti empiris dalam bacaan yang memiliki daya dukung kausal paling kuat terhadap kebijakan intervensi fortifikasi mikronutrien pada pangan pokok bersubsidi.',
      stimulusAnalysis:
        'Fortifikasi pangan pokok menargetkan masalah defisiensi mikronutrien secara massal, terutama bagi kelompok rentan dan generasi usia dini. Opsi yang paling kuat secara kebijakan harus menunjukkan dampak besar, terukur, dan bersifat mendesak (sulit dipulihkan) apabila defisiensi mikronutrien dibiarkan.',
      keyFindings: [
        'Paragraf 2 menegaskan bahwa kekurangan zat gizi mikro pada anak usia dini mengganggu mielinisasi jaringan saraf dan berkontribusi pada sekitar 38% kasus gangguan perkembangan kognitif subklinis yang sulit dipulihkan setelah usia 5 tahun.',
        'Dampak permanen (irreversible) berskala 38% inilah alasan intervensi preventif seperti fortifikasi pangan pokok paling rasional secara kebijakan publik.',
      ],
      optionAnalyses: [
        {
          key: 'A',
          verdict: 'salah',
          explanation:
            'Pernyataan ini hanya memaparkan tren konsumsi sebagai latar belakang, belum menunjukkan urgensi kerusakan biologis yang hanya bisa dicegah melalui fortifikasi pangan pokok.',
        },
        {
          key: 'B',
          verdict: 'benar',
          explanation:
            'Menyajikan dampak kuantitatif berat (38% gangguan perkembangan kognitif subklinis) yang bersifat sulit dipulihkan setelah usia lima tahun akibat defisiensi mikronutrien—pijakan terkuat bagi intervensi pencegahan massal.',
        },
        {
          key: 'C',
          verdict: 'salah',
          explanation:
            'Fakta ini mendukung kebijakan skrining/deteksi di puskesmas, bukan secara langsung kebijakan fortifikasi pangan pokok.',
        },
        {
          key: 'D',
          verdict: 'salah',
          explanation:
            'Meskipun memuat data persentase, risiko pada lansia (11,4% dan 7,8%) terutama dipicu disfagia, hilangnya gigi, dan obat—masalah yang tidak otomatis selesai hanya dengan fortifikasi pangan pokok.',
        },
        {
          key: 'E',
          verdict: 'salah',
          explanation:
            'Fakta ini menjelaskan alasan keterlambatan diagnosis masyarakat, lebih relevan untuk kampanye edukasi gejala daripada dasar utama kebijakan wajib fortifikasi.',
        },
      ],
      conclusion:
        'Jawaban yang paling tepat adalah B karena memadukan bukti skala masalah (38%) dan sifat kerugian jangka panjang yang sulit dipulihkan.',
    },
    fast: {
      trick:
        'Cocokkan "solusi kebijakan" dengan "dampak paling berat & permanen" yang tertulis di teks!',
      keywords: ['mendukung wajib fortifikasi', 'paling kuat', 'paling langsung', '38%', 'sulit dipulihkan'],
      essentialInfo:
        'Kebijakan fortifikasi = pencegahan kekurangan mikronutrien secara luas sebelum telat. Cari fakta yang membuktikan bahaya paling fatal jika tidak dicegah.',
      eliminationStrategy:
        'Singkirkan C (relevan untuk puskesmas), E (relevan untuk edukasi gejala), dan A (sekadar penyebab awal). Bandingkan B vs D: D lebih dipicu faktor menelan/gigi/memori pada lansia, sedangkan B langsung merujuk dampak permanen 38% pada otak anak.',
      readingEfficiency:
        'Scan angka persentase di teks (38%, 11,4%, 7,8%) lalu uji mana yang benar-benar cocok dengan intervensi "mikronutrien pada pangan pokok".',
      commonPitfalls:
        'Tergoda memilih D karena sama-sama punya angka persentase, padahal penyebab utama lansia di paragraf 4 adalah hambatan fisik mengunyah dan menelan.',
    },
  },
  {
    number: 2,
    groupId: 1,
    competency: 'Evaluasi relevansi pernyataan terhadap teks',
    hotsLevel: 'C4 Analisis',
    stem: 'Manakah pernyataan di bawah ini yang tidak selaras dengan informasi dan penalaran dalam bacaan?',
    options: [
      {
        key: 'A',
        text: 'Individu yang tampak memiliki kelebihan berat badan tetap berisiko menyimpan kekurangan mikronutrien serius.',
      },
      {
        key: 'B',
        text: 'Pengukuran tinggi badan menurut umur (TB/U) serta lingkar lengan atas (LiLA) merupakan bagian dari evaluasi antropometri untuk dibandingkan dengan Z-score WHO.',
      },
      {
        key: 'C',
        text: 'Kelaparan tersembunyi pada orang lanjut usia berkaitan erat dengan kemunduran fungsi fisik, seperti disfagia dan penyusutan indra perasa.',
      },
      {
        key: 'D',
        text: 'Apabila seorang anak terbebas dari rasa lapar akut karena asupan kalorinya berlebih, ia secara otomatis terlindung dari ancaman malnutrisi terselubung.',
      },
      {
        key: 'E',
        text: 'Infeksi parasit kronis yang mengganggu penyerapan saluran cerna dapat menjadi salah satu pemicu terjadinya kelaparan tersembunyi.',
      },
    ],
    correctKey: 'D',
    irtA: 1.15,
    irtB: -0.35,
    formal: {
      coreProblem:
        'Mengidentifikasi satu pernyataan yang bertentangan secara logis maupun faktual dengan isi bacaan.',
      stimulusAnalysis:
        'Teks secara konsisten menekankan perbedaan antara kecukupan kalori dan kecukupan mikronutrien. Justru kelaparan tersembunyi muncul ketika kalori cukup atau berlebih tetapi zat gizi mikro kurang.',
      keyFindings: [
        'Paragraf 1: "kondisi ini merujuk pada defisiensi mikronutrien... pada individu yang asupan kalorinya tampak mencukupi atau bahkan berlebih."',
        'Paragraf 3 menegaskan anak dengan berat badan normal atau berlebih pun tetap dapat menyimpan defisiensi mikronutrien berat.',
      ],
      optionAnalyses: [
        {
          key: 'A',
          verdict: 'salah',
          explanation:
            'Selaras dengan paragraf 1 dan 3 mengenai paradoks beban ganda gizi dan keterbatasan timbangan berat badan.',
        },
        {
          key: 'B',
          verdict: 'salah',
          explanation:
            'Sesuai persis dengan kalimat kedua paragraf 3 mengenai parameter antropometri yang dibandingkan dengan standar WHO.',
        },
        {
          key: 'C',
          verdict: 'salah',
          explanation:
            'Selaras dengan paragraf 4 yang merinci disfagia serta penyusutan indra pengecap dan penciuman pada lansia.',
        },
        {
          key: 'D',
          verdict: 'benar',
          explanation:
            'Bertentangan langsung dengan definisi inti teks: asupan kalori berlebih TIDAK melindungi seseorang dari malnutrisi terselubung.',
        },
        {
          key: 'E',
          verdict: 'salah',
          explanation:
            'Dinyatakan secara eksplisit pada kalimat pertama paragraf 4.',
        },
      ],
      conclusion:
        'Pernyataan D tidak selaras karena membalik definisi utama kelaparan tersembunyi yang dipaparkan penulis.',
    },
    fast: {
      trick:
        'Waspadai kata mutlak "secara otomatis" yang mematahkan gagasan utama teks!',
      keywords: ['tidak selaras', 'asupan kalorinya berlebih', 'otomatis terlindung'],
      essentialInfo:
        'Inti Teks 1 = kalori cukup/lebih BUKAN jaminan bebas malnutrisi mikronutrien.',
      eliminationStrategy:
        'Opsi A, B, C, E semuanya mengutip atau memparafrasakan fakta teks secara akurat. Opsi D langsung menabrak definisi di kalimat 2 paragraf 1.',
      readingEfficiency:
        'Cari dulu opsi dengan kata ekstrem seperti "otomatis", "hanya", atau "pasti", lalu verifikasi ke paragraf pertama.',
      commonPitfalls:
        'Membaca terlalu cepat sehingga melewatkan kata negatif "tidak selaras" dan malah memilih pernyataan yang benar.',
    },
  },
  {
    number: 3,
    groupId: 1,
    competency: 'Identifikasi celah informasi (pertanyaan tak terjawab)',
    hotsLevel: 'C4 Analisis',
    stem: 'Pertanyaan berikut ini yang jawabannya tidak dapat ditemukan maupun disimpulkan secara langsung dari bacaan adalah...',
    options: [
      {
        key: 'A',
        text: 'Mengapa pemeriksaan timbangan berat badan semata dianggap tidak memadai untuk mendeteksi kelaparan tersembunyi?',
      },
      {
        key: 'B',
        text: 'Mekanisme biologis apa yang menyebabkan perempuan lanjut usia memiliki risiko malnutrisi lebih tinggi dibandingkan laki-laki lanjut usia?',
      },
      {
        key: 'C',
        text: 'Apa saja indikator fisik ringan yang kerap disalahartikan sebagai kelelahan biasa pada penderita defisiensi mikronutrien?',
      },
      {
        key: 'D',
        text: 'Berapa batas penyusutan massa tubuh untuk mengkategorikan penurunan status gizi bermakna pada pasien dewasa yang dirawat kurang dari 10 hari?',
      },
      {
        key: 'E',
        text: 'Kelompok usia dan kondisi fisiologis mana saja yang tergolong paling rentan mengalami dampak kelaparan tersembunyi?',
      },
    ],
    correctKey: 'B',
    irtA: 1.28,
    irtB: 0.72,
    formal: {
      coreProblem:
        'Membedakan informasi yang memang tertulis sebagai fakta korelasional dari penjelasan kausal yang sama sekali absen dalam bacaan.',
      stimulusAnalysis:
        'Soal tipe ini sering menjebak peserta dengan menanyakan "mengapa" terhadap dua angka yang memang muncul di teks. Kehadiran angka bukan berarti alasan perbedaan antarkelompok turut dijelaskan.',
      keyFindings: [
        'Paragraf 4 hanya menyebutkan estimasi angka: 11,4% pada lansia perempuan dan 7,8% pada lansia laki-laki.',
        'Faktor yang disebut (disfagia, indra pengecap menurun, kehilangan gigi, efek obat, penurunan memori) dijelaskan secara umum untuk seluruh lansia, bukan alasan biologis perbedaan antara perempuan dan laki-laki.',
      ],
      optionAnalyses: [
        {
          key: 'A',
          verdict: 'salah',
          explanation:
            'Terjawab pada kalimat 1 paragraf 3: karena anak dengan berat badan normal atau berlebih tetap bisa menyimpan defisiensi mikronutrien berat.',
        },
        {
          key: 'B',
          verdict: 'benar',
          explanation:
            'Tidak terjawab. Teks hanya memaparkan perbandingan persentase (11,4% vs 7,8%) tanpa menjelaskan mekanisme biologis yang membuat perempuan lebih tinggi daripada laki-laki.',
        },
        {
          key: 'C',
          verdict: 'salah',
          explanation:
            'Terjawab pada kalimat 2 paragraf 2 (rambut rontok, kuku rapuh cekung, luka sudut bibir, rabun senja ringan, dll.).',
        },
        {
          key: 'D',
          verdict: 'salah',
          explanation:
            'Terjawab jelas pada kalimat akhir paragraf 3: melebihi 3% dalam waktu kurang dari 10 hari perawatan.',
        },
        {
          key: 'E',
          verdict: 'salah',
          explanation:
            'Terjawab pada kalimat 3 paragraf 2 (ibu hamil, balita 1.000 HPK, remaja putri, kelompok menengah ke bawah).',
        },
      ],
      conclusion:
        'Opsi B tidak memiliki jawaban di dalam teks karena perbedaan risiko berbasis jenis kelamin pada lansia tidak diuraikan sebab biologisnya.',
    },
    fast: {
      trick:
        'Saat muncul pertanyaan "mengapa A lebih tinggi dari B", cek apakah teks menjelaskan penyebab perbandingan itu atau cuma menyebut angkanya!',
      keywords: ['tidak dapat ditemukan', 'mekanisme biologis', 'perempuan lanjut usia', 'lebih tinggi'],
      essentialInfo:
        'Teks menyebut angka 11,4% vs 7,8%, tetapi NOL penjelasan soal perbedaan biologis perempuan vs laki-laki.',
      eliminationStrategy:
        'Cek cepat keberadaan jawaban A (P3K1), C (P2K2), D (P3K3), E (P2K3). Keempatnya muncul eksplisit; tinggal B yang kosong.',
      readingEfficiency:
        'Jangan terkecoh kata "lansia" yang terasa familiar—verifikasi apakah pertanyaan perbandingan gender benar-benar dijawab.',
      commonPitfalls:
        'Mengira faktor disfagia/hilangnya gigi di paragraf 4 adalah alasan khusus mengapa perempuan lebih rentan, padahal faktor itu berlaku untuk lansia secara umum.',
    },
  },
  {
    number: 4,
    groupId: 1,
    competency: 'Penerapan batas kriteria kuantitatif dan logika pengecualian',
    hotsLevel: 'C5 Evaluasi',
    stem: 'Berdasarkan ambang klinis dalam paragraf ketiga, seorang pasien dewasa rawat inap belum memenuhi kategori penurunan status gizi bermakna apabila mengalami...',
    options: [
      {
        key: 'A',
        text: 'Penyusutan massa tubuh sebesar 3,5% setelah dirawat selama 8 hari.',
      },
      {
        key: 'B',
        text: 'Penyusutan massa tubuh sebesar 6% pada hari ke-15 masa perawatan.',
      },
      {
        key: 'C',
        text: 'Penyusutan massa tubuh sebesar 12% tepat pada hari ke-32 masa perawatan.',
      },
      {
        key: 'D',
        text: 'Penyusutan massa tubuh sebesar 7,2% selama 24 hari masa perawatan.',
      },
      {
        key: 'E',
        text: 'Penyusutan massa tubuh sebesar 13,5% setelah dirawat selama 35 hari.',
      },
    ],
    correctKey: 'C',
    irtA: 1.48,
    irtB: 1.42,
    formal: {
      coreProblem:
        'Menerapkan pembedaan matematis yang presisi antara operator "melebihi" (>), "minimal" (≥), dan "melampaui" (>) pada tiga rentang durasi rawat inap.',
      stimulusAnalysis:
        'Soal HOTS jenis ini menguji ketelitian membaca batas inklusif dan eksklusif yang sering disepelekan pembaca cepat.',
      keyFindings: [
        'Durasi < 10 hari: memenuhi kategori jika penyusutan > 3% (eksklusif).',
        'Durasi 10–28 hari: memenuhi kategori jika penyusutan ≥ 6% ("mencapai minimal 6%", inklusif).',
        'Durasi > 28 hari: memenuhi kategori jika penyusutan > 12% ("melampaui 12%", eksklusif).',
      ],
      optionAnalyses: [
        {
          key: 'A',
          verdict: 'salah',
          explanation:
            '8 hari (< 10 hari) dan 3,5% (> 3%) → sudah memenuhi kategori.',
        },
        {
          key: 'B',
          verdict: 'salah',
          explanation:
            '15 hari (10–28 hari) dan tepat 6% → teks menggunakan frasa "mencapai minimal 6%", berarti 6% sudah termasuk kategori!',
        },
        {
          key: 'C',
          verdict: 'benar',
          explanation:
            '32 hari (> 28 hari), namun penyusutannya tepat 12%. Karena teks mensyaratkan "melampaui 12%" (harus lebih besar dari 12%), maka 12% tepat belum memenuhi kategori.',
        },
        {
          key: 'D',
          verdict: 'salah',
          explanation:
            '24 hari (10–28 hari) dan 7,2% (≥ 6%) → sudah memenuhi kategori.',
        },
        {
          key: 'E',
          verdict: 'salah',
          explanation:
            '35 hari (> 28 hari) dan 13,5% (> 12%) → sudah memenuhi kategori.',
        },
      ],
      conclusion:
        'Opsi C adalah satu-satunya kasus yang gagal melewati batas ketat "melampaui 12%" (> 12%) untuk masa rawat di atas 28 hari.',
    },
    fast: {
      trick:
        'Ubah kata kunci menjadi simbol matematika: "melebihi" = >, "minimal" = ≥, "melampaui" = >!',
      keywords: ['belum memenuhi', 'mencapai minimal 6%', 'melampaui 12%', 'tepat pada hari ke-32'],
      essentialInfo:
        'Perhatikan perbedaan tipis antara opsi B ("minimal 6%" → 6% MASUK) dan opsi C ("melampaui 12%" → 12% BELUM MASUK).',
      eliminationStrategy:
        'A (3,5% > 3% ✓), D (7,2% ≥ 6% ✓), E (13,5% > 12% ✓) langsung gugur. Uji batas tepi B vs C: B inklusif, C eksklusif.',
      readingEfficiency:
        'Lompat langsung ke kalimat terakhir paragraf 3 dan tandai tiga pasang angka beserta kata sifat pembandingnya.',
      commonPitfalls:
        'Menganggap "mencapai minimal 6%" sama dengan "melebihi 6%", sehingga ragu antara B dan C!',
    },
  },
  {
    number: 5,
    groupId: 1,
    competency: 'Analisis korelasi fungsional antarkonsep',
    hotsLevel: 'C4 Analisis',
    stem: 'Apa korelasi paling tepat antara pengukuran antropometri komprehensif (termasuk TB/U, BB/TB, dan LiLA) dan penanganan kelaparan tersembunyi menurut bacaan?',
    options: [
      {
        key: 'A',
        text: 'Satu-satunya instrumen laboratorium untuk memastikan jenis defisiensi vitamin dan mineral tertentu.',
      },
      {
        key: 'B',
        text: 'Metode kuratif utama untuk memulihkan gangguan perkembangan kognitif anak setelah usia lima tahun.',
      },
      {
        key: 'C',
        text: 'Bagian dari prosedur evaluasi komprehensif untuk mendeteksi dini risiko malnutrisi sebelum dibandingkan dengan standar WHO.',
      },
      {
        key: 'D',
        text: 'Upaya alternatif guna menggantikan sepenuhnya kebutuhan pemeriksaan biokimia darah pada layanan kesehatan primer.',
      },
      {
        key: 'E',
        text: 'Indikator tunggal untuk menentukan jumlah kalori berlebih yang menyebabkan obesitas sentral pada orang dewasa.',
      },
    ],
    correctKey: 'C',
    irtA: 1.05,
    irtB: -0.62,
    formal: {
      coreProblem:
        'Memetakan peran fungsional evaluasi antropometri secara akurat dalam alur deteksi dini kelaparan tersembunyi.',
      stimulusAnalysis:
        'Paragraf 3 menjelaskan bahwa antropometri tidak bekerja sendirian melainkan dipadukan dengan pemeriksaan biokimia darah terbatas untuk tujuan deteksi dini, bukan pengobatan.',
      keyFindings: [
        'Kalimat 2 paragraf 3: petugas "memadukan pemeriksaan biokimia darah terbatas dengan evaluasi antropometri komprehensif... kemudian membandingkannya terhadap ambang Z-score standar pertumbuhan WHO."',
      ],
      optionAnalyses: [
        {
          key: 'A',
          verdict: 'salah',
          explanation:
            'Keliru karena memakai kata "satu-satunya" dan menyebutnya instrumen laboratorium (yang laboratorium adalah biokimia darah).',
        },
        {
          key: 'B',
          verdict: 'salah',
          explanation:
            'Antropometri bersifat diagnostik/deteksi dini, bukan metode kuratif/pengobatan.',
        },
        {
          key: 'C',
          verdict: 'benar',
          explanation:
            'Secara akurat merangkum fungsi antropometri sebagai bagian terpadu deteksi dini sebelum dibandingkan dengan ambang Z-score WHO.',
        },
        {
          key: 'D',
          verdict: 'salah',
          explanation:
            'Teks menyatakan keduanya "dipadukan", bukan saling menggantikan sepenuhnya.',
        },
        {
          key: 'E',
          verdict: 'salah',
          explanation:
            'Bukan indikator tunggal dan konteks paragraf 3 mengacu pada skrining malnutrisi komprehensif, bukan hitung kalori orang dewasa.',
        },
      ],
      conclusion:
        'Opsi C paling presisi menggambarkan fungsi komplementer antropometri dalam deteksi dini.',
    },
    fast: {
      trick:
        'Teks memakai kata "memadukan" — otomatis coret semua opsi yang bilang "satu-satunya", "tunggal", atau "menggantikan sepenuhnya"!',
      keywords: ['memadukan', 'deteksi dini', 'evaluasi antropometri', 'Z-score WHO'],
      essentialInfo:
        'Antropometri = alat ukur deteksi dini (bukan obat, bukan pengganti tes darah).',
      eliminationStrategy:
        'A ("satu-satunya"), D ("menggantikan sepenuhnya"), E ("tunggal") langsung gugur. B ("kuratif") salah fungsi. Tersisa C.',
      readingEfficiency:
        'Cukup cek paragraf 3 kalimat 2 untuk memastikan kata kerja hubungnya.',
      commonPitfalls:
        'Tertukar antara fungsi diagnostik (mendeteksi) dan fungsi kuratif (menyembuhkan).',
    },
  },

  // ================= TEKS 2 (SOAL 6–10) =================
  {
    number: 6,
    groupId: 2,
    competency: 'Penerapan konsep kunci dalam contoh konkret',
    hotsLevel: 'C4 Analisis',
    stem: 'Skenario yang paling tepat menggambarkan penerapan istilah "Reinkarnasi Vokal" sebagaimana didefinisikan dalam bacaan adalah...',
    options: [
      {
        key: 'A',
        text: 'Raka menyewa aktor suara muda yang secara alami memiliki suara berat mirip penyiar legendaris untuk mengisi iklan radio.',
      },
      {
        key: 'B',
        text: 'Dina memasukkan cuplikan suara kakeknya dari kaset lama ke sistem AI agar mesin tersebut membacakan puisi baru dengan timbre serupa.',
      },
      {
        key: 'C',
        text: 'Laras mempelajari rekaman sinden klasik selama dua tahun hingga mampu menirukan cengkok aslinya di atas panggung.',
      },
      {
        key: 'D',
        text: 'Fajar merestorasi rekaman pidato lama agar desis pita kasetnya hilang tanpa menambahkan kalimat atau dialog baru.',
      },
      {
        key: 'E',
        text: 'Siti merekam ulang pembacaan berita tahun 1980-an menggunakan suara aslinya sendiri dengan gaya bahasa modern.',
      },
    ],
    correctKey: 'B',
    irtA: 1.18,
    irtB: -0.25,
    formal: {
      coreProblem:
        'Menerapkan definisi konseptual "Reinkarnasi Vokal" ke dalam situasi praktis yang memenuhi seluruh unsur definisi (rekaman sampel + AI kloning suara + produksi dialog/pembacaan baru).',
      stimulusAnalysis:
        'Paragraf 1 menjelaskan "Reinkarnasi Vokal" sebagai praktik penyusunan dialog, puisi, atau drama audio menggunakan teknologi kloning suara AI untuk meniru warna suara khas sosok tertentu dari sampel rekaman.',
      keyFindings: [
        'Tiga syarat utama: (1) menggunakan sampel rekaman asli, (2) diproses oleh AI kloning suara, (3) menghasilkan keluaran ujaran baru bergaya timbre asli.',
      ],
      optionAnalyses: [
        {
          key: 'A',
          verdict: 'salah',
          explanation:
            'Tidak melibatkan teknologi kloning suara berbasis AI, melainkan aktor manusia sungguhan.',
        },
        {
          key: 'B',
          verdict: 'benar',
          explanation:
            'Memenuhi ketiga syarat: memakai sampel kaset lama, diolah oleh sistem AI, dan menghasilkan pembacaan puisi baru dengan timbre serupa.',
        },
        {
          key: 'C',
          verdict: 'salah',
          explanation:
            'Peniruan manual melalui latihan vokal manusia, bukan kloning sintetis AI.',
        },
        {
          key: 'D',
          verdict: 'salah',
          explanation:
            'Restorasi audio hanya membersihkan derau rekaman lama, tidak merekonstruksi ucapan baru dengan AI.',
        },
        {
          key: 'E',
          verdict: 'salah',
          explanation:
            'Menggunakan suara asli Siti sendiri, tidak meniru timbre tokoh lain via AI.',
        },
      ],
      conclusion:
        'Hanya opsi B yang selaras penuh dengan konsep "Reinkarnasi Vokal" dalam teks.',
    },
    fast: {
      trick:
        'Cek 3 kata kunci sakti: Sampel Lama + AI Kloning + Konten Audio Baru!',
      keywords: ['Reinkarnasi Vokal', 'kloning suara', 'kecerdasan buatan', 'sampel rekaman'],
      essentialInfo:
        'Tanpa AI yang mereproduksi suara baru dari sampel lama, itu bukan Reinkarnasi Vokal.',
      eliminationStrategy:
        'Coret A, C, E karena memakai suara manusia langsung. Coret D karena cuma membersihkan noise (bukan bikin puisi/dialog baru). Pilih B.',
      readingEfficiency:
        'Definisi istilah bertanda kutip selalu tepat di sebelah tanda pisah (—) pada paragraf pertama.',
      commonPitfalls:
        'Mengira restorasi rekaman (D) termasuk kloning suara karena sama-sama memakai software audio.',
    },
  },
  {
    number: 7,
    groupId: 2,
    competency: 'Identifikasi pengecualian sikap dan nada tokoh',
    hotsLevel: 'C4 Analisis',
    stem: 'Berdasarkan pilihan diksi dan kutipan pernyataan dalam paragraf kedua, sikap berikut ini yang **bukan** merupakan reaksi Ardiansyah Pratama terhadap teknologi kloning vokal adalah...',
    options: [
      {
        key: 'A',
        text: 'Geram',
      },
      {
        key: 'B',
        text: 'Merasa terhina',
      },
      {
        key: 'C',
        text: 'Skeptis terhadap alasan peneliti muda',
      },
      {
        key: 'D',
        text: 'Kompromistis untuk uji coba terbatas',
      },
      {
        key: 'E',
        text: 'Prihatin terhadap krisis kepercayaan diri kreator',
      },
    ],
    correctKey: 'D',
    irtA: 1.09,
    irtB: -0.48,
    formal: {
      coreProblem:
        'Menganalisis nada emosional (tone) dan sikap Ardiansyah Pratama dari kutipan langsung maupun tidak langsung pada paragraf 2 untuk menemukan satu opsi yang berlawanan.',
      stimulusAnalysis:
        'Sikap Ardiansyah konsisten menolak secara tegas tanpa celah kompromi.',
      keyFindings: [
        '"Saya sungguh geram." → mendukung opsi A.',
        '"penghinaan terhadap disiplin olah vokal..." → mendukung opsi B.',
        '"Ardiansyah tetap bergeming" saat peneliti muda berdalih → mendukung opsi C.',
        '"krisis keyakinan kreator terhadap daya cipta dirinya sendiri" → mendukung opsi E.',
      ],
      optionAnalyses: [
        {
          key: 'A',
          verdict: 'salah',
          explanation:
            'Tersurat jelas dalam kalimat "Saya sungguh geram."',
        },
        {
          key: 'B',
          verdict: 'salah',
          explanation:
            'Tersirat langsung dari penilaian bahwa alat tersebut merupakan "penghinaan terhadap disiplin olah vokal".',
        },
        {
          key: 'C',
          verdict: 'salah',
          explanation:
            'Tampak dari sikap "tetap bergeming" menanggapi dalih penelitian semata.',
        },
        {
          key: 'D',
          verdict: 'benar',
          explanation:
            'Bukan sikap Ardiansyah. Ia sama sekali tidak memberi ruang kompromi maupun persetujuan untuk uji coba terbatas.',
        },
        {
          key: 'E',
          verdict: 'salah',
          explanation:
            'Tersurat di kalimat penutup paragraf 2 mengenai krisis keyakinan kreator terhadap daya ciptanya sendiri.',
        },
      ],
      conclusion:
        'Sikap yang bukan milik Ardiansyah adalah kompromistis untuk uji coba terbatas (D).',
    },
    fast: {
      trick:
        'Cari satu kata sifat yang bertolak belakang dengan nada keras sang tokoh!',
      keywords: ['bukan merupakan reaksi', 'sungguh geram', 'penghinaan', 'tetap bergeming'],
      essentialInfo:
        'Keempat opsi A, B, C, E sama-sama bernuansa negatif/menolak. Hanya D yang bernuansa melunak/menerima.',
      eliminationStrategy:
        'Gunakan teknik polaritas sentimen: A (-), B (-), C (-), E (-), D (+/netral melunak) → langsung kunci D!',
      readingEfficiency:
        'Tidak perlu membaca ulang seluruh paragraf; langsung baca kalimat bertanda kutip di paragraf 2.',
      commonPitfalls:
        'Salah memahami kata "skeptis" sehingga mengira Ardiansyah tidak skeptis padahal "bergeming" berarti sangat skeptis dan menolak dalih.',
    },
  },
  {
    number: 8,
    groupId: 2,
    competency: 'Analisis inferensi respons tokoh berdasarkan konteks',
    hotsLevel: 'C5 Evaluasi',
    stem: 'Mengapa pernyataan Ardiansyah dalam wawancara dokumenter menunjukkan penolakan yang lebih mendasar daripada sekadar persoalan hilangnya mata pencaharian?',
    options: [
      {
        key: 'A',
        text: 'Ia menilai teknologi kloning vokal merendahkan nilai disiplin artistik manusia dan menandakan pudarnya keyakinan kreator terhadap kemampuannya sendiri.',
      },
      {
        key: 'B',
        text: 'Ia mendesak perusahaan VocaSynth Pro agar segera menyisipkan tanda air digital tak terdengar pada setiap keluaran audio.',
      },
      {
        key: 'C',
        text: 'Ia meyakini sampel rekaman sembilan puluh detik masih terlalu pendek sehingga hasil tiruan AI merusak standar penyiaran radio.',
      },
      {
        key: 'D',
        text: 'Ia menolak semua bentuk teknologi audio digital modern, termasuk penggunaan mikrofon studio selama proses rekaman drama.',
      },
      {
        key: 'E',
        text: 'Ia menganggap mahasiswa desain suara seharusnya memprioritaskan riset hukum hak kepribadian sebelum menguji model akustik.',
      },
    ],
    correctKey: 'A',
    irtA: 1.38,
    irtB: 0.65,
    formal: {
      coreProblem:
        'Menarik sintesis atas argumen filosofis di balik kemarahan tokoh pada paragraf kedua, membedakannya dari argumen teknis maupun ekonomi.',
      stimulusAnalysis:
        'Ardiansyah tidak sekalipun membahas gaji, royalti, atau tarif aktor suara. Ia mempersoalkan dimensi makna, disiplin batin, serta martabat kreativitas manusia.',
      keyFindings: [
        'Penilaian terhadap "penghinaan terhadap disiplin olah vokal yang kami asah puluhan tahun".',
        'Kesimpulan filosofisnya bahwa tiruan mesin mencerminkan "krisis keyakinan kreator terhadap daya cipta dirinya sendiri".',
      ],
      optionAnalyses: [
        {
          key: 'A',
          verdict: 'benar',
          explanation:
            'Merangkum tepat dua alasan mendasar non-ekonomi yang dikemukakan Ardiansyah di paragraf 2.',
        },
        {
          key: 'B',
          verdict: 'salah',
          explanation:
            'Tanda air digital adalah klaim kebijakan internal pengembang VocaSynth Pro di paragraf 3, bukan tuntutan Ardiansyah.',
        },
        {
          key: 'C',
          verdict: 'salah',
          explanation:
            'Durasi 90 detik hanya informasi teknis di paragraf 1; Ardiansyah tidak mempermasalahkan kekurangan kualitas sampel.',
        },
        {
          key: 'D',
          verdict: 'salah',
          explanation:
            'Terlalu menggeneralisasi secara keliru; ia bekerja sebagai sutradara drama radio dan justru memakai mikrofon dalam profesinya.',
        },
        {
          key: 'E',
          verdict: 'salah',
          explanation:
            'Mencampuradukkan pandangan Ardiansyah (paragraf 2) dengan fokus hukum Nadia Kusumawardhani (paragraf 4).',
        },
      ],
      conclusion:
        'Opsi A tepat menangkap kedalaman kritik estetika dan eksistensial Ardiansyah.',
    },
    fast: {
      trick:
        'Jangan campur suara tokoh antarparagraf! Ardiansyah = paragraf 2; VocaSynth = paragraf 3; Nadia = paragraf 4.',
      keywords: ['Ardiansyah', 'lebih mendasar', 'disiplin artistik', 'keyakinan kreator'],
      essentialInfo:
        'Batas informasi tokoh Ardiansyah hanya hidup di paragraf 2.',
      eliminationStrategy:
        'B milik paragraf 3 (coret), E milik paragraf 4 (coret), C salah fokus ke durasi teknis P1, D melebih-lebihkan jadi anti-mikrofon. Kunci A!',
      readingEfficiency:
        'Pemisahan "siapa bicara di paragraf mana" menyelesaikan soal penalaran opini dengan super cepat.',
      commonPitfalls:
        'Menjebak diri sendiri dengan memilih B atau E karena keduanya terdengar sangat cerdas dan benar secara konteks umum teks.',
    },
  },
  {
    number: 9,
    groupId: 2,
    competency: 'Analisis rujukan frasa anaforis bercetak tebal',
    hotsLevel: 'C4 Analisis',
    stem: 'Siapa atau pihak mana yang paling tepat dirujuk oleh frasa bercetak tebal "entitas pengembang tersebut" pada paragraf keempat?',
    options: [
      {
        key: 'A',
        text: 'Komunitas warganet yang mengunggah konten bertema Reinkarnasi Vokal di media sosial.',
      },
      {
        key: 'B',
        text: 'Mahasiswa desain suara yang memperagakan eksperimen tragedi kepada Ardiansyah Pratama.',
      },
      {
        key: 'C',
        text: 'Perusahaan pengembang utama teknologi kloning suara VocaSynth Pro.',
      },
      {
        key: 'D',
        text: 'Para ahli waris maestro radio klasik dan pesinden yang memiliki rekaman suara asli.',
      },
      {
        key: 'E',
        text: 'Lembaga pengawas independen yang memantau unggahan sampel suara melalui akun anonim.',
      },
    ],
    correctKey: 'C',
    irtA: 1.12,
    irtB: -0.5,
    formal: {
      coreProblem:
        'Melacak acuan anafora lintas paragraf untuk frasa bercetak tebal pada kalimat pembuka paragraf 4.',
      stimulusAnalysis:
        'Frasa penunjuk "tersebut" selalu merujuk pada subjek relevan yang telah diperkenalkan pada paragraf sebelumnya, khususnya pihak yang mengomersialkan model vokal.',
      keyFindings: [
        'Paragraf 3 memperkenalkan "pengembang utama VocaSynth Pro" yang merilis dokumen teknis dan memasarkan fitur kloning vokal.',
        'Paragraf 4 melanjutkan pembahasan tanggung jawab hukum pihak pengembang itu terkait lisensi data pelatihan dan komersialisasi model.',
      ],
      optionAnalyses: [
        {
          key: 'A',
          verdict: 'salah',
          explanation:
            'Warganet adalah pengguna akhir pembuat unggahan, bukan pihak pengembang yang mengomersialkan model.',
        },
        {
          key: 'B',
          verdict: 'salah',
          explanation:
            'Mahasiswa disebut di paragraf 2 dan hanya membuat eksperimen akademik tanpa komersialisasi.',
        },
        {
          key: 'C',
          verdict: 'benar',
          explanation:
            'Satu-satunya pihak pengembang dan pemilik fitur komersial yang dibahas langsung pada paragraf 3 tepat sebelum paragraf 4.',
        },
        {
          key: 'D',
          verdict: 'salah',
          explanation:
            'Ahli waris adalah pihak pemegang hak terkait yang seharusnya dimintai lisensi, bukan pengembang model.',
        },
        {
          key: 'E',
          verdict: 'salah',
          explanation:
            'Tidak ada lembaga pengawas independen semacam itu yang diperkenalkan dalam bacaan.',
        },
      ],
      conclusion:
        'Frasa "entitas pengembang tersebut" secara pasti merujuk pada perusahaan pengembang VocaSynth Pro (C).',
    },
    fast: {
      trick:
        'Kata "tersebut" di awal paragraf 4 pasti menunjuk ke pelaku utama di paragraf 3!',
      keywords: ['entitas pengembang tersebut', 'paragraf keempat', 'komersialisasi model'],
      essentialInfo:
        'Rujukan mundur langsung dari kalimat 1 P4 → kalimat 1 P3: "pengembang utama VocaSynth Pro".',
      eliminationStrategy:
        'Cari satu-satunya opsi yang mengandung kata "perusahaan pengembang" — hanya C yang sesuai logika komersialisasi.',
      readingEfficiency:
        'Jangan membaca ulang dari paragraf 1; cukup baca satu kalimat sebelum frasa bercetak tebal dan kalimat pertama paragraf di atasnya.',
      commonPitfalls:
        'Melompat terlalu jauh ke paragraf 2 (mahasiswa) padahal mahasiswa tidak pernah disebut mengomersialkan model.',
    },
  },
  {
    number: 10,
    groupId: 2,
    competency: 'Analisis implikasi dan syarat hukum dalam teks',
    hotsLevel: 'C5 Evaluasi',
    stem: 'Menurut analisis Nadia Kusumawardhani, sekalipun warna suara murni belum tentu terlindungi hak cipta, klaim pelanggaran hak kepribadian (right of publicity) tetap dapat diperkuat secara hukum melalui...',
    options: [
      {
        key: 'A',
        text: 'Pembuktian bahwa seluruh rekaman radio klasik telah didaftarkan ulang sebagai karya tulis atau komposisi musik.',
      },
      {
        key: 'B',
        text: 'Pencocokan langsung elemen vokal spesifik—seperti prosodi khas, jeda dramatik, dan frasa penutup ikonik—dengan keluaran sintetis yang menyesatkan publik.',
      },
      {
        key: 'C',
        text: 'Kewajiban perusahaan pengembang untuk membagikan seluruh keuntungan komersial fitur AI kepada para pengisi suara pemula.',
      },
      {
        key: 'D',
        text: 'Penghapusan permanen tanda air digital tak terdengar pada rekaman audio yang diproduksi oleh akun anonim.',
      },
      {
        key: 'E',
        text: 'Kesepakatan bahwa eksperimen mahasiswa tanpa tujuan komersial memiliki dampak hukum yang setara dengan kampanye iklan nasional.',
      },
    ],
    correctKey: 'B',
    irtA: 1.44,
    irtB: 0.92,
    formal: {
      coreProblem:
        'Mengidentifikasi bukti konkret yang menjembatani celah hukum perlindungan "warna suara" menuju gugatan pelanggaran hak kepribadian menurut pakar di paragraf 4.',
      stimulusAnalysis:
        'Nadia mengakui warna suara murni sulit dilindungi hak cipta, tetapi bukan berarti tak tersentuh hukum. Ia menekankan pembuktian berbasis perbandingan elemen spesifik identitas vokal.',
      keyFindings: [
        'Kalimat akhir paragraf 4: elemen spesifik seperti "pola prosodi khas, jeda dramatik, serta frasa penutup ikonik dalam sebuah segmen siaran legendaris" dibandingkan langsung dengan audio sintetis yang menampilkan kemiripan mencolok dan berpotensi menyesatkan publik.',
      ],
      optionAnalyses: [
        {
          key: 'A',
          verdict: 'salah',
          explanation:
            'Karya tulis dan komposisi musik hanya dipakai sebagai pembanding doktrinal, bukan syarat pendaftaran ulang siaran radio.',
        },
        {
          key: 'B',
          verdict: 'benar',
          explanation:
            'Mencakup seluruh unsur bukti pembanding yang disebut Nadia di akhir paragraf 4 beserta implikasi penyesatan publiknya.',
        },
        {
          key: 'C',
          verdict: 'salah',
          explanation:
            'Tidak disebutkan dalam bacaan dan tidak berkaitan dengan syarat pembuktian right of publicity.',
        },
        {
          key: 'D',
          verdict: 'salah',
          explanation:
            'Menghapus tanda air digital justru bertolak belakang dengan upaya pelacakan transparansi.',
        },
        {
          key: 'E',
          verdict: 'salah',
          explanation:
            'Teks justru menekankan risiko hukum pada "komersialisasi model vokal", bukan menyamakannya dengan riset non-komersial.',
        },
      ],
      conclusion:
        'Opsi B paling tepat menjelaskan dasar pembuktian hukum yang disampaikan Nadia Kusumawardhani.',
    },
    fast: {
      trick:
        'Cari frasa "elemen spesifik" yang dibandingkan langsung dengan "keluaran audio sintetis"!',
      keywords: ['Nadia Kusumawardhani', 'hak kepribadian', 'elemen vokal spesifik', 'menyesatkan publik'],
      essentialInfo:
        'Timbre umum ≠ hak cipta, TAPI prosodi + jeda dramatik + frasa ikonik yang mirip banget = bukti kuat hak kepribadian.',
      eliminationStrategy:
        'Eliminasi opsi yang mengandung ide di luar P4 (C bagi hasil, D hapus watermark, E samakan riset dengan iklan) dan opsi yang memelintir pembanding (A).',
      readingEfficiency:
        'Untuk soal "menurut pakar X", langsung tembak kalimat terakhir paragraf tempat pakar itu berbicara.',
      commonPitfalls:
        'Bingung karena paragraf 4 menyebut "karya tulis atau komposisi musik", sehingga melirik opsi A tanpa mencermati hubungannya.',
    },
  },
];
