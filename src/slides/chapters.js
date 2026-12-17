export const CHAPTERS = [
  {
    id: 'giris',
    label: 'Giriş: Compute → Computer',
    icon: 'compass',
    slides: [1, 2, 3],
  },
  {
    id: 'tarih',
    label: 'Tarihçe & Yolculuk',
    icon: 'clock',
    slides: [4, 5, 6],
  },
  {
    id: 'merdiven',
    label: 'Soyutlama & Düşünürler',
    icon: 'stairs',
    slides: [7, 8, 9, 10, 11],
  },
  {
    id: 'gelecek',
    label: 'Yapay Zekâ & Kapanış',
    icon: 'sparkle',
    slides: [12, 13, 14, 15, 16],
  },
];

export const SLIDE_TITLES = {
  1: 'Bir Basamak Yukarı (Kapak)',
  2: 'Compute',
  3: 'Computer',
  4: "1940'larda bir iş ilanı",
  5: 'Mustafa Buğra Avcı: seri girişimci',
  6: 'Meslek yok olmadı, basamak değiştirdi',
  7: 'Her basamakta bir iş devrettik',
  8: 'Canlı karşılaştırma: Assembly, C, Python',
  9: 'Araç kolaylaştı, programcı çoğaldı',
  10: 'Üç düşünür, aynı gözlem',
  11: 'Araçlar bilmeyi ve hatırlamayı değiştirdi',
  12: 'Merdivenin devamı mı, farklı bir şey mi?',
  13: 'Pozitif tez ve dürüst karşı veri',
  14: 'Gelecek: dört senaryo ve açık soru',
  15: 'Elimizdeki araçla üretmeye odaklanalım',
  16: 'Teşekkürler · Sorular?',
};

export function getChapterForSlide(slideNumber) {
  return CHAPTERS.find((c) => c.slides.includes(slideNumber)) || CHAPTERS[0];
}
