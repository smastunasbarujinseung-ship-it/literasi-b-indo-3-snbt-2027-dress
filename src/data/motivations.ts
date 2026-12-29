export interface PageMotivation {
  header: string;
  footer: string;
}

export const COVER_MOTIVATION: PageMotivation = {
  header: 'Baca tajam, nalar tenang, taklukkan UTBK-SNBT 2027 tanpa drama!',
  footer: 'Jangan tunggu nilai sempurna untuk mulai berlatih; bahkan kopi terenak pun dimulai dari biji yang diuji panas.',
};

export const GROUP_MOTIVATIONS: Record<number, PageMotivation> = {
  1: {
    header: 'Jangan takut sama paragraf panjang, yang menakutkan itu sinyal putus pas lagi yakin.',
    footer: 'Otak boleh sesekali buffering, asalkan kesimpulanmu tetap tajam dan bebas halusinasi!',
  },
  2: {
    header: 'AI boleh meniru suara, tapi penalaran kritismu tetap orisinal tanpa watermark.',
    footer: 'Soal pengecoh itu seperti janji manis: terdengar meyakinkan, tetapi runtuh kalau dibaca teliti.',
  },
  3: {
    header: 'Kalau udang sekecil itu sanggup melontarkan hantaman 10.400 g, masa soal lima opsi bikin mundur?',
    footer: 'Satu kata yang terlewat bisa membalik jawaban. Pelankan napas, percepat analisis!',
  },
  4: {
    header: 'Anggap setiap soal seperti rintangan terakhir: tenang membaca peta, tepat memilih pintu.',
    footer: 'Jangan menebak nasib di kotak jawaban; bahkan kompas saja butuh arah utara yang jelas.',
  },
  5: {
    header: 'Skor impian bukan hasil rebahan maraton, melainkan latihan konsisten yang bikin logika makin lentur.',
    footer: 'Kalau opsi A dan B terasa kembar, cari pembeda paling kecil—di sanalah kunci emas bersembunyi.',
  },
  6: {
    header: 'Piramida megah disusun batu demi batu; kampus impianmu juga dibangun soal demi soal.',
    footer: 'Satu soal sulit bukan akhir perjalanan. Bisa jadi justru itu lompatan skor terbesar di try out ini!',
  },
};

export const RESULTS_MOTIVATION: PageMotivation = {
  header: 'Skor hari ini adalah peta jalan, bukan vonis akhir perjalananmu menuju 2027.',
  footer: 'Pelajari yang keliru, pertahankan yang tajam—kesuksesan UTBK selalu memihak pejuang yang mau evaluasi!',
};
