export type CategoryCode = 'DOG' | 'BES' | 'KUL' | 'DUY' | 'BEL';
export type LinkSource = { label: string; url?: string };
export type PhotoCredit = {
  src: string;
  alt: string;
  author: string;
  license: string;
  licenseUrl?: string;
  sourceUrl?: string;
  sourceLabel?: string;
  note?: string;
  date?: string;
  accessDate: string;
  mediaType?: 'photo' | 'illustration' | 'shared';
};
export type PlaceStory = {
  heading: string;
  body: string;
  sources: LinkSource[];
  kind?: string;
};
export type PlaceSongLink = {
  placeId: string;
  status: 'başlıkta açıkça geçiyor' | 'sözlerinde doğrudan geçiyor' | 'türkü varyantında geçiyor' | 'repertuvar notunda açıklanıyor' | 'sözlü anlatı bağı' | 'bağlamsal durak';
  confidence: 'yüksek' | 'orta' | 'düşük';
  evidence: string;
};
export type Place = {
  id: string;
  name: string;
  shortName: string;
  district: string;
  coordinates: [number, number];
  coordinateSource: LinkSource;
  coordinateSources?: LinkSource[];
  coordinateNote: string;
  coordinateApproximate?: boolean;
  visualReference?: LinkSource;
  category: CategoryCode;
  tags: string[];
  summary: string;
  story: PlaceStory;
  folkStory?: PlaceStory;
  photo?: PhotoCredit;
  photos?: PhotoCredit[];
  photoUnavailableReason?: string;
};
export type Song = {
  id: string;
  title: string;
  alternateTitle?: string;
  repertory: string;
  performer: string;
  recording: string;
  compositionCredit?: string;
  audioId?: string;
  /** Official third-party embed to show when the YouTube player rejects embedding. */
  audioFallbackEmbedUrl?: string;
  audioFallbackProvider?: string;
  audioFallbackId?: string;
  audioFallbackSourceUrl?: string;
  /** Relative path under public/audio for a licensed local recording, when available. */
  localAudioPath?: string;
  /** Expected upload name under public/audio; only becomes localAudioPath after rights are documented. */
  localAudioCandidate?: string;
  localAudioSource?: LinkSource;
  localAudioLicense?: string;
  audioUrl: string;
  audioAvailable?: boolean;
  storyHeading: string;
  story: string;
  storySources?: LinkSource[];
  storyVariants?: { heading: string; body: string; certainty: string; sources?: LinkSource[] }[];
  placeLinks: PlaceSongLink[];
  sources: LinkSource[];
};
export type CultureRoute = {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  stops: string[];
  color: string;
  durationHint: string;
  recommendedMode?: 'walking' | 'driving';
};

import { placeGeoJSON } from './placesGeoJSON.js';
const placeGeometryById = new Map<string, { coordinates: [number, number]; approximate: boolean; coordinateSource?: LinkSource; coordinateNote?: string }>(
  (placeGeoJSON as unknown as { features: Array<{ id?: string; geometry: { coordinates: [number, number] }; properties: { id: string; coordinateApproximate?: boolean; coordinateSource?: LinkSource; coordinateNote?: string } }> }).features
    .map((feature) => [feature.properties.id || feature.id || '', {
      coordinates: [feature.geometry.coordinates[1], feature.geometry.coordinates[0]],
      approximate: Boolean(feature.properties.coordinateApproximate),
      coordinateSource: feature.properties.coordinateSource,
      coordinateNote: feature.properties.coordinateNote,
    }])
);

export const sources = {
  goTurkiyeDiyarbakir: {
    label: 'GoTürkiye · Diyarbakır gezilecek yerler ve görsel rehberi',
    url: 'https://goturkiye.com/diyarbakir',
  },
  tgaQr: {
    label: 'TGA · Broşür QR kısa bağlantısı (genel yönlendirme sayfası; fotoğraf lisansı sağlamaz)',
    url: 'https://tga.tr/r/!Fq3',
  },
  ktbPhotoArchive: {
    label: 'Diyarbakır İl Kültür ve Turizm Müdürlüğü · Fotoğraf ve videolar arşivi (incelendi; yeniden kullanım izni belirtilmiyor)',
    url: 'https://diyarbakir.ktb.gov.tr/TR-56932/fotograf-ve-videolar.html',
  },
  ktbPhotoTerms: {
    label: 'T.C. Kültür ve Turizm Bakanlığı · Site kullanım koşulları ve görsel kullanım izni',
    url: 'https://www.ktb.gov.tr/TR-96808/site-kullanim-kosullari-yasal-uyari.html',
  },
  unesco: {
    label: 'UNESCO Dünya Mirası Merkezi · Diyarbakır Kalesi ve Hevsel Bahçeleri',
    url: 'https://whc.unesco.org/en/list/1488/',
  },
  ministryHeritage: {
    label: 'Kültür ve Turizm Bakanlığı · Diyarbakır Kalesi ve Hevsel Bahçeleri',
    url: 'https://kvmgm.ktb.gov.tr/TR-44403/diyarbakir-kalesi-ve-hevsel-bahceleri-kulturel-peyzaji-diyarbakir.html',
  },
  bridge: {
    label: 'Diyarbakır Kent Portalı · On Gözlü Köprü',
    url: 'https://diyarbakir.org.tr/mekan/on-gozlu-kopru/',
  },
  onGozluCoordinates: {
    label: 'TürkAta · Dicle Köprüsü koordinat kaydı',
    url: 'https://turkatav.org/ansiklopedi/dicle-koprusu',
  },
  dicle: {
    label: 'UNESCO Dünya Mirası Merkezi · Dicle Vadisi, surlar ve Hevsel peyzajı',
    url: 'https://whc.unesco.org/en/list/1488/',
  },
  haramsuSong: {
    label: 'Repertükül · Haram Sudan Atladım, TRT repertuvar no. 2225 · Diyarbakır · kaynak kişi Cemil Değer',
    url: 'https://www.repertukul.com/HARAM-SUDAN-ATLADIM-2225',
  },
  haramsuMusic: {
    label: 'Diyarbakır Valiliği · Recep Kaymak, Haram Sudan Atladım (TRT Arşiv)',
    url: 'https://www.youtube.com/watch?v=idOdcWB1Awk',
  },
  haramsuFolkloreStudy: {
    label: 'Nuran Elmacı ve Ahmet Taşgın · “Haram Sudan Atladım; Diyarbakır’da Haram Su ile İlgili İnançlar”, Acta Turcica, II/2, 2010, s. 35–40',
    url: 'https://actaturcica.wordpress.com/wp-content/uploads/2020/01/ii_2_4.pdf#page=1',
  },
  makaramFolklore: {
    label: 'Repertükül · Makaram Sarı Bağlar, TRT repertuvar no. 1179; 1999 sözlü derleme, Vedat Güldoğan aktarımı',
    url: 'https://www.repertukul.com/MAKARAM-SARI-BAGLAR-1179',
  },
  yemenThesis: {
    label: 'Çiğdem Erdoğan · Osmanlı Son Döneminde Yemen İsyanlarının Türkü Metinleri Üzerine Etkileri, Ankara Yıldırım Beyazıt Üniversitesi yüksek lisans tezi, 2016 · s. 93–94 · Tez no. 471878',
    url: 'https://tezara.org/theses/471878',
  },
  walls: {
    label: 'Kültür Portalı · Diyarbakır Surları',
    url: 'https://www.kulturportali.gov.tr/turkiye/diyarbakir/kulturenvanteri/diyarbakir-surlari',
  },
  newGate: {
    label: 'Wikimedia Commons · Yeni Kapı Diyarbakır görsel arşivi',
    url: 'https://commons.wikimedia.org/wiki/Category:Yeni_Kap%C4%B1_Diyarbak%C4%B1r',
  },
  newGateHistory: {
    label: 'Diyarbakır Kent ve Tanıtım Portalı · Yeni Kapı tarihî tanımı',
    url: 'https://diyarbakir.org.tr/mekan/yeni-kapi/',
  },
  kirklarPhoto: {
    label: 'UNESCO · Hevsel Gardens and Kırklar Hill fotoğrafı ve kullanım şartları',
    url: 'https://whc.unesco.org/en/documents/136336/',
  },
  ulu: {
    label: 'Kültür Portalı · Diyarbakır Ulu Cami',
    url: 'https://www.kulturportali.gov.tr/turkiye/diyarbakir/gezilecekyer/diyarbakir-ulu-cami',
  },
  gazi: {
    label: 'Kültür Portalı · Gazi Köşkü (Samanoğlu Köşkü)',
    url: 'https://kulturportali.gov.tr/turkiye/diyarbakir/gezilecekyer/gaz-koskusamanoglu-kosku',
  },
  kirklarThesis: {
    label: 'İstanbul Üniversitesi tez arşivi · Kırklar Dağı, Suzan Suzi rivayeti ve 1947 kazası sözlü tarih aktarımı, basılı s. 285–286 (PDF s. 311–312)',
    url: 'https://nek.istanbul.edu.tr/ekos/TEZ/57239.pdf#page=311',
  },
  guvenThesis: {
    label: 'Merdan Güven · Türkiye Sahasındaki Hikâyeli Türküler Üzerine Bir Araştırma · Atatürk Üniversitesi doktora tezi, Suzan Suzi bölümü s. 437–438 (PDF s. 453–454)',
    url: 'https://atauni.edu.tr/yuklemeler/c6ca0865468e185cd8e5c0891fe3aa76.pdf#page=453',
  },
  mardinOralHistory: {
    label: 'Repertükül · Mardin Kapı Şen Olur, repertuvar no. 2200; Vedat Güldoğan’ın “Diyarbakır Kültürü”nden aktardığı 2001 sözlü anlatı',
    url: 'https://www.repertukul.com/MARDIN-KAPI-SEN-OLUR-2200',
  },
  mardinSuryaniStudy: {
    label: 'İTÜ · Mardin Kapı Şen Olur bölümünde Tarço d-Marde Şaynoyo varyantı ve çevirisi, basılı s. 168–170 (PDF s. 192–194)',
    url: 'https://polen.itu.edu.tr/server/api/core/bitstreams/24e8f952-a23c-421d-b327-9a630f949bc1/content#page=192',
  },
  erdag: {
    label: 'Necdet Erdağ · TRT repertuvarındaki Diyarbakır kırık havaları üzerine yüksek lisans tezi, Atatürk Üniversitesi, 2015 · tez no. 397659',
    url: 'https://tezara.org/theses/397659',
  },
  repertukulDiyarbakir: {
    label: 'Repertükül · Diyarbakır yöresi repertuvar dizini',
    url: 'https://repertukul.com/Yoreler--DIYARBAKIR',
  },
  karacadağGeography: {
    label: 'Siverek Belediyesi · Karacadağ’ın volkanik yapısı ve bölgesel coğrafyası',
    url: 'https://www.siverek.bel.tr/karacadag',
  },
  karacadağCoordinates: {
    label: 'KBA Türkiye · Karacadağ alanı ve temsilî koordinat',
    url: 'https://kbaturkiye.org/place/karacadag/',
  },
  karacadağLegend: {
    label: 'Şanlıurfa Büyükşehir Belediyesi · Urfa Efsaneleri, Karacadağ efsanesi (basılı s. 70–71; PDF s. 82–83)',
    url: 'https://www.sanliurfa.bel.tr/files/1/bsb_sonra/il_kultur_mudurlugu/22_urfa_efsaneleri.pdf#page=82',
  },
  geyikAvinaRecord: {
    label: 'Repertükül · Üç Kardeştik Gettik Geyik Avına, repertuvar no. 2194 · Diyarbakır · kaynak kişi Celal Güzelses; hikâye Vedat Güldoğan derlemesi olarak aktarılır',
    url: 'https://www.repertukul.com/UC-KARDESTIK-GETTIK-GEYIK-AVINA-2194',
  },
  geyikAvinaMusic: {
    label: 'Diyarbakır Valiliği · Celal Güzelses, Üç Kardaştık Gittik Geyik Avına (TRT Arşiv)',
    url: 'https://www.youtube.com/watch?v=CncjW6l3c5I',
  },
  newGateMusic: {
    label: 'TRT Radyo · Şeyhmus Esenkuş, Radyo Sanatçıları Türk Halk Müziği Konseri (23.12.2015)',
    url: 'https://www.youtube.com/watch?v=cgZnFlEvzT8',
  },
  newGateAmazonMusic: {
    label: 'Amazon Music · Oğuz Aksaç, Yeni Kapıda Atlılar · Oğuzname & Dalgalar · Ahenk Müzik',
    url: 'https://music.amazon.com/tracks/B00NSRW0IC',
  },
  newGateOfficialVideo: {
    label: 'TRT Radyo · Şeyhmus Esenkuş, Yeni Kapıda Atlılar (resmî alternatif icra)',
    url: 'https://www.youtube.com/watch?v=cgZnFlEvzT8',
  },
  makaramOfficialVideo: {
    label: 'Avrupa Müzik · Yurtseven Kardeşler, Makaram Sarı Bağlar Ve Çepki (resmî alternatif icra)',
    url: 'https://www.youtube.com/watch?v=niw00eCW7K0',
  },
  suzanMusic: {
    label: 'Nurettin Rençber Official · Kırklar Dağı’nın Düzü (resmî sanatçı kanalı)',
    url: 'https://www.youtube.com/watch?v=Dt3IIwkJj-Q',
  },
  mardinMusic: {
    label: 'TRT Radyo · Arzu Kuş, Radyo Sanatçıları Türk Halk Müziği Konseri (30.12.2015)',
    url: 'https://www.youtube.com/watch?v=0gnfulgFbng',
  },
  mardinComposerCredit: {
    label: 'Sembol Plak · beste Mehmet Güzelses, söz geleneksel (yayın künyesi)',
    url: 'https://www.youtube.com/watch?v=tIKn578LqQI',
  },
  innerCitadel: {
    label: 'Kültür Portalı · İçkale ve Amida Höyük envanteri',
    url: 'https://www.kulturportali.gov.tr/turkiye/diyarbakir/kulturenvanteri/ckale',
  },
  suleymanMosque: {
    label: 'Kültür Portalı · Hazreti Süleyman Camii',
    url: 'https://www.kulturportali.gov.tr/turkiye/diyarbakir/gezilecekyer/hazret-suleyman-cam',
  },
  hasanPasa: {
    label: 'Kültür Portalı · Hasan Paşa Hanı',
    url: 'https://www.kulturportali.gov.tr/turkiye/diyarbakir/gezilecekyer/hasan-pasa-hani',
  },
  suluklu: {
    label: 'Diyarbakır Kent ve Tanıtım Portalı · Sülüklü Han',
    url: 'https://diyarbakir.org.tr/mekan/diyarbakir-suluklu-han/',
  },
  deliller: {
    label: 'Kültür Portalı · Deliller Hanı',
    url: 'https://kulturportali.gov.tr/turkiye/diyarbakir/gezilecekyer/delller-hani',
  },
  surpGiragos: {
    label: 'Diyarbakır Valiliği · Surp Giragos Ermeni Kilisesi',
    url: 'https://diyarbakir.gov.tr/surp-giragos-ermeni-kilisesi',
  },
  cemilPasa: {
    label: 'Kültür Portalı · Cemil Paşa Konağı kültür envanteri',
    url: 'https://beta.kulturportali.gov.tr/turkiye/diyarbakir/kulturenvanteri/cemil-pasa-konagi',
  },
  zerzevan: {
    label: 'Kültür Portalı · Zerzevan Kalesi ve Mithras Kutsal Alanı',
    url: 'https://kulturportali.gov.tr/turkiye/diyarbakir/gezilecekyer/zerzevan-kalesi-',
  },
  bazaarSong: {
    label: 'Repertükül · Çarşıda Bal Var, TRT repertuvar no. 514',
    url: 'https://www.repertukul.com/CARSIDA-BAL-VAR-514',
  },
  bulbulSong: {
    label: 'Repertükül · Bülbülün Kanadı Sarı, TRT repertuvar no. 2180 ve anlatı kaydı',
    url: 'https://www.repertukul.com/BULBULUN-KANADI-SARI-2180',
  },
  fourCornersSong: {
    label: 'İnönü Üniversitesi açık arşivi · TRT repertuvarı Diyarbakır Dört Köşe no. 2184',
    url: 'https://abakus.inonu.edu.tr/bitstreams/a99d7ebc-3dfc-456e-92bc-5f180a6df85e/download',
  },
  bulbulMusic: {
    label: 'Odeon Türkiye · Celal Güzelses, Bülbülün Kanadı Sarı (resmî plak şirketi kanalı)',
    url: 'https://www.youtube.com/watch?v=h2C12mjGr3U',
  },
  bazaarMusic: {
    label: 'Diyarbakır Valiliği · Bedri Ayseli, Çarşıda Bal Var (TRT Arşiv kaydı)',
    url: 'https://www.youtube.com/watch?v=og12fREqhq0',
  },
  fourCornersMusic: {
    label: 'Diyarbakır Valiliği · Diyarbakır Dört Köşe (TRT Arşiv korosu)',
    url: 'https://www.youtube.com/watch?v=AebU4B3BOw8',
  },
  taranciMuseum: {
    label: 'Kültür Portalı · Cahit Sıtkı Tarancı Müzesi',
    url: 'https://www.kulturportali.gov.tr/turkiye/diyarbakir/gezilecekyer/caht-siki-taranci-muzes',
  },
  keciBastion: {
    label: 'Kültür Portalı · Diyarbakır Surları ve Keçi Burcu envanteri',
    url: 'https://www.kulturportali.gov.tr/turkiye/diyarbakir/kulturenvanteri/diyarbakir-surlari',
  },
  meryemChurch: {
    label: 'Kültür Portalı · Meryem Ana Kilisesi, Diyarbakır',
    url: 'https://www.kulturportali.gov.tr/turkiye/diyarbakir/gezilecekyer/meryem-ana-klses',
  },
  aglamaSong: {
    label: 'Repertükül · Ağlama Yar Ağlama, TRT repertuvar no. 2171',
    url: 'https://www.repertukul.com/AGLAMA-YAR-AGLAMA-2171',
  },
  sadAkarSong: {
    label: 'Repertükül · Diyarbekir Şad Akar, TRT repertuvar no. 559',
    url: 'https://www.repertukul.com/DIYARBEKIR-SAD-AKAR-559',
  },
  meclisSong: {
    label: 'Repertükül · Meclisinde Mail Oldum, TRT repertuvar no. 2201 ve aktarılan öykü',
    url: 'https://www.repertukul.com/MECLISINDE-MAIL-OLDUM-2201',
  },
  aglamaMusic: {
    label: 'Diyarbakır Valiliği · Muzaffer Ertürk, Ağlama Yar Ağlama (TRT Arşiv)',
    url: 'https://www.youtube.com/watch?v=ZeBNkJe87VQ',
  },
  sadAkarMusic: {
    label: 'Diyarbakır Valiliği · Diyarbekir Şad Akar (TRT Arşiv korosu)',
    url: 'https://www.youtube.com/watch?v=90z8aaUHW4w',
  },
  meclisMusic: {
    label: 'Diyarbakır Valiliği · Kubilay Dökmetaş, Meclisinde Mail Oldum (TRT Arşiv)',
    url: 'https://www.youtube.com/watch?v=HgfXxD22fi8',
  },
  contentAnalysisThesis: {
    label: 'Çimen Kaçmaz · Diyarbakır Türkülerinin İçerik Analizi, Dicle Üniversitesi yüksek lisans tezi, 2025 · YÖK tez no. 984869 (resmî YÖK PDF)',
    url: 'https://tez.yok.gov.tr/UlusalTezMerkezi/TezGoster?key=CtwiQkYvArAb95Ufpfs_vu8JpKbm4Acq5RCRSEd4sW2q3JwTBmLadVuzTie7r5xL',
  },
  contentAnalysisRecord: {
    label: 'Tezara · Diyarbakır Türkülerinin İçerik Analizi, YÖK tez no. 984869 · katalog künyesi',
    url: 'https://tezara.org/theses/984869',
  },
  kirklarLegendAnalysis: {
    label: 'Çimen Kaçmaz · Diyarbakır Türkülerinin İçerik Analizi (2025), Kırklar Dağı efsanesi ve türkü yorumu, s. 108–109 (PDF s. 118–119)',
    url: 'https://tez.yok.gov.tr/UlusalTezMerkezi/TezGoster?key=CtwiQkYvArAb95Ufpfs_vu8JpKbm4Acq5RCRSEd4sW2q3JwTBmLadVuzTie7r5xL#page=118',
  },
  musicGeographyArticle: {
    label: 'Muhammet Kaçmaz · “Coğrafi Bir Araştırma Konusu Olarak Müzik Coğrafyası”, Coğrafi Bilimler Dergisi, 19(2), 2021, s. 490–511 · DOI: 10.33688/aucbd.875989',
    url: 'https://dergipark.org.tr/tr/pub/aucbd/article/875989',
  },
  turkulerdeCografya: {
    label: 'Abdullah Uğur · “Müzik Coğrafyası: Türkülerdeki Coğrafya”, bilig, sayı 74, 2015, s. 239–260 · Mardin Kapı ve Diyarbakır kapıları, s. 250',
    url: 'https://dergipark.org.tr/tr/pub/bilig/article/267615',
  },
  kirklarFolkloreStudy: {
    label: 'Fevziye Alsaç · “Trajedya Mitinin Kahramanı Suzan/Suzi”, International Journal of Turkish Academic Studies, 2(3), 2021, s. 199–210 · efsane çözümlemesi',
    url: 'https://dergipark.org.tr/tr/download/article-file/2110952#page=2',
  },
  newGateSlopeMusic: {
    label: 'TRT Dinle · Muzaffer Ertürk, Yeni Kapının Yokuşu (resmî katalog)',
    url: 'https://www.trtdinle.com/playlist/bulbulun-kanadi-sari-1855980?id=1610249',
  },
  fourPillaredMinaret: {
    label: 'T.C. Kültür ve Turizm Bakanlığı · Diyarbakır cami ve kiliseleri · Şeyh Mutahhar / Dört Ayaklı Minare',
    url: 'https://diyarbakir.ktb.gov.tr/tr-56901/cami-ve-kiliseler.html',
  },
  hamravatRegistration: {
    label: 'Diyarbakır Kültür Varlıklarını Koruma Bölge Kurulu · Hamravat Su Kanalı Kalıntısı tescil kararı 10658, 25.07.2024, s. 1',
    url: 'https://korumakurullari.ktb.gov.tr/Eklenti/126083%2C10658-diyarbakir-ili-baglar-ilcesi--hashavar-su-kanalip-.pdf?0=#page=1',
  },
  hamravatAcademic: {
    label: 'Yıldırım, Al ve Karadoğan · Diyarbakır kentinin kuruluş yerinde su faktörü ve Hamravat su kaynakları, Les dossiers de l’IFEA, 2026',
    url: 'https://acikerisim.dicle.edu.tr/items/81c3b69a-4e51-4f43-bdb5-afca0eb82941',
  },
  oldBaglarStudy: {
    label: 'KSÜ Mühendislik Bilimleri Dergisi · Diyarbakır Eski Bağlar bölgesindeki yapı stokunun yapısal olarak değerlendirilmesi, 29(2), 2026',
    url: 'https://jes.ksu.edu.tr/en/pub/article/1827376',
  },
  benuseneMusic: {
    label: 'Amazon Music · Bedri Ayseli, İbrahim Macit ve Şair M. Kadri Göral · Diyarbakır Türküleri albümü · Aşanlar Müzik',
    url: 'https://music.amazon.com/tracks/B06Y37H8KW',
  },
  ogulHevselMusic: {
    label: 'TRT Dinle · Diyarbakır Türküleri resmî kataloğu; “Aydıl Aydıl Dilim Yâr” Kubilay Dökmetaş icrası (başlık varyantı; Ayşe Şan tez kaydıyla aynı icra değildir)',
    url: 'https://www.trtdinle.com/playlist/bulbulun-kanadi-sari-1855980?id=1610162',
  },
  seyrantepeSong: {
    label: 'Diyarbakır Türkülerinin İçerik Analizi · Seyrantepe Bağlıktır, s. 93–94 ve 120',
    url: 'https://tezara.org/theses/984869',
  },
  seyrantepeMusic: {
    label: 'TRT Dinle · Şeyhmus Esenkuş, Seyrantepe Bağlıktır (resmî katalog)',
    url: 'https://www.trtdinle.com/playlist/bulbulun-kanadi-sari-1855980',
  },
  diyarbekirKuceleriSong: {
    label: 'Repertükül · Diyarbekir Küçeleri, TRT repertuvar no. 3732',
    url: 'https://www.repertukul.com/DIYARBEKIR-KUCELERI-3732',
  },
  diyarbekirKuceleriMusic: {
    label: 'TRT Diyarbakır Mahallî İcra Topluluğu · Diyarbekir Küçeleri (TRT GAP kaydı)',
    url: 'https://www.youtube.com/watch?v=BUdEdweBZok',
  },
  ogulHevselVideo: {
    label: 'Diyarbakır Valiliği · Kubilay Dökmetaş, Ay Dıl Ay Dıl Dilim Yâr (TRT Arşiv kaydı; Oğul Bugün Duman Almış Hevseli varyantı)',
    url: 'https://www.youtube.com/watch?v=uqQDH5nC8Uw',
  },
  trtDiyarbakirPlaylist: {
    label: 'TRT Dinle · Diyarbakır türküleri resmî katalog seçkisi',
    url: 'https://www.trtdinle.com/playlist/bulbulun-kanadi-sari-1855980',
  },
  trtEveDonusPlaylist: {
    label: 'TRT Dinle · Erol Köker, Biner Paytona Gider Seyrana',
    url: 'https://www.trtdinle.com/playlist/eve-donus-vakti-1990270',
  },
  benusenSong: {
    label: 'Repertükül · Benüsen’e Gideyim, TRT repertuvar no. 327',
    url: 'https://www.repertukul.com/BENUSEN-E-GIDEYIM-327',
  },
  benusenPortal: {
    label: 'Diyarbakır Kent ve Tanıtım Portalı · Ulu Beden (Ben û Sen) Burcu',
    url: 'https://diyarbakir.org.tr/mekan/ulu-beden-burcu-ben-u-sen-burcu/',
  },
  benusenLegend: {
    label: 'Dicle Akademi Dergisi · Yıldırım ve Öner, Artuklular Döneminde Diyarbakır (2026), s. 98',
    url: 'https://dergipark.org.tr/tr/download/article-file/5962466',
  },
  benusenPhoto: {
    label: 'Wikimedia Commons · Evli Beden Burcu fotoğrafı, Dosseman, CC BY-SA 4.0',
    url: 'https://commons.wikimedia.org/wiki/File:Diyarbak%C4%B1r_Evli_Beden_Burcu_in_2024_7233.jpg',
  },
  hevselFolklore: {
    label: 'T.C. Tarım ve Orman Bakanlığı, Diyarbakır Tarım Dergisi · Hevsel’de Nergizleme ve Haramsu anlatıları, 2021',
    url: 'https://diyarbakir.tarimorman.gov.tr/Belgeler/Diyarbak%C4%B1rda%20Tar%C4%B1m%20Dergisi/EYL%C3%9CL-ARALIK-2021-36.SAYI.pdf#page=43',
  },
  suriciUrbanHistory: {
    label: 'UNESCO Dünya Mirası Merkezi · Diyarbakır tarihî suriçi ve kültürel peyzajı',
    url: 'https://whc.unesco.org/en/list/1488/',
  },
  newGateHancepekThesis: {
    label: 'Onur Küçükuncular · Diyarbakır Müzik Kültürü ve Celal Güzelses’in T.R.T. Repertuvarındaki Eserlerine Yönelik Tespitler · İnönü Üniversitesi, 2019 · Nota Örneği 30, s. 146 (PDF s. 158)',
    url: 'https://abakus.inonu.edu.tr/bitstreams/a99d7ebc-3dfc-456e-92bc-5f180a6df85e/download#page=158',
  },
  newGateHancepekThesisRecord: {
    label: 'Tezara · Onur Küçükuncular’ın tez künyesi ve özeti · tez no. 551776',
    url: 'https://tezara.org/theses/551776',
  },
  ogulHevselThesis: {
    label: 'Diyarbakır Türkülerinin İçerik Analizi · Oğul Bugün Duman Almış Hevseli, s. 82 (PDF s. 92)',
    url: 'https://tezara.org/theses/984869',
  },
  hangiBagThesis: {
    label: 'Diyarbakır Türkülerinin İçerik Analizi · Hangi Bağın Bağbanısan, s. 37–38 (PDF s. 47–48)',
    url: 'https://tezara.org/theses/984869',
  },
  hangiBagRecord: {
    label: 'Repertükül · Hangi Bağın Bağbanısan Gülüsen · TRT repertuvar no. 2846 · Diyarbakır · kaynak kişi Ramazan Şenses',
    url: 'https://www.repertukul.com/HANGI-BAGIN-BAGBANISAN-GULUSEN-2846',
  },
  makaramThesis: {
    label: 'Diyarbakır Türkülerinin İçerik Analizi · Makaram Sarı Bağlar, s. 44 (PDF s. 54)',
    url: 'https://tezara.org/theses/984869',
  },
  hangiBagAudio: {
    label: 'Gökhan Taş · Hangi Bağın Bağbanısan · sanatçının resmî kanalı, LiBeRecords yayını',
    url: 'https://www.youtube.com/watch?v=qWZvIE76ytA',
  },
  makaramAudio: {
    label: 'Amazon Music · Hasan Yıldırım, Makaram Sarı Bağlar · Bu Şehrin Geceleri · Avrupa Müzik Yapım',
    url: 'https://music.amazon.com/tracks/B01C30TWOY',
  },
  madenThesis: {
    label: 'Diyarbakır Türkülerinin İçerik Analizi · Maden Dağı Dumandır, s. 80 ve 109 (PDF s. 90 ve 119)',
    url: 'https://tezara.org/theses/984869',
  },
  bahcadaSong: {
    label: 'Repertükül · Bahçada Yeşil Çınar, TRT repertuvar no. 1769',
    url: 'https://www.repertukul.com/BAHCADA-YESIL-CINAR-1769',
  },
  ayvandaSong: {
    label: 'Repertükül · Ayvanda Yatan Oğlan, TRT repertuvar no. 2175',
    url: 'https://www.repertukul.com/AYVANDA-YATAN-OGLAN-2175',
  },
  benusenThesis: {
    label: 'Diyarbakır Türkülerinin İçerik Analizi · Çimen Kaçmaz (2025), s. 30–31 (basılı s. 20–21)',
    url: 'https://tezara.org/theses/984869',
  },
  bahcadaThesis: {
    label: 'Diyarbakır Türkülerinin İçerik Analizi · Çimen Kaçmaz (2025), s. 25–26 (basılı s. 15–16)',
    url: 'https://tezara.org/theses/984869',
  },
  ayvandaThesis: {
    label: 'Diyarbakır Türkülerinin İçerik Analizi · Çimen Kaçmaz (2025), s. 24–25 (basılı s. 14–15)',
    url: 'https://tezara.org/theses/984869',
  },
  paytonaThesis: {
    label: 'Diyarbakır Türkülerinin İçerik Analizi · Çimen Kaçmaz (2025), s. 32 (basılı s. 22)',
    url: 'https://tezara.org/theses/984869',
  },
} satisfies Record<string, LinkSource>;

const photo = (src: string, alt: string, author: string, license: string, sourceUrl: string, note?: string, mediaType: PhotoCredit['mediaType'] = 'photo', date?: string): PhotoCredit => ({
  src,
  alt,
  author,
  license,
  licenseUrl: license === 'CC BY 2.0' ? 'https://creativecommons.org/licenses/by/2.0/'
    : license === 'CC BY 3.0 PL' ? 'https://creativecommons.org/licenses/by/3.0/pl/'
      : license === 'CC BY 3.0' ? 'https://creativecommons.org/licenses/by/3.0/'
        : license === 'CC BY-SA 3.0' ? 'https://creativecommons.org/licenses/by-sa/3.0/'
          : license === 'CC BY-SA 4.0' ? 'https://creativecommons.org/licenses/by-sa/4.0/'
          : license === 'CC BY 4.0' ? 'https://creativecommons.org/licenses/by/4.0/'
          : license === 'Public domain' ? 'https://commons.wikimedia.org/wiki/Commons:Licensing'
              : undefined,
  sourceUrl,
  note,
  mediaType,
  date,
  accessDate: '2026-12-28',
});

const osmCoordinate = (point: [number, number], feature?: { type: 'node' | 'way' | 'relation'; id: number }): LinkSource => ({
  label: feature ? `OpenStreetMap · ${feature.type} ${feature.id} konum verisi` : `OpenStreetMap · ${point[0].toFixed(5)}, ${point[1].toFixed(5)} atlas işareti`,
  url: feature
    ? `https://www.openstreetmap.org/${feature.type}/${feature.id}`
    : `https://www.openstreetmap.org/?mlat=${point[0]}&mlon=${point[1]}#map=17/${point[0]}/${point[1]}`,
});

const allPlaces: Place[] = [
  {
    id: 'mardin-kapi',
    name: 'Mardin Kapı',
    shortName: 'Mardin Kapı',
    district: 'Sur · Suriçi',
    coordinates: [37.9062298, 40.2356814],
    coordinateSource: { label: 'OpenStreetMap · Mardin Kapı', url: 'https://www.openstreetmap.org/node/10704280655' },
    coordinateNote: 'Harita işareti Mardin Kapı’nın konumunu gösterir.',
    category: 'KUL',
    tags: ['sur kapısı', 'türkü belleği', 'Suriçi'],
    summary: 'Diyarbakır surlarının güney kapısı; Türkçe ve Süryanice varyantlarıyla aktarılan bir türkü adında yaşar.',
    story: {
      heading: 'Bir kapı, birden çok ses',
      body: 'Mardin Kapı, tarihî Suriçi’ni güney yönündeki yollara bağlayan sur kapılarından biridir. Surların kapıları kente giriş çıkışın yanında çarşıya, bahçelere ve şehir dışındaki yollara geçişi sağlardı. Abdullah Uğur’un müzik coğrafyası incelemesi, Mardin Kapı Şen Olur türküsünde kapı dibindeki değirmen, Urfa Kapı çevresindeki bağlar ve Yeni Kapı çevresindeki bahçeler üzerinden eski kentteki arazi kullanımına dikkat çeker. Kapı ile yanındaki burç ve duvar parçaları, Diyarbakır Kalesi’nin UNESCO Dünya Mirası alanındaki savunma düzeninin bir bölümünü oluşturur.',
      sources: [sources.unesco, sources.walls, sources.turkulerdeCografya],
    },
    folkStory: {
      heading: 'Recep ile Güle’nin sözlü sevda anlatısı',
      body: 'Repertükül’de Vedat Güldoğan’ın Diyarbakır Kültürü kitabından aktarılan anlatıya göre Recep Serttaş, Hançepek’te kunduracılık yapan ve türkü söyleyen bir gençtir. Müşterisinin kızı Güle dükkâna babasının ayakkabısını almaya geldiğinde Recep ona tutulur. Bir süre sonra Güle’nin babasına diktiği kundurayı evlerine götürür; anlatı, Güle ile göz göze gelişini bu sevdanın başlangıcı sayar. Recep derdini yakın arkadaşı Ferhan’a açar ve “Mardin Kapı Şen Olur”u bu karşılıksız sevdanın hatırasına bestelediği aktarılır.\n\nHüsnü İpekçi’nin türküyü Celal Güzelses’e tanıttığı, musiki cemiyetinde ezginin tekrarlarla belleğe geçirildiği söylenir. Güle’nin sevgisine karşılık bulamayan Recep İstanbul’a gider; rahatsızlanınca Diyarbakır’a döner ve burada ölür. Vedat Güldoğan’ın bu anlatıyı 2001’de Ferman ve Hüsnü İpekçi’den derlediği belirtilir.',
    sources: [sources.mardinOralHistory],
    },
    photo: photo(
      '/assets/mardin-kapi-2024-entry.jpg',
      'Mardin Kapı’nın taş söveli giriş açıklığı ve ahşap kapısı, 2024',
      'Dick Osseman (Dosseman)',
      'CC BY-SA 4.0',
      'https://commons.wikimedia.org/wiki/File:Diyarbak%C4%B1r_At_Mardin_Kap%C4%B1_in_2024_7121.jpg',
      'Fotoğrafçı ve çekim konumu Commons kaydında Mardin Kapı olarak belirtilir. Commons’ın 1280 px web sürümü kullanıldı.',
      'photo',
      '2024-10-12',
    ),
    photos: [
      photo('/assets/mardin-kapi-2005.jpg', 'Mardin Kapı’nın dış cephesindeki kemerli geçit ve sur duvarı, 2005', 'Dick Osseman (Dosseman)', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Diyarbak%C4%B1r_Outside_walls_at_Mardin_Kap%C4%B1_2616_in_2005.jpg', 'Fotoğrafçı Commons kaydında Mardin Kapı dış cephesi olarak tanımlanır. Commons’ın 1280 px web sürümü kullanıldı.', 'photo', '2005-09-23'),
      photo('/assets/mardin-kapi-2024-door.jpg', 'Mardin Kapı geçidindeki tarihî ahşap kapının yüzeyi, 2024', 'Dick Osseman (Dosseman)', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Diyarbak%C4%B1r_At_Mardin_Kap%C4%B1_in_2024_7120.jpg', 'Mardin Kapı’da çekilmiş kapı ayrıntısıdır; genel cephe fotoğrafı değildir. Commons’ın 1280 px web sürümü kullanıldı.'),
      photo('https://commons.wikimedia.org/wiki/Special:FilePath/Diyarbak%C4%B1r_At_Mardin_Kap%C4%B1_in_2024_7118.jpg?width=1280', 'Mardin Kapı geçidinin içinden dışarıya bakan 2024 görünümü', 'Dick Osseman (Dosseman)', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Diyarbak%C4%B1r_At_Mardin_Kap%C4%B1_in_2024_7118.jpg', 'Commons açıklaması kareyi kapıya girerken veya geçidin içinde çekilmiş fotoğraflardan biri olarak tanımlar; koordinat Mardin Kapı üzerindedir.', 'photo', '2024-10-12'),
      photo('https://commons.wikimedia.org/wiki/Special:FilePath/Diyarbak%C4%B1r_Outside_walls_South_side_at_Mardin_Kap%C4%B1_in_2025_8669.jpg?width=1280', 'Mardin Kapı’nın güney sur hattındaki geçit ve doğu burcu, 2025', 'Dick Osseman (Dosseman)', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Diyarbak%C4%B1r_Outside_walls_South_side_at_Mardin_Kap%C4%B1_in_2025_8669.jpg', 'Commons kaydı kareyi Mardin Kapı’nın güney dış surlarında konumlandırır; anlatımı geçidi ve doğusundaki burçtaki yazı/figürleri belirtir. Fotoğraf 16 Ekim 2025 tarihli; özgün kadraj korunur.', 'photo', '2025-10-16'),

    ],
  },
  {
    id: 'ben-u-sen',
    name: 'Ben û Sen · Ulu Beden Burcu',
    shortName: 'Ben û Sen',
    district: 'Sur · güneybatı surları',
    coordinates: [37.90668, 40.22653],
    coordinateSource: osmCoordinate([37.90668, 40.22653], { type: 'node', id: 6573290922 }),
    coordinateNote: 'İşaret Ulu Beden/Evli Beden Burcunun konumudur. Benüsen türküsündeki mesire alanı daha geniştir; burç pini olayın veya gezinti rotasının kesin noktası değildir.',
    category: 'KUL',
    tags: ['Artuklu', 'Ulu Beden', 'Evli Beden', 'surlar'],
    summary: '1208–1209 tarihli kitabesi ve taş bezemeleriyle Diyarbakır surlarının güneybatısındaki önemli Artuklu burcu.',
    story: {
      heading: 'Kitabesiyle tarihlenen Artuklu burcu',
      body: 'Ulu Beden Burcu, surların güneybatı hattında yükselen silindirik planlı bir Artuklu burcudur. Kitabeye dayalı araştırma, yapımın Nureddin Muhammed döneminde başladığını, II. Sökmen zamanında sürdüğünü ve Melik Salih Mahmud döneminde tamamlandığını; kitabede 1208–1209 tarihinin bulunduğunu aktarır. Diyarbakır Kent Portalı kitabede hükümdar Melik Salih ile mimar Caferoğlu İbrahim adlarının yer aldığını belirtir.\n\nBurcun cephe kuşağında çift başlı kartal ve kanatlı aslan gibi iktidar ve kuvvet simgeleri, ayrıca yazı kuşağı ve taş bezemeler bulunur. Ulu Beden, Evli Beden ve bazı kaynaklarda Ben û Sen adlarıyla anılır. “Ben û Sen’e Gideyim” türküsü mesire alanını ve gitme arzusunu söze taşır; burcun kendisi ile daha geniş Benüsen gezinti alanı aynı nokta değildir. Kitabe ve mimari yapı tarihî kayıttır; Ben û Sen adını açıklayan usta-kalfa öyküsü ise ayrı bir halk anlatısıdır.',
      sources: [sources.benusenPortal, sources.benusenLegend, sources.walls],
    },
    folkStory: {
      heading: 'Usta ile çırağın Ben û Sen efsanesi',
      body: 'Diyarbakır Kent Portalı’nda aktarılan varyantta bir usta ile kalfa, Yedi Kardeş ve Ulu Beden burçlarını yapıp hangisinin daha güzel olduğunu sınar. Halkın önünde burçları karşılaştırırken usta kalfanın işini üstün görür; ardından surlardan atlar, kalfa da ustasının ardından atlayarak ölür. “Ben mi, sen mi?” diye sorup güzellikte birbirini öne çıkarma sahnesi, yer adının “Ben û Sen” yani “Ben ve Sen” diye açıklanmasına bağlanır. Farklı aktarımlarda anlatının ayrıntıları değişebilir.',
      sources: [sources.benusenPortal],
    },
    photo: photo(
      '/assets/ben-u-sen.jpg',
      'Diyarbakır surlarındaki Ulu Beden (Evli Beden/Ben û Sen) Burcu',
      'Dick Osseman (Dosseman)',
      'CC BY-SA 4.0',
      'https://commons.wikimedia.org/wiki/File:Diyarbak%C4%B1r_Evli_Beden_Burcu_in_2024_7233.jpg',
      'Fotoğraf doğrudan burcu gösterir; Wikimedia Commons künyesi CC BY-SA 4.0 lisansını ve fotoğrafçı bilgisini verir.',
    ),
    photos: [
      photo('/assets/ben-u-sen-02.jpg', 'Ben û Sen (Ulu Beden) Burcu’nun sur hattıyla birlikte panoramik görünümü', 'Dick Osseman (Dosseman)', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Diyarbak%C4%B1r_Evli_Beden_Burcu_in_2024_7238_Panorama.jpg'),
      photo('/assets/ben-u-sen-03.jpg', 'Ulu Beden Burcu’nun taş örgüsünü gösteren yakın açı', 'Dick Osseman (Dosseman)', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Diyarbak%C4%B1r_Evli_Beden_Burcu_in_2024_7243b.jpg'),
      photo('https://commons.wikimedia.org/wiki/Special:FilePath/Diyarbak%C4%B1r_Evli_Beden_Burcu_in_2024_7235.jpg?width=1280', 'Ulu Beden Burcu çevresindeki sur dışı peyzaj düzenlemesi ve restore edilen burçlar, 2024', 'Dick Osseman (Dosseman)', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Diyarbak%C4%B1r_Evli_Beden_Burcu_in_2024_7235.jpg', 'Commons açıklaması sur dışındaki çevre düzenlemesini ve restore edilen burçları anlatır; GPS noktası Ulu Beden Burcu’nun yaklaşık 0,5 km güneydoğusundadır. Bu kare yakın plan anıt fotoğrafı değil, burcun çevre peyzajına bağlam veren bir görünümüdür.', 'photo', '2024-10-13'),
    ],
  },
  {
    id: 'ulu-cami',
    name: 'Diyarbakır Ulu Cami',
    shortName: 'Ulu Cami',
    district: 'Sur · Suriçi',
    coordinates: [37.91222, 40.23583],
    coordinateSource: osmCoordinate([37.91222, 40.23583]),
    coordinateNote: 'Cami konumunun atlas işareti. Ziyaret saatlerini gitmeden önce güncel kaynaktan doğrulayın.',
    category: 'KUL',
    tags: ['dinî miras', 'bazalt', 'Suriçi'],
    summary: 'Açık avlusu ve bazalt mimarisiyle tarihî merkezin en önemli ibadet yapılarından biri.',
    story: {
      heading: 'Suriçi’nin ortak avlusu',
      body: 'Diyarbakır Ulu Cami’nin bulunduğu yerde, 639’daki fetihten sonra kentin büyük kilisesinin camiye dönüştürüldüğü Kültür Portalı envanterinde aktarılır. Yapının ilk inşa evrelerinin kesin tarihi konusunda kaynaklar farklı değerlendirmeler yapar; bilinen kitabeler, 1091’den başlayarak Selçuklu, İnaloğlu ve sonraki dönemlerdeki onarımları ve eklemeleri kaydeder. Bu yüzden bugünkü camiyi tek bir hükümdarın tek seferde yaptığı bir yapı olarak anlatmak eksik kalır.\n\nAçık avlu çevresinde Hanefî ve Şafiî bölümleri, maksureler ve medrese yapıları yer alır. Avlu cephelerindeki yazıtlar, bezemeler ve devşirme taşlar yapının yüzyıllar boyunca kullanılıp onarılmasının izlerini taşır. Cami, Suriçi’nin ibadet alanı olmasının yanı sıra kamusal yaşamını çevresindeki medrese ve çarşı dokusuyla paylaşır. İncelenen repertuvar ve proje kaynaklarında bu yapıyı adıyla anan doğrulanmış bir türkü bağı bulunmadığından, burada başka bir eseri zorla ilişkilendirmiyoruz.',
      sources: [sources.ulu, { label: 'Kültür Portalı · Ulu Cami kültür envanteri', url: 'https://www.kulturportali.gov.tr/turkiye/diyarbakir/kulturenvanteri/ulu-camii877532' }],
    },
    photo: photo(
      '/assets/ulu-cami.jpg',
      'Diyarbakır Ulu Cami’nin bazalt taşlı dış görünüşü',
      'Chansey',
      'CC BY-SA 4.0',
      'https://commons.wikimedia.org/wiki/File:Diyarbak%C4%B1r_Ulu_Cami_genel.jpg',
    ),
    photos: [photo('/assets/ulu-cami-02.jpg', 'Ulu Cami’nin avluya bakan doğu cephesi', 'Chansey', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Diyarbak%C4%B1r_Ulu_Cami_%C4%B0%C3%A73.jpg')],
  },
  {
    id: 'yeni-kapi',
    name: 'Yeni Kapı · Su Kapısı ve Doğu Surları',
    shortName: 'Yeni Kapı',
    district: 'Sur · doğu surları',
    coordinates: [37.910286, 40.241361],
    coordinateSource: { label: 'Diyarbakır Kent ve Tanıtım Portalı · Yeni Kapı', url: 'https://diyarbakir.org.tr/mekan/yeni-kapi/' },
    coordinateNote: 'Harita işareti Yeni Kapı’nın konumunu gösterir.',
    category: 'BES',
    tags: ['sur kapısı', 'doğu surları', 'kent geçidi'],
    summary: 'Dicle’ye açılan tarihî kapı ve ona bağlanan doğu surları; adı iki Diyarbakır türküsünde geçer.',
    story: {
      heading: 'Dicle’ye açılan geçit',
      body: 'Yeni Kapı, Diyarbakır surlarının Dicle’ye bakan doğu kapısıdır; Dicle Kapısı ve Su Kapısı adlarıyla da anılır. Diyarbakır Kent ve Tanıtım Portalı kapıyı basık kemerli tek girişli bir geçit olarak tanımlar, yapımını 1240–1241 yıllarına tarihler ve Ulu Cami’deki bir kitabede “Su Kapısı” adıyla geçtiğini aktarır. Bu, çevredeki doğu surlarıyla beraber kenti nehir ve Hevsel yönüne bağlayan tarihî eşiktir.\n\n“Yeni Kapıda Atlılar”, “Yeni Kapı Hançepek” ve “Yeni Kapının Yokuşu” repertuvar eserleri bu durağa bağlanır. İlk iki eserin başlığında Yeni Kapı adı açıkça geçer; üçüncü eser de Yeni Kapı yokuşunu adlandırır. İlişkili türkü kartları ve kaynakları aşağıda gösterilir. Galerideki 2005 fotoğrafı doğu sur hattı dizisindendir; kaynak kapı açıklığını bu karede tanımlamadığı için görsel kapının kendisi olarak sunulmaz.',
      sources: [sources.newGateHistory, sources.unesco, sources.newGate],
    },
    visualReference: {
      label: 'Wikimedia Commons · Yeni Kapı doğu sur hattı fotoğraf dizisi (kapı açıklığı kesin değil)',
      url: sources.newGate.url,
    },
    photo: photo(
      'https://commons.wikimedia.org/wiki/Special:FilePath/Diyarbak%C4%B1r_Outside_walls_East_side_2637_in_2005.jpg?width=1280',
      'Yeni Kapı yönündeki doğu sur hattından bir görünüm; kaynak bu karede belirli kapı açıklığını ayırt etmiyor',
      'Dick Osseman (Dosseman)',
      'CC BY-SA 4.0',
      'https://commons.wikimedia.org/wiki/File:Diyarbak%C4%B1r_Outside_walls_East_side_2637_in_2005.jpg',
      'Kaynak, fotoğrafı Keçi Burcu’ndan doğuya ve kuzeye yürüyüş sırasında çekilen doğu surları dizisine yerleştiriyor; Commons dosyası Yeni Kapı kategorisinde. Görseli kapının kendisi diye tanımlamıyoruz.',
      'photo',
      '2005-09-23',
    ),
    photos: [photo(
      'https://commons.wikimedia.org/wiki/Special:FilePath/Diyarb%C4%B1r_Outside_walls_East_side_2638_in_2005.jpg?width=1280',
      'Yeni Kapı çevresindeki doğu dış surlarının ikinci görünümü, 2005',
      'Dick Osseman (Dosseman)',
      'CC BY-SA 4.0',
      'https://commons.wikimedia.org/wiki/File:Diyarb%C4%B1r_Outside_walls_East_side_2638_in_2005.jpg',
      'Commons dosyası doğu surlarında Keçi Burcu’ndan kuzeye yürüyüş serisindendir ve Yeni Kapı kategorisindedir. Kaynak kareyi kapı açıklığı olarak doğrulamaz; bu nedenle görsel sur hattı diye etiketlenir.',
      'photo',
      '2005-09-23',
    ),
    photo(
      'https://mucadelegazetesicomtr.teimg.com/mucadelegazetesi-com-tr/uploads/2025/07/diyarbakir-surlarinin-yenikapi.jpg',
      'Mücadele’nin 2025 haberinde yayımlanan Yeni Kapı geçidi; iki yandaki bazalt sur duvarı',
      'Mücadele Gazetesi · fotoğrafçı belirtilmemiş',
      'Yayıncıda lisans bilgisi belirtilmemiş',
      'https://www.mucadelegazetesi.com.tr/diyarbakir-surlarinin-yenikapisi-manzarasiyla-buyuluyor',
      'Mücadele sayfası bu kareyi “Yenikapı / Diyarbakır Surları” alt yazısıyla yayımlar; haber, yürüyerek geçilen Yeni Kapı’yı ve Dicle-Hevsel yönünü anlatır. Fotoğrafçı ve çekim günü kaynakta verilmemiştir; 1 Temmuz 2025 sayfa yayın tarihidir.',
      'photo',
    ),
    photo(
      'https://mucadelegazetesicomtr.teimg.com/mucadelegazetesi-com-tr/uploads/2025/07/yenikapinin-eski-fotografi.jpg',
      'Mücadele haberinde “Yeni Kapı’nın eski fotoğrafı” diye tanımlanan tarihî görünüm',
      'Mücadele Gazetesi · özgün fotoğrafçı belirtilmemiş',
      'Yayıncıda lisans bilgisi belirtilmemiş',
      'https://www.mucadelegazetesi.com.tr/diyarbakir-surlarinin-yenikapisi-manzarasiyla-buyuluyor',
      'Görsel kaynağı, Mücadele’nin Yeni Kapı haberinde “Yenikapı’nın eski fotoğrafı” alt başlığı altında sunuluyor. Özgün çekim tarihi ve fotoğrafçı belirlenmemiş; kaynak sayfa yalnızca haber tarihini (1 Temmuz 2025) veriyor.',
      'photo',
    ),

    ],
  },
  {
    id: 'surici-sokaklari',
    name: 'Suriçi Sokakları · Hançepek',
    shortName: 'Suriçi Sokakları',
    district: 'Sur · tarihî merkez',
    coordinates: [37.9124, 40.2358],
    coordinateSource: osmCoordinate([37.9124, 40.2358]),
    coordinateNote: 'Suriçi sokak ağı tek bir nokta değildir; iğne temsili bir merkez odağı gösterir. Fotoğraflar farklı Suriçi sokaklarından örneklerdir.',
    category: 'KUL',
    tags: ['tarihî kent dokusu', 'Suriçi', 'Hançepek'],
    summary: '“Diyarbekir Küçeleri”nde adı yaşayan, sur içindeki tarihî mahalle ve sokak dokusu.',
    story: {
      heading: 'Surların içinde oluşan kent dokusu',
      body: 'Suriçi, Diyarbakır’ın tarihî surlarının çevrelediği eski kent alanıdır. Sokaklar, mahalleler, avlulu evler, ibadet yapıları ve çarşılar aynı yoğun dokuda birbirine açılır; Hançepek de bu tarihî merkezle anılan mahalle adlarından biridir. UNESCO’nun kayıt ettiği Diyarbakır Kalesi ve Hevsel Bahçeleri kültürel peyzajı, sur içindeki yerleşim ile Dicle vadisi arasındaki tarihî ilişkiyi birlikte ele alır. “Diyarbekir Küçeleri” adı şehir sokaklarını türkü belleğine taşır. Harita işareti Suriçi’nin temsilî merkezini, fotoğraflar ise farklı sokak görünümlerini gösterir.',
      sources: [sources.suriciUrbanHistory, sources.diyarbekirKuceleriSong],
    },
    folkStory: {
      heading: 'Haramsu’dan atlama geleneği',
      body: 'Tarım ve Orman Bakanlığının Diyarbakır Tarım Dergisi, Mardin Kapı ile Urfa Kapı arasındaki sur çevresinde anlatılan Haramsu geleneğini kaydeder: özellikle çarşamba günleri kadın ve genç kızların su kanalından atlayıp dilek dilediği aktarılır. Dergide bu gelenekle ilişkili yerel bir ezgi de kaydedilmiştir. Anlatı, Suriçi’nin sur kenarındaki sözlü ve gündelik kültürünü yansıtır.',
      sources: [sources.hevselFolklore],
    },
    photo: photo(
      '/assets/surici-sokak-01.jpg',
      'Diyarbakır Suriçi’nde gündelik hayatın sürdüğü taş döşeli dar sokak',
      'Dick Osseman (Dosseman)',
      'CC BY-SA 4.0',
      'https://commons.wikimedia.org/wiki/File:Diyarbak%C4%B1r_Street_scene_in_Sur_0037_in_2007.jpg',
      '2007 tarihli Suriçi sokak sahnesi; Hançepek veya başka belirli bir sokak olarak tanımlanmıyor. Commons dosyasından web için 1280 px sürüm kullanıldı; yalnızca yeniden boyutlandırıldı.',
    ),
    photos: [
      photo('/assets/surici-sokak-02.jpg', 'Suriçi’nde taş döşeli dar sokak ve eski kent dokusu', 'Dick Osseman (Dosseman)', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Diyarbak%C4%B1r_Street_scene_in_Sur_2739_in_2005.jpg', '2005 tarihli Suriçi sokak görünümü. Commons dosyasından web için 1280 px sürüm kullanıldı; yalnızca yeniden boyutlandırıldı.'),
      photo('/assets/surici-sokak-03.jpg', 'Suriçi’nde akşam ışığında taş döşeli sokak, 2025', 'Dick Osseman (Dosseman)', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Diyarbak%C4%B1r_Street_scene_in_Sur_in_2025_1538.jpg', '2025 tarihli sokak görünümü; belirli bir tarihî olay noktası olarak tanımlanmıyor. Commons dosyasından web için 1280 px sürüm kullanıldı; yalnızca yeniden boyutlandırıldı.'),
      photo('https://commons.wikimedia.org/wiki/Special:FilePath/Diyarbak%C4%B1r_Street_scene_in_Sur_in_2025_1535.jpg?width=1280', 'Suriçi’nde akşam yürüyüşü sırasında kaydedilmiş taş döşeli sokak ve sıcak ışıklar, 2025', 'Dick Osseman (Dosseman)', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Diyarbak%C4%B1r_Street_scene_in_Sur_in_2025_1535.jpg', 'Commons kaydı bu akşam sokak karesini 17 Ekim 2025 tarihli ve Suriçi koordinatlı olarak verir. Belirli bir tarihî yapı veya olay noktası iddiası taşımaz.', 'photo', '2025-10-17'),
      photo('https://commons.wikimedia.org/wiki/Special:FilePath/Diyarbak%C4%B1r_Street_scene_in_Sur_in_2025_1503.jpg?width=1280', 'Suriçi’nde akşam ışığında taş döşeli sokak ve kediler, 2025', 'Dick Osseman (Dosseman)', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Diyarbak%C4%B1r_Street_scene_in_Sur_in_2025_1503.jpg', 'Commons açıklaması akşam yürüyüşündeki taş döşeli sokak, ışık ve kedilerden söz eder; çekim noktası Suriçi’ndedir. Bu genel Suriçi görünümüdür, Hançepek’e özgü olduğu iddia edilmez.', 'photo', '2025-10-16'),

    ],
  },
  {
    id: 'surlar',
    name: 'Diyarbakır Surları',
    shortName: 'Surlar',
    district: 'Sur · tarihî kent çevresi',
    coordinates: [37.9140, 40.2300],
    coordinateSource: osmCoordinate([37.9140, 40.2300]),
    coordinateNote: 'Surlar bir çizgi ve alan bütünüdür; haritadaki işaret temsilî bir atlas odağıdır.',
    category: 'BES',
    tags: ['UNESCO', 'kent savunması', 'kapılar ve burçlar'],
    summary: 'Burçları, kapıları ve yazıtlarıyla tarihî kenti çevreleyen bazalt savunma yapısı.',
    story: {
      heading: 'Kenti çevreleyen bazalt çizgi',
      body: 'Diyarbakır surları, kentin bazalt platosundaki tarihî merkezini çevreleyen uzun bir savunma hattıdır. UNESCO alan tanımında surların yaklaşık 5,8 kilometrelik çevresi; burçlar, kapılar ve farklı dönemlere ait yazıtlarla birlikte ele alınır. İçkale bu savunma sisteminin kuzeydoğudaki çekirdeğidir. Duvarların dışındaki Dicle Vadisi, Hevsel Bahçeleri ve On Gözlü Köprü de aynı kültürel peyzajın parçasıdır.\n\nBu bütün, kenti sadece bir kale duvarı olarak değil; geçitleri, gözetleme noktaları, yamaçları ve suyla ilişkisi olan yaşayan bir yerleşim olarak okumayı sağlar. Surlar boyunca her bölüm aynı tarihte yapılmış değildir; farklı dönemlerde eklenmiş, onarılmış veya yeniden kullanılmış izler taşır. Haritadaki işaret bu nedenle tek bir burcu değil, sur hattının yaklaşık odağını gösterir.',
      sources: [sources.unesco, sources.walls, sources.ministryHeritage],
    },
    photo: photo(
      '/assets/surlar-cami-panorama.jpg',
      'Diyarbakır Suriçi’nde sur kalıntıları ve caminin kent silueti',
      'H.H.ALMAS',
      'CC BY-SA 4.0',
      'https://commons.wikimedia.org/wiki/File:Diyarbak%C4%B1r_Surlar%C4%B1_ve_Cami.jpg',
      '2018 tarihli görünüm; fotoğraf web için yeniden boyutlandırıldı.',
    ),
    photos: [
      photo('/assets/diyarbakir-surlari.jpg', 'Diyarbakır surlarının bazalt taş örgüsü', 'Roni Bayram', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Diyarbakir_Surlari.jpg'),
      photo('/assets/surlar-02.jpg', 'Diyarbakır surlarının şehir içinden görünen bir bölümü', 'Hedda Gabler (Commons kullanıcı adı)', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Diyarbakir_city_walls_2008.jpg'),
    ],
  },
  {
    id: 'hevsel',
    name: 'Hevsel Bahçeleri',
    shortName: 'Hevsel',
    district: 'Sur · Dicle Vadisi',
    coordinates: [37.8991663, 40.2414894],
    coordinateSource: { label: 'Diyarbakır Kent ve Tanıtım Portalı · Hevsel Bahçeleri', url: 'https://diyarbakir.org.tr/mekan/hevsel-bahceleri/' },
    coordinateNote: 'Geniş bir kültürel peyzajın yaklaşık merkez işaretidir; bahçe sınırı veya belirli bir olay noktası değildir.',
    category: 'DOG',
    tags: ['kültürel peyzaj', 'tarım', 'Dicle'],
    summary: 'Surlar ile Dicle arasında uzanan, kent yaşamı ve nehir ekolojisiyle birlikte şekillenen tarihî bahçeler.',
    story: {
      heading: 'Kentle nehir arasındaki yeşil bağ',
      body: 'Hevsel Bahçeleri, surların aşağısından Dicle kıyısına uzanan geniş bir üretim ve sulama peyzajıdır. UNESCO, kentin konumu ile uzun tarihini Dicle’ye yakınlığıyla birlikte değerlendirir; Hevsel’i de surlarla nehir arasında kalan alanın temel unsurlarından biri sayar. Bu bahçeler kentin gündelik hayatına gıda, suya erişim ve tarımsal çalışma üzerinden bağlanmış; nehir kıyısı boyunca doğal yaşam alanlarıyla birlikte biçimlenmiştir.\n\nHevsel, tek bir tarihte kurulmuş yapıdan çok, bahçeler, su yolları ve tarım yoluyla değişen kültürel peyzajdır. UNESCO Dünya Mirası kaydı surlar ve bahçeleri Dicle vadisiyle birlikte okunması gereken bir bütün olarak tanımlar. “Oğul Bugün Duman Almış Hevseli” türküsü bahçelerin adını doğrudan sözlerine taşır.',
      sources: [sources.unesco, sources.ministryHeritage],
    },
    folkStory: {
      heading: 'Hevsel’in Nergizleme anlatısı',
      body: 'Diyarbakır Tarım Dergisi’nde aktarılan yerel anlatıda, Hevsel’de çalışan bahçıvan kadınlardan Nergis’in adı ve yaşamı zamanla nergis çiçeğiyle ilişkilendirilir. Anlatı, bahçelerdeki üretim emeğini ve mevsimlik yemek kültürünü de hatırlatarak Nergizleme adıyla anılan yemeğin kökenini Nergis’in hikâyesine bağlar.\n\nTürkü hikâyesi ayrı bir anlatı taşır: “Oğul Bugün Duman Almış Hevseli”nde Hevsel adı, dumanlı bahçe görünüşü ve ayrılık duygusuyla birleşir.',
      sources: [sources.hevselFolklore, sources.ogulHevselThesis],
    },
    photo: photo(
      '/assets/hevsel-02.jpg',
      'Dicle ile sulanan Hevsel Bahçeleri’nin geniş görünümü',
      'Cemallamec',
      'CC BY-SA 3.0',
      'https://commons.wikimedia.org/wiki/File:Hevsel_Bah%C3%A7eleri.jpg',
    ),
    photos: [
      photo('https://commons.wikimedia.org/wiki/Special:FilePath/Bax%C3%A7ey%C3%AAn_Hewsel%C3%AA_Amed_2010.JPG?width=1280', 'Hevsel Bahçeleri’nin 2010 tarihli geniş peyzaj görünümü', 'MikaelF', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Bax%C3%A7ey%C3%AAn_Hewsel%C3%AA_Amed_2010.JPG', 'Commons açıklaması “Baxçeyên Hewselê, Amed, 2010” der; fotoğrafçı kendi çekimi olarak paylaşmış, CC BY-SA 3.0 lisansı vermiştir.', 'photo', '2010'),
      photo('/assets/on-gozlu-dehderi.jpg', 'Hevsel Bahçeleri ile On Gözlü Köprü’nün Dicle vadisindeki telefoto görünümü, 2011', 'Dûrzan cîrano', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Dehder%C3%AE.jpg', 'Commons açıklaması Kürtçe “Hevsel Bahçeleri ve On Gözlü Köprü” der. Kare nehir, bahçe peyzajı ve köprüyü birlikte gösterir; kamera konumu köprü üzerindedir.', 'photo', '2011-06-23'),
      photo('/assets/hevsel-bahceleri.jpg', 'Hevsel Bahçeleri ve Dicle vadisinin kültürel peyzajı', 'Radosław Botev', 'CC BY 3.0 PL', 'https://commons.wikimedia.org/wiki/File:Hevsel_Gardens,_Diyarbak%C4%B1r_(1).jpg'),
      photo('https://commons.wikimedia.org/wiki/Special:FilePath/Hevsel_Gardens,_Diyarbak%C4%B1r_(2).jpg?width=1280', 'Hevsel Bahçeleri’nin Dicle vadisine bakan başka bir yüksek açıdan görünümü, 2022', 'Radosław Botev · Fundacja Nomos', 'CC BY 3.0 PL', 'https://commons.wikimedia.org/wiki/File:Hevsel_Gardens,_Diyarbak%C4%B1r_(2).jpg', 'Commons sayfası Hevsel Bahçeleri başlığını, 22 Temmuz 2022 tarihini, çekim koordinatını ve Fundacja Nomos’un CC BY 3.0 PL lisansını verir.', 'photo', '2022-07-22'),
      {
        src: 'https://whc.unesco.org/document/136336',
        alt: 'Hevsel Bahçeleri ile Kırklar Tepesi’ni aynı karede gösteren UNESCO dosya fotoğrafı, 2013',
        author: 'Zeynep Sıla Akıncı · Diyarbakır Büyükşehir Belediyesi Alan Yönetim Birimi',
        license: 'UNESCO nomination file · attribution, no derivatives',
        licenseUrl: 'https://whc.unesco.org/en/licenses/13',
        sourceUrl: 'https://whc.unesco.org/en/documents/136336',
        sourceLabel: 'UNESCO · Hevsel Gardens and Kırklar Hill',
        note: 'Bu aynı fotoğraf Kırklar Dağı durağında da yer alır; kaynak başlığı iki peyzajı birlikte tanımlar. Atıf verilir, görsel kırpılmaz veya değiştirilmez.',
        date: '2013-09-16',
        accessDate: '2026-12-28',
        mediaType: 'shared',
      },
      {
        src: 'https://whc.unesco.org/document/136319',
        alt: 'Diyarbakır Kalesi ile Hevsel Bahçeleri’nin geniş panoramik görünümü, 2013',
        author: 'Maco Vargas · Diyarbakır Büyükşehir Belediyesi',
        license: 'UNESCO nomination file · attribution, no derivatives',
        licenseUrl: 'https://whc.unesco.org/en/licenses/13',
        sourceUrl: 'https://whc.unesco.org/en/documents/136319',
        sourceLabel: 'UNESCO · Hevsel Gardens and fortress',
        note: 'UNESCO kaydı fotoğrafı 16 Mayıs 2013 tarihli ve 6144 × 1768 özgün panoramik dosya olarak listeler. Atıf verilir; oranı, kadrajı ve görsel içeriği değiştirilmez.',
        date: '2013-05-16',
        accessDate: '2026-12-28',
        mediaType: 'photo',
      },

    ],
  },
  {
    id: 'on-gozlu',
    name: 'On Gözlü Köprü',
    shortName: 'On Gözlü Köprü',
    district: 'Sur · Dicle Nehri',
    coordinates: [37.887178, 40.228893],
    coordinateSource: osmCoordinate([37.887178, 40.228893], { type: 'way', id: 109232995 }),
    coordinateSources: [
      osmCoordinate([37.887178, 40.228893], { type: 'way', id: 109232995 }),
      sources.onGozluCoordinates,
    ],
    coordinateNote: 'Harita işareti köprünün yaklaşık orta noktasını gösterir. OpenStreetMap köprü geometrisi ile TürkAta kaydı aynı yaklaşık koordinatı verir; kıyı erişimi ve ziyaret koşulları değişebilir.',
    category: 'BES',
    tags: ['köprü', 'Dicle', 'taş mimari'],
    summary: 'Dicle üzerindeki tarihî taş geçit; nehir, sur ve Hevsel peyzajını birbirine bağlar.',
    story: {
      heading: 'Dicle üzerindeki on kemer',
      body: 'On Gözlü Köprü, Dicle’yi aşarak Suriçi’ni güney yakasındaki yollar ve yerleşimlerle birleştiren tarihî geçittir. UNESCO’nun adaylık dosyasında köprünün kitabesinden hareketle yapım tarihi 1064–1065 olarak verilir; yapım, Mervanî hükümdarı Nizâmüddevle Nasr dönemiyle ve mimar Ubeyd adıyla ilişkilendirilir. Diyarbakır Kent Portalı da köprüyü 11. yüzyıl ortasına tarihler. On kemerli taş yapı, nehir seviyesine ve yatağın biçimine uyum sağlayan alçak siluetiyle tanınır.\n\nKöprü, surlardan ve Hevsel’den ayrı düşünülemez: UNESCO’nun kültürel peyzaj tanımında bu üç unsur Dicle Vadisi ile birlikte aynı miras alanını kurar. Bugün görülen köprü çevresi de zamanla değişmiştir; eski fotoğraflar ve yeni görüntüler arasındaki fark, anıtın çevresindeki peyzajın korunmasının önemini gösterir. Suzan Suzi anlatısında köprü, Dicle kıyısındaki trajik sonla birlikte anılır.',
      sources: [sources.bridge, sources.unesco],
    },
    folkStory: {
      heading: 'Suzan Suzi anlatısında Dicle kıyısı',
      body: 'Suzan Suzi rivayetinin yaygın kolunda, çocuk sahibi olamayan varlıklı bir Süryani aile Kırklar Ziyareti’nde adak adar; doğan kız çocuklarına Suzi adı verilir ve aile her yıl onu ziyarete götürür. Suzi büyüdüğünde komşularının oğlu Adil’le birbirine âşık olur. Bir ziyaret sırasında birlikte kaçtıkları, ardından Dicle’de trajik biçimde ayrıldıkları anlatılır. Bazı söyleyişlerde Suzi’nin boğulduğu yer On Gözlü Köprü çevresidir; başka varyantlarda olay Dicle kıyısında geçer. İstanbul Üniversitesi tezinde aktarılan 1947 anlatısında ise Gazi Köşkü’nden Kırklar Dağı’na giden yedi kişilik grup, dönüşte yükselen Dicle sularında On Gözlü Köprü’den nehre düşer.',
      sources: [sources.kirklarThesis, sources.guvenThesis],
    },
    photo: photo(
      '/assets/on-gozlu-dehderi.jpg',
      'Dicle kıyısındaki On Gözlü Köprü’nün kemerlerinin tamamını gösteren geniş görünüm',
      'Dûrzan cîrano',
      'CC BY-SA 3.0',
      'https://commons.wikimedia.org/wiki/File:Dehder%C3%AE.jpg',
      'Fotoğraf künyesi On Gözlü Köprü ve Hevsel Bahçeleri’ni birlikte doğrular. Wikimedia Commons kaydında çekim tarihi 23 Haziran 2011; 1280 × 755 sürümü kullanıldı.',
      'photo',
      '2011-06-23',
    ),
    photos: [
      photo(
        '/assets/on-gozlu-hha-2021.jpg',
        'On Gözlü Köprü’nün on kemerini ve Dicle kıyısındaki yeşil peyzajı birlikte gösteren geniş görünüm',
        'Hasan Hüsnü ALMAS',
        'CC BY-SA 4.0',
        'https://commons.wikimedia.org/wiki/File:On_G%C3%B6zl%C3%BC_K%C3%B6pr%C3%BC.jpg',
        'Wikimedia Commons kaydı köprüyü ve fotoğrafçıyı doğrular. 1600 px web sürümüne yeniden boyutlandırıldı; değişiklik CC BY-SA 4.0 koşullarıyla paylaşılır.',
      ),
      photo(
        '/assets/on-gozlu-2025-se.jpg',
        'On Gözlü Köprü’nün Dicle üzerindeki kemerleri, güneydoğu kıyısından 2025 görünümü',
        'Dick Osseman (Dosseman)',
        'CC BY-SA 4.0',
        'https://commons.wikimedia.org/wiki/File:Diyarbak%C4%B1r_Ten-Arched_Bridge_View_from_southeast_side_of_Tigris_in_2025_1117.jpg',
        'Commons kaydında çekim tarihi 24 Ekim 2025 olarak verilir. 1600 px web sürümüne yeniden boyutlandırıldı; değişiklik CC BY-SA 4.0 koşullarıyla paylaşılır.',
      ),
      photo(
        'https://upload.wikimedia.org/wikipedia/commons/b/bd/OnGozluKopruAksam.jpg',
        'On Gözlü Köprü’nün akşam ışığında Dicle üzerindeki görünümü',
        'Vincent Vega',
        'CC BY-SA 4.0',
        'https://commons.wikimedia.org/wiki/File:OnGozluKopruAksam.jpg',
        'Wikimedia Commons kaydında fotoğrafçı Vincent Vega ve çekim tarihi 25 Haziran 2021 olarak belirtilir. Kaydın koordinatı köprü üzerindedir.',
        'photo',
        '2021-06-25',
      ),
      photo('https://commons.wikimedia.org/wiki/Special:FilePath/Diyarbak%C4%B1r_Ten-Arched_Bridge_View_from_east_in_2025_9136.jpg?width=1280', 'On Gözlü Köprü’nün doğu kıyısından 2025 gündüz görünümü; köprü üstündeki ziyaretçiler de kadraja giriyor', 'Dick Osseman (Dosseman)', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Diyarbak%C4%B1r_Ten-Arched_Bridge_View_from_east_in_2025_9136.jpg', 'Commons kaydı doğu kıyısından çekimi, ziyaretçi gruplarını, 24 Ekim 2025 tarihini ve 37.887195, 40.230050 kamera konumunu veriyor. Bu açı galerideki güneydoğu kıyısı karesinden ayrıdır.', 'photo', '2025-10-24'),
      photo('https://commons.wikimedia.org/wiki/Special:FilePath/DiyarbakirOnGozluKopruGece.jpg?width=1280', 'On Gözlü Köprü’nün gece görünümü, 2020', 'Chansey', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:DiyarbakirOnGozluKopruGece.jpg', 'Commons başlığı On Gözlü Köprü’yü gece görünümü olarak tanımlar; fotoğraf 17 Ekim 2020 tarihlidir. Dosya sayfasında eser sahibi Chansey, yükleyen hesap Vincent Vega olarak görünür.', 'photo', '2020-10-17'),
      photo('https://commons.wikimedia.org/wiki/Special:FilePath/Dicle_Bridge%2C_2016.jpg?width=1280', 'On Gözlü Köprü’nün Dicle üzerindeki gündüz görünümü, 2016', 'Hedda Gabler', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Dicle_Bridge,_2016.jpg', 'Commons açıklaması fotoğrafı Diyarbakır’daki On Gözlü Köprü olarak adlandırır; çekim noktası 37.887178, 40.228893 ve OSM way 109232995 ile eşleşir. 1280 px web sürümü kullanılır.', 'photo', '2016-09-04'),
      photo('https://commons.wikimedia.org/wiki/Special:FilePath/Dicle_Bridge.jpg?width=1280', 'On Gözlü Köprü’nün Dicle üzerinden yandan görünümü, 2016', 'Cemallamec', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Dicle_Bridge.jpg', 'Commons kaydı fotoğrafı Dicle Bridge / On Gözlü Köprü olarak tanımlar; 19 Temmuz 2016 tarihli özgün çekim, 1280 px web sürümü. Bu, galerideki Hedda Gabler karesinden ayrı bir fotoğraftır.', 'photo', '2016-07-19'),

    ],
  },
  {
    id: 'dicle',
    name: 'Dicle Nehri',
    shortName: 'Dicle Nehri',
    district: 'Sur · Hevsel Vadisi',
    coordinates: [37.8876, 40.2301],
    coordinateSource: osmCoordinate([37.8876, 40.2301]),
    coordinateNote: 'Yaklaşık atlas odağı: Dicle kıyısında, On Gözlü Köprü yakınındaki erişim alanı. Nehir yatağı çizgisel/alan unsurudur; pin kesin kıyı girişi değildir.',
    category: 'DOG',
    tags: ['akarsu', 'Dicle Vadisi', 'Hevsel', 'türkü belleği'],
    summary: 'Diyarbakır’ın doğu yakasında akan, kent ve Hevsel peyzajını biçimlendiren nehir.',
    story: {
      heading: 'Kent, vadi ve nehir arasındaki ilişki',
      body: 'Dicle Nehri, Diyarbakır’ın doğu yakasındaki derin vadi boyunca akar. Surlar, Hevsel Bahçeleri ve On Gözlü Köprü bu nehir peyzajıyla birlikte okunur; UNESCO Dünya Mirası tanımı da bu alanları birbirinden kopuk yapılar yerine ortak bir kültürel peyzaj olarak ele alır. “Diyarbekir Şad Akar” repertuvar açıklamasında Dicle imgesine bağlanır; bu ilişki nehri gösterir, belirli bir buluşma kıyısını veya On Gözlü Köprü’yü değil.',
      sources: [sources.dicle, sources.unesco, sources.bridge],
    },
    folkStory: {
      heading: 'Suzan Suzi anlatısında Dicle',
      body: 'Suzan Suzi anlatısının bazı kolları Suzi’nin Dicle’de boğulduğunu ve sahneyi On Gözlü Köprü çevresine yerleştirir. 1947 kazası anlatısında da Kırklar yönünden dönen grubun aracı yükselen nehir sularında köprüden düşer. Dicle, bu iki anlatı kolunun ortak coğrafi eksenidir.',
      sources: [sources.kirklarLegendAnalysis, sources.kirklarThesis, sources.guvenThesis],
    },
    photo: photo('/assets/dicle-02-commons.jpg', 'Diyarbakır yakınındaki Dicle vadisinin geniş görünümü', 'Bjørn Christian Tørrissen', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Tigris_River_At_Diyarbakir.JPG'),
    photos: [
      photo('/assets/dicle-01-commons.jpg', 'Dicle Nehri, vadi ve tarihî köprü görünümü', 'David Stanley', 'CC BY 2.0', 'https://commons.wikimedia.org/wiki/File:The_Tigris_River_(6526105001).jpg'),
      photo('/assets/dicle-03-commons.jpg', 'Dicle Nehri’nin köprü karşısından gün batımına yakın görünümü', 'Kaya Elifnur 72', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Dicle_Nehri_(_Diyarbak%C4%B1r_).jpg'),
      photo('https://commons.wikimedia.org/wiki/Special:FilePath/Dicle_K%C3%B6pr%C3%BCs%C3%BC%27nden_Dicle_Nehri%27ne_bak%C4%B1%C5%9F.png?width=1280', 'Dicle Köprüsü üzerinden nehre bakan 2024 panoraması', 'KediÇobanı (Commons künyesi; EXIF’te Mehmet Demirci)', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Dicle_K%C3%B6pr%C3%BCs%C3%BC%27nden_Dicle_Nehri%27ne_bak%C4%B1%C5%9F.png', 'Commons açıklaması panoramayı Dicle Köprüsü’nden Dicle Nehri’ne bakış olarak adlandırır. Fotoğraf 10 Ağustos 2024 tarihli; Commons yazar alanı KediÇobanı, EXIF ise Mehmet Demirci adını verir. Panoramanın özgün oranını korumak için web sürümü kullanılır.', 'photo', '2024-08-10'),
    ],
  },
  {
    id: 'gazi-kosku',
    name: 'Gazi Köşkü · Samanoğlu',
    shortName: 'Gazi Köşkü',
    district: 'Yenişehir · Dicle yamacı',
    coordinates: [37.8950896, 40.2286554],
    coordinateSource: { label: 'OpenStreetMap · Gazi Köşkü', url: 'https://www.openstreetmap.org/node/6898284690' },
    coordinateNote: 'Köşk konumunun yaklaşık atlas işareti. Türkü anlatısındaki kişilerin burada bulunduğuna dair kesin kanıt değildir.',
    category: 'KUL',
    tags: ['Samanoğlu Köşkü', '15. yüzyıl', 'kent belleği'],
    summary: 'Samanoğlu adıyla da bilinen tarihî köşk ve Dicle yamacındaki yerleşim hafızası.',
    story: {
      heading: 'Samanoğlu’ndan Gazi Köşkü’ne',
      body: 'Gazi Köşkü, asıl adıyla Samanoğlu Köşkü, Dicle yamacında yer alan 15. yüzyıl Akkoyunlu yapısıdır. Diyarbakır Büyükşehir Belediyesinin kent tanıtım metni, köşkün I. Dünya Savaşı sırasında karargâh olarak kullanılmasının ardından belediye tarafından satın alınıp 1935’te Atatürk’e armağan edildiğini bildirir. Koyu bazalt ile açık renkli taş sıraları yapının ayırt edici cephesini oluşturur; avlu ve köşk, Dicle Vadisi ile Hevsel’e bakan tarihî kent peyzajının içindedir. Suzan Suzi anlatısının bir varyantında Gazi Köşkü çevresi, Kırklar yönüne yapılan gezinin başlangıcı olarak geçer.',
      sources: [sources.gazi, sources.unesco],
    },
    folkStory: {
      heading: '1947 kazası · Abdülsettar Hayati Avşar’ın anlatımı',
      body: 'İstanbul Üniversitesi tezinde, Şeyhmus Diken’in kitabına aldığı Abdülsettar Hayati Avşar anlatısı aktarılır. Anlatıya göre Toprak Mahsulleri Ofisi’nde çalışan Nakif, arkadaşları ve bir yüzbaşının eşiyle baldızının da bulunduğu yedi kişilik grupla Gazi Köşkü olarak bilinen Samanoğlu Köşkü çevresine gelir. Grup, burada Pamuk Köşkü sahibi Nihat Bey’le karşılaştıktan sonra otomobille Kırklar Dağı yönüne gider. Dönüşte Dicle’nin suyu yükselmiştir; araç On Gözlü Köprü’den nehre düşer ve içindeki yedi kişi yaşamını yitirir. Avşar, bu anlatıyı olayın tanığı olarak Diken’e aktarmıştır.',
      sources: [sources.kirklarThesis],
    },
    photo: photo('/assets/gazi-kosku-dis.jpg', 'Gazi Köşkü’nün siyah ve açık renkli taşlarla örülü ana cephesi', 'Cemallamec', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Gazi_Pavillion.jpg'),
    photos: [
      photo('/assets/gazi-kosku.jpg', 'Gazi Köşkü bahçesi ve çevresindeki taş duvar', 'Vincent Vega', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:GaziKoskuBahcesi.jpg'),
      photo('/assets/gazi-kosku-ic.jpg', 'Gazi Köşkü’nün geleneksel oturma düzeni sergilenen iç mekânı', 'Cemallamec', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Gazi_Pavillion_2.jpg'),
      photo('https://commons.wikimedia.org/wiki/Special:FilePath/GaziKoskuAtaturkHeykeli.jpg?width=960', 'Gazi Köşkü bahçesindeki Atatürk heykeli, 2021', 'Vincent Vega', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:GaziKoskuAtaturkHeykeli.jpg', 'Commons kaydı fotoğrafı Gazi Köşkü bahçesindeki heykel olarak adlandırır; ana yapı fotoğrafı yerine bahçedeki ayrı bir ayrıntıyı gösterir.', 'photo', '2021-03-13'),
      photo('https://commons.wikimedia.org/wiki/Special:FilePath/GaziKoskundenDiyarbakirSurlari.jpg?width=1280', 'Gazi Köşkü’nden Diyarbakır surlarına bakan 2021 tarihli görünüm', 'Vincent Vega', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:GaziKoskundenDiyarbakirSurlari.jpg', 'Commons başlığı ve açıklaması bu görünümün Gazi Köşkü’nden Diyarbakır surlarına baktığını söyler; tarihî köşkün manzara ilişkisini gösterir.', 'photo', '2021-03-13'),
    ],
  },
  {
    id: 'kirklar',
    name: 'Kırklar Dağı',
    shortName: 'Kırklar Dağı',
    district: 'Sur · Dicle Vadisi',
    coordinates: [37.8856658, 40.2302429],
    coordinateSource: { label: 'Diyarbakır Kent ve Tanıtım Portalı · Kırklar Dağı Piknik Alanı', url: 'https://diyarbakir.org.tr/mekan/kirklar-dagi-piknik-alani/' },
    coordinateNote: 'İşaret Kırklar Dağı Piknik Alanı için portalın verdiği noktadır. Dağın zirvesini veya rivayetteki olay yerini göstermez.',
    category: 'DOG',
    tags: ['Dicle Vadisi', 'ziyaret yeri', 'türkü adı'],
    summary: 'Dicle Vadisi’ndeki doğal ve ziyaret belleği; adı Suzan Suzi türküsünde doğrudan geçer.',
    story: {
      heading: 'Dicle kıyısında bir doğal ve kültürel peyzaj',
      body: 'Kırklar Dağı, Diyarbakır kent merkezinin güneyinde, Dicle kıyısı ve Hevsel peyzajına bakan doğal bir yükseltidir. Dağın önemi, Kırklar Ziyareti çevresinde gelişen inanç belleği, Dicle Vadisi’ndeki konumu ve adını doğrudan taşıyan türküyle şekillenir. Haritadaki işaret, dağlık alanın ve ziyaret çevresinin temsilî merkezini gösterir.',
      sources: [sources.kirklarLegendAnalysis, sources.kirklarThesis, sources.guvenThesis],
    },
    folkStory: {
      heading: 'Kırklar ziyareti ve Suzan Suzi rivayeti',
      body: 'Kırklar Ziyareti’ne ilişkin anlatıda, kırk evliyanın dağın içindeki mağarada ibadet ettiğine ve perşembe geceleri güvercin olup mağaraya girdiklerine inanılır. Suzan Suzi rivayetinde çocuğu olmayan varlıklı bir Süryani aile adak adar; doğan kızlarına Suzi adını verir ve her doğum gününde onu Kırklar Ziyareti’ne götürür. Suzi büyüyünce Müslüman komşularının oğlu Adil’le birbirine âşık olur. Bir ziyaret günü hizmetliler kurbanla ilgilenirken birlikte kaçarlar. Rivayetin trajik sonunda Suzi, On Gözlü Köprü yakınında Dicle’de boğulur; Adil ise aklını yitirir. Bu hikâye Kırklar Dağı, ziyaret yeri ve nehir arasındaki halk belleğinde farklı söyleyişlerle yaşar.',
      sources: [sources.kirklarLegendAnalysis, sources.kirklarFolkloreStudy, sources.kirklarThesis, sources.guvenThesis],
    },
    photo: {
      src: 'https://whc.unesco.org/document/136336',
      alt: 'Hevsel Bahçeleri’nin üzerinde Kırklar Tepesi; UNESCO dosyasında 16 Eylül 2013 tarihli görünüm',
      author: 'Zeynep Sıla Akıncı',
      license: 'UNESCO nomination file · attribution, no derivatives',
      licenseUrl: 'https://whc.unesco.org/en/licenses/13',
      sourceUrl: 'https://whc.unesco.org/en/documents/136336',
      note: 'UNESCO kaydı fotoğrafı 16.09.2013 tarihli, telif sahibini Diyarbakır Büyükşehir Belediyesi · Alan Yönetim Birimi olarak verir. Yeniden kullanım koşulu atıf ve değişiklik yapmama; görsel özgün oranında ve kırpılmadan gösterilir.',
      date: '2013-09-16',
      accessDate: '2026-12-28',
      mediaType: 'shared',
    },
    photos: [photo(
      'https://cdn.diyarbakiryenigun.com/news/16281.jpg',
      'Kırklar Dağı eteğindeki Dicle Vadisi’nin gece ışıklandırılmış görünümü, 2021',
      'Diyarbakır Yenigün · fotoğrafçı belirtilmemiş',
      'Yayıncıda ayrıca lisans bilgisi verilmemiş',
      'https://diyarbakiryenigun.com/kultur-sanat/dicle-vadisi-isil-isil-91849h',
      'Diyarbakır Yenigün haberi görüntüyü Kırklar Dağı eteklerindeki Dicle Vadi Parkı ve On Gözlü Köprü–Kırklar Dağı arasındaki alanın gece aydınlatmasıyla ilişkilendirir. Fotoğrafçı ve yeniden kullanım lisansı kaynakta belirtilmemiştir; kare dağın kendisinin yakın planı değil, eteklerindeki vadinin gece görünümüdür.',
      'photo',
      '2021-09-08',
    ),
    photo(
      'https://www.diyarbakir.net/cropImages/1280x/olds/diyarbakir-net/uploads/2024/04/krklar-dagi.png',
      'Diyarbakir.net’in 2024 tarihli Kırklar Dağı haberinde yer alan dağ fotoğrafı; kaynakta çekim açısı ayrıca tarif edilmemiş',
      'Diyarbakir.net · fotoğrafçı belirtilmemiş',
      'Yayıncıda lisans bilgisi belirtilmemiş',
      'https://www.diyarbakir.net/kesfet/diyarbakirin-efsanevi-mekani-kirklar-dagi/754',
      'Haber gövdesindeki görsel Kırklar Dağı başlığı altında yayımlanmış. Çekim tarihi, fotoğrafçı ve yeniden kullanım lisansı sayfada belirtilmiyor.',
      'photo',
    ),
    photo(
      'https://www.diyarbakir.net/olds/diyarbakir-net/uploads/2024/04/krklardagi.webp',
      'Diyarbakir.net haberindeki ikinci Kırklar Dağı görseli; kaynakta çekim açısı ayrıca tarif edilmemiş',
      'Diyarbakir.net · fotoğrafçı belirtilmemiş',
      'Yayıncıda lisans bilgisi belirtilmemiş',
      'https://www.diyarbakir.net/kesfet/diyarbakirin-efsanevi-mekani-kirklar-dagi/754',
      'Haber sayfası bu görseli Kırklar Dağı başlığıyla sunuyor. Çekim tarihi, fotoğrafçı ve yeniden kullanım lisansı sayfada belirtilmiyor.',
      'photo',
    ),
    photo(
      'https://image.dha.com.tr/i/dha/75/0x410/694104488f72787d050c4bae.jpg',
      'DHA’nın 16 Aralık 2025 tarihli haberinde yer alan Dicle Vadisi sisi; metin Kırklar Dağı’nın kısmen görünür kaldığını bildiriyor',
      'Seyfettin Eken ve Selim Kaya · DHA haber/kamera künyesi',
      'Yayıncıda lisans bilgisi belirtilmemiş',
      'https://www.dha.com.tr/yerel-haberler/diyarbakir/dicle-vadisinde-sis-manzarasi-2778541',
      'DHA haber metni sisli Dicle Vadisi’nde Hevsel, Kırklar Dağı ve On Gözlü Köprü’yü birlikte anıyor; Kırklar’ın bir bölümünün sis altında kaldığını söylüyor. Bu, dağın yakın planı değil, ortak vadi görünümüdür. Haber 16 Aralık 2025 tarihli; fotoğrafın çekim günü ayrıca belirtilmemiş, yeniden kullanım lisansı da sayfada verilmemiş.',
      'photo',
    ),

    photo(
      'https://img.gazeteduvar.com.tr/2/850/479/storage/files/images/2022/01/08/kirklar-9QGL_cover.jpg',
      'Kırklar Dağı, Dicle ve On Gözlü Köprü çevresini gösteren 2022 tarihli vadi görünümü',
      'Gazete Duvar · fotoğrafçı belirtilmemiş',
      'Yayıncıda lisans bilgisi belirtilmemiş',
      'https://www.gazeteduvar.com.tr/kirklar-dagina-devlet-bahceli-hatira-ormani-haber-1548397',
      'Gazete Duvar’ın 8 Ocak 2022 tarihli haberi Kırklar Dağı’nı konu alıyor. Kaynak sayfasındaki görsel köprü ve çevre yükseltisini birlikte gösteriyor; fotoğrafçı ve fotoğrafın çekim günü ayrıca belirtilmemiş.',
      'photo',
    ),
    photo(
      'https://www.tigrishaber.com/d/news/109116.jpg',
      'Kırklar Dağı, On Gözlü Köprü ve Dicle kıyısındaki park alanının yüksek açıdan görünümü',
      'Tigris Haber · fotoğrafçı belirtilmemiş',
      'Yayıncıda lisans bilgisi belirtilmemiş',
      'https://www.tigrishaber.com/diyarbakir-kirklar-daginda-alt-yapi-calismalari-basladi-72556h.htm',
      'Tigris Haber’in Kırklar Dağı altyapı çalışmaları haberinde yayımlanan yüksek açı. Kare köprüye ve çevre parkına bakıyor; çekim günü ve fotoğrafçı adı sayfada ayrıca verilmemiş.',
      'photo',
    ),
  ],
  },
  {
    id: 'ic-kale', name: 'İçkale · Amida Höyük', shortName: 'İçkale', district: 'Sur · İçkale',
    coordinates: [37.9143, 40.2409], coordinateSource: osmCoordinate([37.9143, 40.2409]),
    coordinateNote: 'İçkale ve Amida Höyük geniş bir arkeolojik alandır; işaret alanın yaklaşık odağını gösterir, kazı noktası veya giriş kapısı değildir.',
    category: 'KUL', tags: ['Amida Höyük', 'arkeoloji', 'İçkale'],
    summary: 'Dicle’ye bakan kayalıkta, kentin uzun yerleşim katmanlarını bir arada taşıyan tarihî çekirdek.',
    story: {
      heading: 'Amida’nın katmanlı yerleşimi',
      body: 'İçkale, Diyarbakır Kalesi’nin kuzeydoğu kesiminde, Dicle yatağına hâkim Fis Kayası üzerindeki tarihî çekirdektir. Alan, yalnızca çevresi duvarla çevrilmiş bir kale değildir: Amida Höyük’teki arkeolojik yerleşim izleri, idare yapıları, ibadet mekânları ve farklı dönemlerden kalan kamu yapıları aynı sınırlar içinde üst üste gelir. Kültür Portalı envanteri, höyükte MÖ 6. binyıla kadar giden buluntulara ulaşıldığını bildirir; bu bulgular yerleşim geçmişinin çok eski olduğunu gösterir, bugünkü tüm yapıların o tarihte yapıldığı anlamına gelmez.\n\nİçkale’nin konumu, savunma ve yönetim bakımından belirleyiciydi: kayalık eşik, Dicle vadisini ve çevre yolları görmeye elverişli bir noktadaydı. UNESCO alanı İçkale’yi, Amida Höyük’ü ve dış surları aynı tarihî peyzajın bileşenleri olarak kaydeder. Haritadaki işaret bu büyük arkeolojik alanın yaklaşık merkezidir; tek bir kazı noktasını veya güncel giriş kapısını göstermez.',
      sources: [sources.innerCitadel, sources.unesco],
    },
    photo: photo('/assets/ic-kale.jpg', 'Diyarbakır İçkale’deki tarihî yapı ve sur kalıntıları', 'Dick Osseman (Dosseman)', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Diyarbak%C4%B1r_%C4%B0%C3%A7kale_during_restoration_7820.jpg', 'Arşiv fotoğrafı restorasyon dönemini gösterir; bugünkü ziyaret koşullarını göstermez.'),
    photos: [photo('/assets/ic-kale-02.jpg', 'Diyarbakır İçkale’de yer alan sur ve kale yapısının başka bir görünümü', 'R. Prazeres', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Inner_Fortress_Diyarbakir_DSCF8057.jpg', 'İçkale alanından arşiv fotoğrafı; çalışma ve çadır örtüleri kadraja girebilir.')],
  },
  {
    id: 'hz-suleyman', name: 'Hazreti Süleyman Camii', shortName: 'Hz. Süleyman Camii', district: 'Sur · İçkale',
    coordinates: [37.9149281, 40.2420977], coordinateSource: osmCoordinate([37.9149281, 40.2420977], { type: 'relation', id: 15545093 }),
    coordinateNote: 'OpenStreetMap’te cami alanı olarak kayıtlı yapının konumudur. Avlu ve bitişik Meşhed ayrı bir alan olarak ziyaret edilmelidir.',
    category: 'KUL', tags: ['İçkale', 'cami', 'Meşhed'],
    summary: 'İçkale’nin tarihî ibadet yapısı; farklı dönemlerde birden çok adla anılmıştır.',
    story: {
      heading: 'Kale içindeki cami ve Meşhed',
      body: 'Kültür Portalı, minare kitabesine dayanarak caminin Nisanoğlu Ebul Kasım tarafından 1155–1160 yıllarında yaptırıldığını kaydeder. Yapı Nasiriyye, Meşhed, Murtaza Paşa ve Kale Camii adlarıyla da bilinir. Caminin yanındaki Meşhed, Diyarbakır’ın fethi sırasında hayatını kaybettiği kabul edilen sahabelerle ilişkilendirilen bir ziyaret alanıdır; bu inanç anlatısı, yapının kitabe ve tarih kayıtlarından ayrı değerlendirilmelidir.',
      sources: [sources.suleymanMosque, sources.innerCitadel],
    },
    photo: photo('/assets/hz-suleyman.jpg', 'Diyarbakır İçkale’deki Hazreti Süleyman Camii', 'Dick Osseman (Dosseman)', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Diyarbak%C4%B1r_Hazreti_S%C3%BCleyman_Mosque_2703.jpg'),
  },
  {
    id: 'hasan-pasa-hani', name: 'Hasan Paşa Hanı', shortName: 'Hasan Paşa Hanı', district: 'Sur · Dabanoğlu Mahallesi',
    coordinates: [37.9127242, 40.2374267], coordinateSource: osmCoordinate([37.9127242, 40.2374267], { type: 'relation', id: 1749254 }),
    coordinateNote: 'OpenStreetMap han alanı. Yer, Ulu Cami’nin doğusunda ve tarihî çarşı dokusunun içindedir.',
    category: 'BES', tags: ['Osmanlı', 'han', 'çarşı'],
    summary: 'Avlusu, revakları ve merkezindeki şadırvanıyla tarihî ticaret yapısı.',
    story: {
      heading: 'Ticaret yolundaki avlulu han',
      body: 'Hasan Paşa Hanı, sur içindeki tarihî çarşı dokusunun büyük Osmanlı hanlarından biridir. Kültür Portalı yapıyı Vezirzade Hasan Paşa adına 1573’e tarihler; Commons fotoğraf arşivindeki tanımlama ise yapım dönemini 1575–1576 olarak verir. Bu küçük tarih farkı farklı kaynakların tarihleme biçiminden kaynaklanır; ziyaretçiye tek ve tartışmasız bir gün gibi sunulmamalıdır.\n\nİki katlı avlulu hanın merkezinde, sütun ve kemerlerle çevrili şadırvanlı bir açık alan bulunur. Odalar ve revaklar ticaret yolcularının, esnafın ve yüklerin düzenlenmesine imkân veren bir kent hanı düzeni kurar. Yapı bugün ticaret ve ziyaret işlevlerini sürdürse de türküdeki “çarşı” sahnesi hanı doğrudan adlandırmaz. “Çarşıda Bal Var” bu nedenle kesin olay yeri bağı değil, tarihî çarşı çevresine ilişkin düşük güvenli bir kültürel bağlamdır.',
      sources: [sources.hasanPasa],
    },
    photo: photo('/assets/hasan-pasa-hani.jpg', 'Hasan Paşa Hanı’nın avlu ve revakları', 'Dick Osseman (Dosseman)', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Diyarbak%C4%B1r_Hasan_Pa%C5%9Fa_Han_after_restoration_7894.jpg'),
    photos: [photo('/assets/hasan-pasa-02.jpg', 'Hasan Paşa Hanı’nın 2010 yılında restorasyon sonrasındaki dış ve avlu görünümü', 'Dick Osseman (Dosseman)', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Diyarbak%C4%B1r_Hasan_Pa%C5%9Fa_Han%C4%B1_after_restoration_7904_in_2010.jpg')],
  },
  {
    id: 'suluklu-han', name: 'Sülüklü Han', shortName: 'Sülüklü Han', district: 'Sur · Savaş Mahallesi',
    coordinates: [37.9115514, 40.2375449], coordinateSource: osmCoordinate([37.9115514, 40.2375449], { type: 'relation', id: 7840524 }),
    coordinateNote: 'OpenStreetMap han alanı; yapı Gazi Caddesi üzerindeki tarihî çarşı çevresindedir.',
    category: 'BES', tags: ['Osmanlı', 'Kazancılar Hanı', 'çarşı'],
    summary: 'Kazancılar Hanı adıyla da anılan, avlu ve kuyu çevresinde gelişen bir şehir hanı.',
    story: {
      heading: 'Kuyudan hana kalan ad',
      body: 'Sülüklü Han, Gazi Caddesi’ne açılan tarihî çarşı çevresinde, avlu etrafında örgütlenmiş bir Osmanlı ticaret yapısıdır. Diyarbakır Kent ve Tanıtım Portalı hanı 1683’e tarihler ve yapımını Hanilioğlu Mahmut Çelebi ile kız kardeşi Atike Hatun’a bağlar. Kazancılar Sokağı üzerindeki konumu nedeniyle Kazancılar Hanı adıyla da anılmıştır.\n\nAvludaki kuyu, yapının halk belleğinde kalan adını açıklar: yerel anlatıya göre kuyudan tedavi amacıyla kullanılan sülükler çıkarılırmış. Bu ad öyküsü tarihî yapıyla ilgili yerel hafıza unsurudur; elimizdeki kaynaklarda kuyu kullanımını doğrulayan bağımsız bir tıp veya arşiv kaydı olarak sunulmaz. Bugünkü kafe ve ziyaret kullanımı, yapının eski ticaret işlevinden farklı olsa da avlu düzeni han yapısını okumayı sürdürür.',
      sources: [sources.suluklu],
    },
    folkStory: {
      heading: 'Avlu kuyusundan çıkarıldığı söylenen sülükler',
      body: 'Hanla ilgili yerel anlatı, avludaki kuyudan tedavi amacıyla kullanılan sülüklerin çıkarıldığını ve “Sülüklü Han” adının buradan geldiğini söyler. Anlatı yapının adını açıklayan kent belleği unsurudur; bugün erişilebilen kaynaklar kuyunun geçmişte hangi hastalıklarda, kimlerce ve ne kadar süre kullanıldığını bağımsız kayıtlarla doğrulamıyor. Bu yüzden hikâye, yapı tarihiyle aynı kesinlikte sunulmuyor.',
      sources: [sources.suluklu],
    },
    photo: photo('/assets/suluklu-han.jpg', 'Diyarbakır Sülüklü Han’ın tarihî avlusu', 'Dick Osseman (Dosseman)', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Diyarbak%C4%B1r_S%C3%BCl%C3%BCkl%C3%BC_Han_7926.jpg'),
    photos: [photo('/assets/suluklu-han-02.jpg', 'Sülüklü Han’ın 2010 yılında kaydedilmiş avlu görünümü', 'Dick Osseman (Dosseman)', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Diyarbak%C4%B1r_S%C3%BCl%C3%BCkl%C3%BC_Han_7925.jpg')],
  },
  {
    id: 'deliller-hani', name: 'Deliller Hanı · Hüsrev Paşa Hanı', shortName: 'Deliller Hanı', district: 'Sur · Abdaldede Mahallesi',
    coordinates: [37.9068488, 40.2358887], coordinateSource: osmCoordinate([37.9068488, 40.2358887], { type: 'relation', id: 1749253 }),
    coordinateNote: 'OpenStreetMap han alanı. Hüsrev Paşa Hanı adıyla da bilinir.',
    category: 'BES', tags: ['Osmanlı', 'han', 'hac yolu'],
    summary: 'Kervansaray düzenindeki han; hac yolcularına rehberlik eden delillerin konakladığı yer olarak anılır.',
    story: {
      heading: 'Hac yolculuğunun konaklama noktası',
      body: 'Kültür Portalı, Hüsrev Paşa Hanı’nın 1527–1528 yıllarında Diyarbakır beylerbeyi Deli Hüsrev Paşa tarafından yaptırıldığını ve hac yolcularına rehberlik eden delillerin burada konaklaması nedeniyle Deliller Hanı adını aldığını aktarır. Açık avlulu bölümün iki katlı revakları, dükkân ve odaları; kapalı bölüm ise hayvanların barınması için düzenlenmişti. Han, uzun yolculukların insan ve hayvan ihtiyaçlarına göre nasıl tasarlandığını gösterir.',
      sources: [sources.deliller],
    },
    photo: photo('/assets/deliller-hani.jpg', 'Diyarbakır’daki Deliller Hanı’nın taş cephe ve avlu girişi', 'Dick Osseman (Dosseman)', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Diyarbak%C4%B1r_Deliller_Han%C4%B1_3038.jpg'),
  },
  {
    id: 'surp-giragos', name: 'Surp Giragos Ermeni Kilisesi', shortName: 'Surp Giragos', district: 'Sur · Savaş Mahallesi',
    coordinates: [37.9108261, 40.2387157], coordinateSource: osmCoordinate([37.9108261, 40.2387157], { type: 'node', id: 5600193052 }),
    coordinateNote: 'OpenStreetMap kilise işareti; ziyaret saatleri ve açık olup olmadığı gitmeden önce doğrulanmalıdır.',
    category: 'KUL', tags: ['Ermeni mirası', 'kilise', 'inanç belleği'],
    summary: 'Yüzyıllar boyunca onarılmış ve yeniden yapılmış, Suriçi’nin önemli Ermeni ibadet yapısı.',
    story: {
      heading: 'Yeniden kurulan ortak kent belleği',
      body: 'Diyarbakır Valiliği, kilisenin adına 1610–1615 yıllarındaki Polonyalı Simeon’un seyahatnamesinde rastlandığını; 1881’de büyük yangında harap olduktan sonra 1883’te yeniden yapıldığını bildirir. Yapı, uzun bir hasar ve onarım döneminin ardından 2022’de yeniden açıldı. Bugün kilise Ermeni topluluğunun ibadet ve ziyaret alanıdır. Tarihî bilgi sunulurken cemaatin yaşayan miras niteliği de göz önünde bulundurulmalıdır.',
      sources: [sources.surpGiragos, { label: 'Ermeni Patrikhanesi · Surp Giragos kilise tarihi', url: 'https://haybad.org/en/kilise/surp-giragos-armenian-church-diyarbakir/' }],
    },
    photo: photo('/assets/surp-giragos.jpg', 'Diyarbakır Surp Giragos Ermeni Kilisesi’nin taş yapısı', 'Dick Osseman (Dosseman)', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Diyarbak%C4%B1r_Surp_Giragos_Armenian_Church_1108.jpg'),
  },
  {
    id: 'cemil-pasa', name: 'Cemil Paşa Konağı', shortName: 'Cemil Paşa Konağı', district: 'Sur · Abdaldede Mahallesi',
    coordinates: [37.9084397, 40.2334667], coordinateSource: osmCoordinate([37.9084397, 40.2334667], { type: 'relation', id: 15549329 }),
    coordinateNote: 'OpenStreetMap konak alanı. Yapı ve avlu bölümleri birden fazla parseli kapsar.',
    category: 'KUL', tags: ['Osmanlı sivil mimarisi', 'konak', 'bazalt'],
    summary: 'Avlular çevresinde örgütlenen, siyah bazalt taşlı tarihî Diyarbakır konaklarından biri.',
    story: {
      heading: 'Avlularla kurulan ev yaşamı',
      body: 'Kültür Portalı envanteri konağı 1887 yılına tarihler ve yapının kesme bazalt taştan, farklı kot ve katlarda inşa edildiğini kaydeder. Geleneksel Diyarbakır evlerinde avlu, yazlık ve kışlık mekânlar; gündelik hayatın mevsim, güneş ve aile kullanımıyla düzenlenmesini sağlar. Konağın tarihî anlatısı burada bu mimari düzen üzerinden açıklanır; kaynağı bulunmayan aile anekdotları eklenmez.',
      sources: [sources.cemilPasa],
    },
    photo: photo('/assets/cemil-pasa-konagi.jpg', 'Diyarbakır Cemil Paşa Konağı’nın bazalt cephe ve avlusu', 'İbrahimtrn00', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Diyarbak%C4%B1r_Cemil_Pa%C5%9Fa_Kona%C4%9F%C4%B1.jpg'),
  },
  {
    id: 'zerzevan', name: 'Zerzevan Kalesi · Mithras Kutsal Alanı', shortName: 'Zerzevan Kalesi', district: 'Çınar · Demirölçek yakınları',
    coordinates: [37.6086179, 40.4989113], coordinateSource: osmCoordinate([37.6086179, 40.4989113], { type: 'way', id: 312453832 }),
    coordinateNote: 'OpenStreetMap kale alanı. Suriçi yaya ağına bağlı değildir; merkez yürüyüş rotaları buraya uzanmaz.',
    category: 'KUL', tags: ['Roma dönemi', 'sınır garnizonu', 'Mithras'],
    summary: 'Diyarbakır–Mardin yolu üzerindeki askerî yerleşim ve Mithras kutsal alanı.',
    story: {
      heading: 'Roma sınırında yaşayan garnizon',
      body: 'Kültür Portalı, Zerzevan Kalesi’ni Çınar ilçesindeki Roma sınır garnizonu olarak tanımlar. Mevcut askerî yerleşim Roma döneminde, özellikle MS 3. yüzyılda kurulmuş; surlar ve yapılar geç antik çağda onarılmıştır. Alanda gözetleme ve savunma yapıları, kilise, idarî mekânlar ve Mithras kutsal alanı bulunur. Bu durak geniş Diyarbakır kültür atlasındadır; Suriçi’nden yaya rotası gibi gösterilmez.',
      sources: [sources.zerzevan],
    },
    photo: photo('/assets/zerzevan-kalesi.jpg', 'Diyarbakır Çınar’daki Zerzevan Kalesi kalıntıları', 'Mihrirojin', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Zerzevan_kalesi.jpg'),
  },
  {
    id: 'karacadag', name: 'Karacadağ', shortName: 'Karacadağ', district: 'Diyarbakır’ın güneybatısı · volkanik alan',
    coordinates: [37.6868, 39.9694], coordinateSource: sources.karacadağCoordinates,
    coordinateNote: 'Harita işareti Karacadağ volkanik alanının temsilî merkezini gösterir.',
    category: 'DOG', tags: ['sönmüş volkan', 'bazalt platosu', 'müzik coğrafyası'],
    summary: 'Diyarbakır havzasıyla Şanlıurfa platosu arasında uzanan geniş volkanik peyzaj.',
    story: {
      heading: 'Bazalt platosunun biçim verdiği coğrafya',
      body: 'Karacadağ, Diyarbakır’ın güneybatısından Şanlıurfa yönüne uzanan eski bir volkanik kütledir. Siverek Belediyesi’nin coğrafya anlatısında geniş lav akıntılarının yaklaşık 120–130 kilometrelik bir alana yayıldığı ve Diyarbakır havzası ile Şanlıurfa platosu arasında doğal eşik oluşturduğu belirtilir. Bazalt kayaçlar peyzajı belirler; Diyarbakır yönündeki ince topraklı kesimler tarıma daha elverişlidir, dağ eteklerinden çıkan sular da çevre akarsularını besler. Bu nedenle Karacadağ, tek bir tarihî yapıdan çok Diyarbakır’ın doğal ve kültürel coğrafyasını kuran geniş bir bölge olarak ele alınmıştır. Harita iğnesi, dağlık alanı temsil eden yaklaşık bir merkezdir; hassas zirve/rota başlangıcı değildir.',
      sources: [sources.karacadağGeography, sources.karacadağCoordinates],
    },
    folkStory: {
      heading: 'Dağın adını açıklayan ejderha ve yas efsanesi',
      body: 'Şanlıurfa Büyükşehir Belediyesi’nin yayımladığı “Urfa Efsaneleri” kitabında, Diyarbakır beyinin kızıyla evlenmek isteyen yoksul bir marangoz gencin anlatısı aktarılır. Bey, dağdaki ejderhayı öldürüp oğlundan kalan kılıcı getirmesi şartını koşar. Genç dağa gider; efsaneye göre ejderhanın ateşiyle ölür. Oğlunun acı haberini alan annesinin ağıtı üzerine dağın karardığı ve bu yüzden Karacadağ adını aldığı söylenir. Kitap, bu anlatıyı daha eski bir basılı derlemeden aktarır.',
      sources: [sources.karacadağLegend],
    },
    photo: photo('/assets/karacadag-zanga.jpg', 'Karacadağ’daki Zanga kaya oluşumunun doğal görünümü', 'MikaelF', 'Public domain', 'https://commons.wikimedia.org/wiki/File:Zanga_Qerejdax%C3%AA.jpg', 'Wikimedia Commons dosya sayfası fotoğrafı Karacadağ kategorisinde listeler.'),
    photos: [
      photo('/assets/karacadag-nature-wall.jpg', 'Karacadağ’daki volkanik taşlı doğal peyzaj', 'Mahmud2182', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Nature_stone_wall.jpg', 'Commons açıklamasında Karaca Dağ, Diyarbakır olarak tanımlanır.'),
      photo(
        'https://www.rudaw.net/Library/Assets/Gallery/Photos/Photos2025/Jan-2025/others/berf-24022025/berf-24022025%20%281%29.jpg',
        'Karacadağ Kayak Merkezi’nde kar üstünde kızak kayan ziyaretçiler, 24 Şubat 2025',
        'Rûdaw · fotoğrafçı adı belirtilmemiş',
        'Yayıncıda ayrıca lisans bilgisi verilmemiş',
        'https://www.rudaw.net/turkish/kurdistan/240220253',
        'Rûdaw’ın fotoğraf galerisi Karacadağ Kayak Merkezi’nde kar sonrası ziyaretçi yoğunluğunu ve karlı pistteki kızakçıları gösterir. Fotoğrafçı adı ve yeniden kullanım lisansı sayfada belirtilmemiştir.',
        'photo',
        '2025-02-24',
      ),
      photo(
        'https://urfahizmet.com/wp-content/uploads/2025/02/IMG-20250214-WA0054.jpg',
        'Urfa Hizmet’in kar ve kayak haberi içinde yayımlanan kızak sırası ve karlı pist görüntüsü',
        'Urfa Hizmet HABER · fotoğrafçı belirtilmemiş',
        'Yayıncıda lisans bilgisi belirtilmemiş',
        'https://urfahizmet.com/karacadag-kayak-merkezinde-kar-sevinci.html',
        'Haberdeki farklı bir fotoğraf karesi; kızaklara oturan ziyaretçileri ve kar yağışı altındaki pist alanını gösteriyor. Makale 14 Şubat 2025 tarihli; fotoğrafın çekim günü, fotoğrafçı ve yeniden kullanım lisansı yayıncıda belirtilmiyor.',
        'photo',
      ),
      photo(
        'https://urfahizmet.com/wp-content/uploads/2025/02/IMG-20250214-WA0060.jpg',
        'Urfa Hizmet’in kar ve kayak haberi içinde yayımlanan açık pistte kızak kullanan ziyaretçiler',
        'Urfa Hizmet HABER · fotoğrafçı belirtilmemiş',
        'Yayıncıda lisans bilgisi belirtilmemiş',
        'https://urfahizmet.com/karacadag-kayak-merkezinde-kar-sevinci.html',
        'Haberdeki ikinci ayrı kış karesi; açık alandaki kızakçıları ve kayak merkezi çevresini gösteriyor. Makale 14 Şubat 2025 tarihli; fotoğrafın çekim günü, fotoğrafçı ve yeniden kullanım lisansı yayıncıda belirtilmiyor.',
        'photo',
      ),

    ],
  },
  {
    id: 'cahit-sitki-muzesi', name: 'Cahit Sıtkı Tarancı Müzesi', shortName: 'Tarancı Müzesi', district: 'Sur · Cami Nebi',
    coordinates: [37.9132281, 40.2356595], coordinateSource: osmCoordinate([37.9132281, 40.2356595], { type: 'node', id: 8250864317 }),
    coordinateNote: 'OpenStreetMap’te adlandırılmış müze noktası; tarihi adres ve envanter kaynağıyla birlikte kontrol edilmiştir.',
    category: 'KUL', tags: ['geleneksel ev', 'müze', 'Cahit Sıtkı Tarancı', 'bazalt'],
    summary: 'Şair Cahit Sıtkı Tarancı’nın doğduğu, avlulu geleneksel Diyarbakır evi.',
    story: {
      heading: 'Avluya açılan dört mevsimlik ev',
      body: 'Kültür Portalı evi 1733’e tarihler ve Cahit Sıtkı Tarancı’nın 1910’da burada doğduğunu kaydeder. Bazalt yapılı konut, merkezî avlu çevresinde dört kanat halinde düzenlenmiştir; yazlık, kışlık, ilkbaharlık ve sonbaharlık bölümler ev yaşamının mevsimlerle kurduğu ilişkiyi gösterir. Ev 1974’te kültür müzesi olarak ziyarete açılmıştır.',
      sources: [sources.taranciMuseum],
    },
    photo: photo('/assets/cahit-sitki-taranci.jpg', 'Cahit Sıtkı Tarancı Müzesi’nin Diyarbakır’daki bazalt cepheli avlulu evi', 'Kaya Elifnur 72', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Cahit_S%C4%B1tk%C4%B1_Taranc%C4%B1_M%C3%BCzesi.jpg'),
  },
  {
    id: 'keci-burcu', name: 'Keçi Burcu', shortName: 'Keçi Burcu', district: 'Sur · güney surları',
    coordinates: [37.9054544, 40.2368742], coordinateSource: osmCoordinate([37.9054544, 40.2368742], { type: 'node', id: 3350749882 }),
    coordinateNote: 'OpenStreetMap’te adlandırılmış burç noktası; sur envanterindeki Keçi Burcu açıklamasıyla eşleştirildi.',
    category: 'KUL', tags: ['Mervani', 'sur burcu', 'taş mimari'],
    summary: 'Dicle Vadisi’ne bakan güney sur hattında, Mervaniler dönemine tarihlenen burç.',
    story: {
      heading: 'Kayalık kıyıda yükselen Mervani burcu',
      body: 'Kültür Portalı sur envanteri Keçi Burcu’nu Mervaniler dönemine tarihler. Kayalık alan üzerine kurulan dairesel burç iki katlıdır. İç mekâna merdivenle inilir; envanterde Mervani kitabesi, sütunlarla gelişen iç bölüm ve tonozlu örtü anlatılır. Burç, savunma yapısının yanı sıra sur hattının Dicle vadisine açılan mimari eşiklerinden biridir.',
      sources: [sources.keciBastion],
    },
    photo: photo('/assets/keci-burcu.jpg', 'Diyarbakır surlarındaki Keçi Burcu ve dış cephe', 'İbrahimtrn00', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Ke%C3%A7i_Burcu_Diyarbak%C4%B1r_Surlar%C4%B1.jpg'),
  },
  {
    id: 'meryem-ana-kilisesi', name: 'Meryem Ana Süryani Kadim Kilisesi', shortName: 'Meryem Ana Kilisesi', district: 'Sur · Lalebey',
    coordinates: [37.9089164, 40.230646], coordinateSource: osmCoordinate([37.9089164, 40.230646], { type: 'node', id: 3050760634 }),
    coordinateNote: 'OpenStreetMap’te adlandırılmış kilise noktası; Kültür Portalı adresiyle (Lalebey, Uçak Sokak) eşleştirildi.',
    category: 'KUL', tags: ['Süryani mirası', 'kilise', 'inanç tarihi'],
    summary: 'Lalebey’de yüzyıllar boyunca onarım ve kullanım katmanları taşıyan Süryani kilisesi.',
    story: {
      heading: 'Farklı dönemlerin izlerini taşıyan ibadet yapısı',
      body: 'Kültür Portalı kiliseyi 3. yüzyıla tarihler; yapının zaman içinde onarıldığını, Bizans döneminden bir mihrabı ve Roma biçimli bir kapıyı kaydeder. Kurumsal envanter burayı Süryani Kadim Yakubi geleneğinin önemli kiliselerinden biri olarak tanımlar. Bu tarih, yapının başlangıcına ilişkin envanter bilgisidir; bugün görülen her bölümün aynı döneme ait olduğu anlamına gelmez.',
      sources: [sources.meryemChurch],
    },
    photo: photo('/assets/meryem-ana-kilisesi.jpg', 'Diyarbakır Meryem Ana Süryani Kadim Kilisesi’nin taş cephe ve girişi', 'Dosseman', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Diyarbak%C4%B1r_Virgin_Mary_Church_2909.jpg'),
  },
  {
    id: 'dort-ayakli-minare', name: 'Dört Ayaklı Minare · Şeyh Mutahhar Camii', shortName: 'Dört Ayaklı Minare', district: 'Sur · Savaş Mahallesi',
    coordinates: [37.91064, 40.23765], coordinateSource: { label: 'OpenStreetMap · Şeyh Mutahhar Camii alanı · way 302866276', url: 'https://www.openstreetmap.org/way/302866276' },
    coordinateNote: 'OpenStreetMap’teki cami alanı koordinatı; minarenin ayrı noktasını değil, cami ve minare alanını yaklaşık olarak gösterir.',
    category: 'KUL', tags: ['Akkoyunlu', 'cami', 'minare', 'taş mimari'],
    summary: 'Şeyh Mutahhar Camii’nin dört sütun üzerinde yükselen minaresi.',
    story: {
      heading: 'Şeyh Mutahhar Camii’nin dört sütunlu minaresi',
      body: 'Kültür ve Turizm Bakanlığı, yapıyı Şeyh Mutahhar Camii adıyla kaydeder ve minaresinin kaideden külaha kadar taş bezemelerle işlendiğini belirtir. GAP Bölgesi Turizm Master Planı, minarenin dört sütun üzerine oturduğunu ve halk arasında Dört Ayaklı Minare diye bilindiğini aktarır. Tarihlendirme ve banilik hakkındaki yayınlar farklılaşabildiğinden burada kesin yıl iddiası kurulmamıştır.',
      sources: [sources.fourPillaredMinaret],
    },
    photo: photo(
      'https://commons.wikimedia.org/wiki/Special:FilePath/D%C3%B6rt_Ayakl%C4%B1_Minare.jpg?width=1280',
      'Dört Ayaklı Minare’yi tarihî kent dokusu içinde gösteren 2022 tarihli görünüm',
      'H.H.ALMAS',
      'CC BY-SA 4.0',
      'https://commons.wikimedia.org/wiki/File:D%C3%B6rt_Ayakl%C4%B1_Minare.jpg',
      'Commons künyesi dosyayı Dört Ayaklı Minare olarak tanımlar. Görüntü yapının sokak içindeki konumunu ve çevresini birlikte gösterir; özgün çözünürlük kaynağa aittir.',
      'photo',
      '2022-10-04',
    ),
    photos: [
      photo(
        'https://commons.wikimedia.org/wiki/Special:FilePath/Diyarbak%C4%B1r_Sheikh_Matar_Mosque_2812.jpg?width=1280',
        'Dört ayaklı minareyi dört sütunu ve cami cephesiyle gösteren 2005 tarihli fotoğraf',
        'Dick Osseman (Dosseman)',
        'CC BY-SA 4.0',
        'https://commons.wikimedia.org/wiki/File:Diyarbak%C4%B1r_Sheikh_Matar_Mosque_2812.jpg',
        'Fotoğraf sayfasındaki açıklama minareyi dört sütun üzerinde açıkça tanımlar; kaynak sayfası çekim tarihini, fotoğrafçıyı ve lisansı verir.',
        'photo',
        '2005-09-24',
      ),
      photo(
        'https://commons.wikimedia.org/wiki/Special:FilePath/Diyarbakir-Four_Legs_Minaret.jpeg?width=960',
        'Dört Ayaklı Minare’nin 2009 tarihli sokak görünümü',
        'Hansm (Wikivoyage Shared)',
        'CC BY-SA 3.0',
        'https://commons.wikimedia.org/wiki/File:Diyarbakir-Four_Legs_Minaret.jpeg',
        'Kaynak sayfası anıtı açıkça tanımlar; özgün dosya 2009-08-18 tarihli olarak künyelenmiştir.',
        'photo',
        '2009-08-18',
      ),
      photo(
        'https://commons.wikimedia.org/wiki/Special:FilePath/Diyarbak%C4%B1r_Sheikh_Matar_Mosque_Minaret_in_2024_7019.jpg?width=1280',
        'Dört Ayaklı Minare’nin yan yüzündeki yazıyı gösteren yakın ayrıntı, 2024',
        'Dick Osseman (Dosseman)',
        'CC BY-SA 4.0',
        'https://commons.wikimedia.org/wiki/File:Diyarbak%C4%B1r_Sheikh_Matar_Mosque_Minaret_in_2024_7019.jpg',
        'Commons açıklaması minarenin yan yüzündeki yazıyı belirtir; kaynak koordinatı atlasın minare işaretiyle birkaç metre içindedir.',
        'photo',
        '2024-10-12',
      ),
    ],
  },
];

const allSongs: Song[] = [
  {
    id: 'suzan-suzi',
    title: 'Kırklar Dağı’nın Düzü',
    alternateTitle: 'Suzan Suzi',
    repertory: 'TRT repertuvarı · Diyarbakır yöresi · Repertükül no. 2374',
    performer: 'Nurettin Rençber',
    recording: 'Resmî sanatçı kanalı · 2021',
    audioId: 'Dt3IIwkJj-Q',
    audioUrl: sources.suzanMusic.url,
    storyHeading: 'Aynı türkü çevresinde iki ayrı anlatı',
    story: '“Kırklar Dağı’nın Düzü”, Suzan Suzi adıyla da bilinir ve birden fazla sözlü anlatı koluyla yaşar. Yaygın rivayet, Suzi ile Adil’in aşkını ve Dicle’deki trajik sonu anlatır. İstanbul Üniversitesi tezinde Şeyhmus Diken’in Abdülsettar Hayati Avşar’dan aktardığı 1947 kazası anlatısı da yer alır. Aşağıdaki iki varyant, türküyle birlikte aktarılan farklı hikâyeleri gösterir.',
    storySources: [sources.kirklarLegendAnalysis, sources.kirklarFolkloreStudy, sources.kirklarThesis, sources.guvenThesis],
    storyVariants: [
      { heading: 'Halk rivayeti · Suzi ve Adil', body: 'Çimen Kaçmaz’ın aktardığı varyantta, çocuğu olmayan varlıklı Süryani aile Kırklar Ziyareti’nde adak diler; doğan kızları Suzi her doğum gününde ziyaret yerine götürülür. Suzi, Müslüman komşularının oğlu Adil’e âşık olur. Bir ziyaret günü ikisi birlikte kaçar; rivayetin trajik sonunda Suzi On Gözlü Köprü yakınında Dicle’de boğulur, Adil ise aklını yitirir. Bu öykü efsane olarak aktarılır, olay kaydı olarak değil.', certainty: 'Çimen Kaçmaz’ın Hayreddin Kızıl’dan aktardığı sözlü efsane, s. 109; tarihsel belge değildir.', sources: [sources.kirklarLegendAnalysis, sources.kirklarFolkloreStudy] },
      { heading: '1947 kazası · Avşar’dan aktarılan sözlü tarih', body: 'İstanbul Üniversitesi tezinde Şeyhmus Diken’in, olayın tanığı Abdülsettar Hayati Avşar’dan aldığı anlatı yer alır. Nakif, arkadaşları ve bir yüzbaşının eşi ile baldızının da bulunduğu yedi kişilik grup önce Samanoğlu (Gazi) Köşkü çevresine, ardından Kırklar Dağı’na gider. Dönüşte Dicle’nin suyu yükselmiştir. Avşar’ın anlatımında araç On Gözlü Köprü’den nehre düşer ve gruptaki yedi kişi boğulur. Bu sözlü tarih aktarımı, Suzi ile Adil’in aşkını anlatan halk rivayetinden ayrı bir varyanttır.', certainty: 'Şeyhmus Diken’in Abdülsettar Hayati Avşar’dan aktardığı sözlü tarih anlatısı.', sources: [sources.kirklarThesis, sources.guvenThesis] },
    ],
    placeLinks: [
      { placeId: 'kirklar', status: 'başlıkta açıkça geçiyor', confidence: 'yüksek', evidence: 'Kırklar Dağı adı türkü başlığında geçer.' },
      { placeId: 'on-gozlu', status: 'sözlü anlatı bağı', confidence: 'orta', evidence: 'On Gözlü Köprü yakınındaki ölüm yalnızca Suzan Suzi halk rivayetinin bir kolunda anlatılır; bağımsız olay kaydı olarak doğrulanmadı.' },
    ],
      sources: [sources.kirklarLegendAnalysis, sources.kirklarFolkloreStudy, sources.kirklarThesis, sources.guvenThesis, sources.suzanMusic, sources.erdag],
  },
  {
    id: 'mardin-kapi',
    title: 'Mardin Kapı Şen Olur',
    repertory: 'TRT repertuvarı · no. 2200 · Diyarbakır · kaynak kişi: Celal Güzelses',
    performer: 'Arzu Kuş',
    recording: 'TRT Radyo · Ankara Radyosu Radyo Sanatçıları Türk Halk Müziği Konseri · 2015',
    compositionCredit: 'Beste ve söz künyeleri kaynaklarda farklı aktarılıyor; kesin besteci ve söz yazarı doğrulanamadı.',
    audioId: '0gnfulgFbng',
    audioUrl: sources.mardinMusic.url,
    storyHeading: 'Varyantlar, diller ve sözlü anlatı',
    story: 'İTÜ’de yayımlanan müzikoloji çalışması, türkünün Türkçe varyantını Süryanice “Tarço d-Marde Şaynoyo” söyleyişiyle birlikte ele alır. Çalışma bu varyant adını “Dağ kapının taşları” diye çevirir ve Türkçe sözlerdeki kapı adlarıyla karşılaştırır.\n\nRepertükül’de aktarılan Recep Serttaş ile Güle’nin sevda öyküsü sözlü anlatı olarak kaydedilmiştir; bağımsız tarihî belgeyle doğrulanmış değildir. Beste ve söz sahipliği konusunda kaynak künyeleri birbiriyle tam uyuşmadığından bu sayfa belirli bir besteci iddiası kurmaz.',
    storySources: [sources.mardinSuryaniStudy, sources.mardinOralHistory, sources.mardinComposerCredit],
    placeLinks: [
      { placeId: 'mardin-kapi', status: 'başlıkta açıkça geçiyor', confidence: 'yüksek', evidence: 'Mardin Kapı adı TRT repertuvarındaki eser başlığında açıkça yer alır.' },
    ],
    sources: [sources.contentAnalysisThesis, sources.mardinOralHistory, sources.erdag, sources.mardinMusic, sources.mardinComposerCredit],
  },
  {
    id: 'uc-kardestik-geyik-avina',
    title: 'Üç Kardeştik Gettik Geyik Avına',
    alternateTitle: 'Geyik Avı',
    repertory: 'TRT Türk Halk Müziği repertuvarı · no. 2194 · Diyarbakır · kaynak kişi: Celal Güzelses',
    performer: 'Celal Güzelses · Zülküf Altan',
    recording: 'Diyarbakır Valiliği · TRT Arşiv kaydı',
    audioId: 'CncjW6l3c5I',
    audioUrl: sources.geyikAvinaMusic.url!,
    storyHeading: 'Karacadağ’a uzanan av ve kardeş acısı',
    story: 'Repertükül’de Vedat Güldoğan’a atfedilen derleme anlatısına göre, Diyarbakırlı bir avcı topluluğu hafta sonu Karacadağ’a gider. Geyik sürüsünün peşindeki av sırasında Halil’in tüfeğinden çıkan kurşun ağabeyi Ramazan’ı ölümcül biçimde yaralar. Ramazan’ın cenazesi Diyarbakır’a getirilir; aylar sonra aile Halil’den dul kalan yengesiyle evlenmesini ister. Halil bunu kabul etmez, yengesiyle kardeşlik bağını korur ve sonunda kentten ayrılır. Derleme, kardeş acısını ve geride kalanların yasını türkünün anlatısıyla ilişkilendirir. Bu sözlü hikâye, Seniha Güran’dan derlendiği belirtilen anlatı koludur.',
    storySources: [sources.geyikAvinaRecord, sources.contentAnalysisThesis],
    storyVariants: [
      { heading: 'Akademik içerik çözümlemesi', body: 'İçerik analizi çalışması av ve yaralanma imgelerini sevda ile etkilenme duygusunun mecazlı anlatımı olarak yorumlar. Bu okuma, Repertükül’de aktarılan kardeş acısı anlatısından ayrıdır.', certainty: 'Çimen Kaçmaz’ın türkü içerik analizi.', sources: [sources.contentAnalysisThesis] },
    ],
    placeLinks: [
      { placeId: 'karacadag', status: 'sözlü anlatı bağı', confidence: 'orta', evidence: 'Karacadağ bağlantısı yalnızca Repertükül’de aktarılan sözlü hikâyede geçer; türkü başlığı ve sözleri belirli bir dağ adı vermiyor.' },
    ],
    sources: [sources.geyikAvinaRecord, sources.contentAnalysisThesis, sources.geyikAvinaMusic, sources.erdag],
  },
  {
    id: 'haram-sudan-atladim',
    title: 'Haram Sudan Atladım',
    alternateTitle: 'Haramsu’dan Atladım',
    repertory: 'TRT repertuvarı · no. 2225 · Diyarbakır · kaynak kişi: Cemil Değer · derleyen: Recep Kaymak · notaya alan: Mehmet Özbek',
    performer: 'Recep Kaymak',
    recording: 'Diyarbakır Valiliği · TRT Arşiv kaydı',
    audioId: 'idOdcWB1Awk',
    audioUrl: sources.haramsuMusic.url,
    storyHeading: 'Haramsu’dan atlama geleneği ve ayrılık türküsü',
    story: 'Türkünün anlatıcısı, muradına erişmek için Haramsu’dan atladığını söyler; ardından sevdiğinin elinden alınışını ve ayrılığa karşı duyduğu öfkeyi dile getirir. Urfa Kapı ile Haramsu adları sevda anlatısını Diyarbakır’ın eski kent coğrafyasına yerleştirir. Çimen Kaçmaz’ın içerik çözümlemesi, anlatıdaki suya atlama ve dilek temasını toplumsal engeller, kavuşamama ve isyan duygularıyla birlikte yorumlar. TRT repertuvarı eseri 2225 numarayla kaydeder; Diyarbakır Valiliği’nin yayımladığı TRT Arşiv icrasında Recep Kaymak seslendirir.',
    storySources: [sources.contentAnalysisThesis, sources.haramsuSong, sources.haramsuMusic],
    storyVariants: [
      { heading: 'Haramsu geleneği', body: 'Diyarbakır’da Tarım dergisindeki yerel kültür aktarımı, dileği olan kadın ve kızların çarşamba günleri Haramsu kanallarından atladığını anlatır. Aynı kaynak, kanalın Mardin Kapı ile Urfa Kapı arasındaki akışını, Yedikardeş Burcu yakınında sur dışına çıkışını ve suyunun bir bölümünün Hevsel bahçelerini sulamasını kaydeder.', certainty: 'Diyarbakır İl Tarım ve Orman Müdürlüğü dergisindeki folklor ve kent tarihi anlatısı.', sources: [sources.hevselFolklore, sources.haramsuFolkloreStudy] },
    ],
    placeLinks: [
      { placeId: 'mardin-kapi', status: 'bağlamsal durak', confidence: 'düşük', evidence: 'Türkü Urfa Kapı’yı ve Haramsu’yu anar. Mardin Kapı bağlantısı, Haramsu kanalının su ağına dair dolaylı coğrafi çıkarımdır; sözlerde Mardin Kapı geçmez.' },
    ],
    sources: [sources.contentAnalysisThesis, sources.haramsuSong, sources.haramsuFolkloreStudy, sources.hevselFolklore, sources.haramsuMusic],
  },
  {
    id: 'yeni-kapi',
    title: 'Yeni Kapıda Atlılar',
    repertory: 'TRT repertuvarı · no. 3022 · Diyarbakır',
    performer: 'Oğuz Aksaç (Ahenk Müzik kaydı); gömülü TRT Radyo alternatifi Şeyhmus Esenkuş',
    recording: 'TRT Radyo · Şeyhmus Esenkuş (resmî alternatif icra)',
    audioId: 'cgZnFlEvzT8',
    audioUrl: sources.newGateOfficialVideo.url,
    storyHeading: 'Yeni Kapı adı ve türkü anlatısı',
    story: 'TRT repertuvarında Diyarbakır yöresine kaydedilen eserin başlığı Yeni Kapı’yı açıkça anar. Başlıkta atlılar geçse de, eldeki güvenilir repertuvar ve akademik kaynaklar belirli kişileri, yaşanmış bir olayı ya da gerçek bir atlı güzergâhını doğrulamıyor. Bu nedenle Necla ile Harun anlatısı bu kayıtta kullanılmıyor.',
    storySources: [sources.contentAnalysisThesis, sources.erdag, sources.newGateHistory],
    storyVariants: [
      { heading: 'Türküdeki söz ve yer adı', body: 'Repertuvar kaynağı türküyü Diyarbakır yöresine kaydeder. Yeni Kapı söz ve başlıkta geçer; atlıların kimliği ve gerçek rotası belirtilmez.', certainty: 'Repertuvar künyesi ile sözlü öykü ayrı kanıt türleridir.', sources: [sources.contentAnalysisThesis, sources.erdag] },
    ],
    placeLinks: [
      { placeId: 'yeni-kapi', status: 'başlıkta açıkça geçiyor', confidence: 'yüksek', evidence: 'Yeni Kapı adı türkü başlığında geçer; atlılar ve sevda anlatısı eserin hikâyesini kurar.' },
    ],
    sources: [sources.contentAnalysisThesis, sources.erdag, sources.newGateHistory, sources.newGateAmazonMusic, sources.newGateMusic],
  },
  {
    id: 'bulbulun-kanadi-sari',
    title: 'Bülbülün Kanadı Sarı',
    repertory: 'TRT repertuvarı · no. 2180 · Diyarbakır · kaynak kişi: Celal Güzelses',
    performer: 'Celal Güzelses',
    recording: 'Odeon Türkiye · taş plak arşiv aktarımı',
    audioId: 'h2C12mjGr3U',
    audioUrl: sources.bulbulMusic.url,
    storyHeading: 'Kafesten kaçan bir bülbülün anlatısı',
    story: 'Repertükül’de aktarılan hikâye kolunda Diyarbakırlı esnaf Hasan Efendi’nin çok sevdiği bülbül, bir ev toplantısı sırasında açık pencereden uçar. Rivayete göre yaşanan kayıp, Cemil Şallı’ya türküyü yaktırır; Celal Güzelses daha sonra plağa okur. Bu olay örgüsü repertuvar çevresinde aktarılan bir sözlü anlatıdır; bağımsız tarih belgesi olarak doğrulanmış değildir. Türkünün derleme künyesi, kaydın Celal Güzelses’in plak icrasından alınıp Mehmet Özbek tarafından notaya geçirildiğini belirtir.',
    storyVariants: [
      { heading: 'Türkünün sözlü hikâyesi', body: 'Bir bülbülün evden uçup kaybolması, anlatıda sahibinin duyduğu ayrılık duygusunu kuşun ötüşüyle birleştirir. Bülbülün kaçışı ve türkünün yakılma zamanı için bağımsız arşiv kaydı sunulmamıştır.', certainty: 'Repertükül’de Vedat Güldoğan’ın Diyarbakır Kültürü kitabına atıfla aktarılan rivayet.' },
      { heading: 'Repertuvar kaydı', body: 'TRT kaydı eseri Diyarbakır yöresine yazar; kaynak icra Celal Güzelses’in plak kaydıdır, notaya alan Mehmet Özbek’tir.', certainty: 'Repertuvar künyesi; olay anlatısından ayrı belge türü.' },
    ],
    placeLinks: [],
    sources: [sources.bulbulSong, sources.bulbulMusic],
  },
  {
    id: 'yeni-kapi-hancepek',
    title: 'Yeni Kapı Hançepek',
    repertory: 'TRT Müzik Dairesi repertuvarı · no. 2219 · Diyarbakır · nota: Mehmet Özbek',
    performer: 'Celal Güzelses',
    recording: 'İzinli/gömülebilir kayıt doğrulanmadı.',
    audioUrl: sources.newGateHancepekThesis.url,
    audioAvailable: false,
    storyHeading: 'Üç yer adı ve bir sevda söyleyişi',
    story: 'İnönü Üniversitesi’nde 2019’da sunulan tez, eseri Diyarbakır müzik repertuvarı içinde nota örneği olarak verir. Bu kaynak Hançepek ve Yeni Kapı adlarının repertuvarla ilişkisini destekler. Bağımsız bir yaşanmış aşk olayı veya doğrulanmış ses yayını belirlenemediği için ek öykü ya da dinleme kaydı gösterilmiyor.',
    storySources: [sources.newGateHancepekThesis],
    placeLinks: [
      { placeId: 'yeni-kapi', status: 'sözlerinde doğrudan geçiyor', confidence: 'yüksek', evidence: 'Türkü başlığında Yeni Kapı adı geçer; 2019 İnönü Üniversitesi tezinde eser nota örneğiyle kayıtlıdır.' },
      { placeId: 'surici-sokaklari', status: 'sözlerinde doğrudan geçiyor', confidence: 'yüksek', evidence: 'Başlıktaki Hançepek adı tezde repertuvar eserinin adı olarak geçer; pin belirli bir ev/sokağı değil Suriçi-Hançepek durağını gösterir.' },
    ],
    sources: [sources.newGateHancepekThesis],
  },
  {
    id: 'carsida-bal-var',
    title: 'Çarşıda Bal Var',
    repertory: 'TRT repertuvarı · no. 514 · Diyarbakır · kaynak kişi: Selahattin Mazlumoğlu',
    performer: 'Bedri Ayseli',
    recording: 'Diyarbakır Valiliği · TRT Arşiv kaydı',
    audioId: 'og12fREqhq0',
    audioUrl: sources.bazaarMusic.url,
    storyHeading: 'Çarşıdan sevda haberine',
    story: 'Türkünün anlatısı belirli bir kişinin tarihî olayı değil; çarşı sözcükleri, yiyecek adları ve yâr ile haberleşme motifleri çevresinde kurulan hareketli bir sevda sahnesidir. Repertükül kaydında eser Diyarbakır yöresine yazılır, kaynak kişi Selahattin Mazlumoğlu ve derleyen Muzaffer Sarısözen olarak verilir. Sözlerdeki “çarşı” adı belirli bir Diyarbakır hanı veya sokağı tanımlamaz; bu nedenle atlas bir tarihî mekânı kesin bağlantı gibi işaretlemez.',
    storyVariants: [
      { heading: 'Sözlü anlatının sahnesi', body: 'Anlatıcı, çarşıdaki ürünlerden ve yâre gönderilen meyveden söz ederek gündelik alışverişi flört ve haberleşme imgesine dönüştürür. Bu, sözlerden çıkarılan kısa anlatı çözümlemesidir; belgelenmiş gerçek kişi hikâyesi değildir.', certainty: 'Yorum, repertuvar kaydındaki söz akışına dayanır; belirli pazar yeri saptanmamıştır.' },
    ],
    placeLinks: [
      { placeId: 'hasan-pasa-hani', status: 'bağlamsal durak', confidence: 'düşük', evidence: 'Türküde çarşı alışverişi ve ürünleri anlatılır; belirli bir han adı geçmediği için ilişki yalnız tarihî çarşı bağlamıdır.' },
      { placeId: 'suluklu-han', status: 'bağlamsal durak', confidence: 'düşük', evidence: 'Han, tarihî çarşı dokusundadır; türkü sözleri Sülüklü Han’ı olay yeri olarak göstermez.' },
    ],
    sources: [sources.bazaarSong, sources.bazaarMusic, sources.erdag],
  },
  {
    id: 'diyarbakir-dort-kose',
    title: 'Diyarbakır Dört Köşe',
    repertory: 'TRT repertuvarı · no. 2184 · Diyarbakır · kaynak kişi: Celal Güzelses',
    performer: 'Diyarbakır korosu',
    recording: 'Diyarbakır Valiliği · TRT Arşiv korosu',
    audioId: 'AebU4B3BOw8',
    audioUrl: sources.fourCornersMusic.url,
    storyHeading: 'Şehrin dört köşesinde aranan yâr',
    story: 'Repertuvar yayını, türküyü Celal Güzelses’in plak icrasından aktarır. Sözlerde anlatıcı, Diyarbakır’ı ve yolları sevgilisini aramanın çevresi olarak kurar; beklenen yârın her akşam gelişinin kesilmesi özlem ve ayrılık duygusunu büyütür. Bu nedenle türkü şehir belleğine ve hasret temasına bağlıdır. Kaynaklarda belirli bir kapı, ev veya yaşanmış kişinin adresi doğrulanmadığından ilişkiyi tek bir harita noktasına sabitlemiyoruz.',
    storyVariants: [
      { heading: 'Repertuvar ve söz anlatısı', body: 'Eserin Diyarbakır yöresi, kaynak kişisi ve plak derlemesi repertuvar künyesinde belirtilir. Hikâye özeti, repertuvar yayınına alınmış sözlerdeki arama ve ayrılık temasını açıklar; tarihsel bir olay iddiası taşımaz.', certainty: 'TRT repertuvar yayını ile söz anlatısının yorumu.' },
    ],
    placeLinks: [],
    sources: [sources.fourCornersSong, sources.fourCornersMusic],
  },
  {
    id: 'aglama-yar-aglama',
    title: 'Ağlama Yar Ağlama',
    alternateTitle: 'Ağlama Yâr Ağlama',
    repertory: 'TRT repertuvarı · no. 2171 · Diyarbakır · kaynak kişi: Celal Güzelses',
    performer: 'Muzaffer Ertürk',
    recording: 'Diyarbakır Valiliği · TRT Arşiv kaydı',
    audioId: 'ZeBNkJe87VQ',
    audioUrl: sources.aglamaMusic.url,
    storyHeading: 'Ayrılığa seslenen bir ağıt dili',
    story: 'Repertükül kaydı eseri Diyarbakır yöresine yazar; kaynak kişi Celal Güzelses, notaya alan Mehmet Özbek’tir ve kayıt plak icrasından derlenmiştir. Sözlerde anlatıcı, sevdiğine teselli verirken ayrılığın, bekleyişin ve hastalık kaygısının içinde konuşur. Repertuvar kaynağında belirli bir gerçek kişinin başından geçmiş olay olarak doğrulanmış bir hikâye yoktur; burada sunulan özet sözlerdeki duygu ve anlatıcıya dayanır.',
    storyVariants: [
      { heading: 'Repertuvar kaydı', body: 'Eser TRT repertuvarında 2171 numarasıyla yer alır; kaynak kişi Celal Güzelses, derleme plak kaydı ve notaya alan Mehmet Özbek olarak belirtilir.', certainty: 'Müzik repertuvarı künyesi; yaşanmış olay iddiası değildir.' },
      { heading: 'Türküdeki anlatıcı', body: 'Anlatıcı sevdiğine ağlamamasını söyler, özlem ve hastalık imgeleriyle kavuşma isteğini dile getirir. Dizeler belirli bir yer veya kişiyi saptamaz.', certainty: 'Sözlerden yapılan kısa anlatı okuması; tarihsel biyografi değildir.' },
    ],
    placeLinks: [],
    sources: [sources.aglamaSong, sources.aglamaMusic, sources.erdag],
  },
  {
    id: 'diyarbekir-sad-akar',
    title: 'Diyarbekir Şad Akar',
    alternateTitle: 'Hele Yâr Zalim Yâr',
    repertory: 'TRT repertuvarı · no. 559 · Diyarbakır · kaynak kişi: Cemil Cankat',
    performer: 'Diyarbakır korosu',
    recording: 'Diyarbakır Valiliği · TRT Arşiv korosu',
    audioId: '90z8aaUHW4w',
    audioUrl: sources.sadAkarMusic.url,
    storyHeading: 'Şad akan nehir ve uzakta kalan yâr',
    story: 'Dicle Üniversitesi içerik analizinde eser, Diyarbakırlı bir anlatıcının sevda ve özlem sahnesi olarak okunur. Anlatıcı önce Diyarbakır’ın güzellerine hayranlığını dile getirir; ardından uzakta kalan sevgilinin yüzünü görmeye duyduğu isteği ve gece düşüncesinde onun nasıl uyuduğunu merak edişini anlatır. Repertükül, “şad” kelimesini hem sevinç hem büyük nehir anlamıyla açıklar ve türküde Dicle’ye bağlar. Böylece kent, nehir ve uzakta kalan yâr aynı özlem anlatısında birleşir.',
    storySources: [sources.contentAnalysisThesis, sources.sadAkarSong],
    storyVariants: [
      { heading: 'İki anlamlı “şad”', body: 'Repertükül notunda kelimenin “sevinçli” ve “büyük nehir” anlamları birlikte verilir; türküye özel açıklama Dicle’yi işaret eder.', certainty: 'Kaynak notundaki dil açıklaması; belirli bir harita noktasına kanıt oluşturmaz.', sources: [sources.sadAkarSong] },
    ],
    placeLinks: [
      { placeId: 'dicle', status: 'bağlamsal durak', confidence: 'düşük', evidence: 'Dicle adı başlıkta veya sözde doğrudan geçmez; bağ, ikincil repertuvar açıklamasının “şad akar” imgesini nehirle ilişkilendirmesine dayanır.' },
    ],
    sources: [sources.contentAnalysisThesis, sources.sadAkarSong, sources.sadAkarMusic],
  },
  {
    id: 'meclisinde-mail-oldum',
    title: 'Meclisinde Mail Oldum',
    alternateTitle: 'Ben Bir Kaşı Karaya',
    repertory: 'TRT repertuvarı · no. 2201 · Diyarbakır · kaynak kişi: Celal Güzelses',
    performer: 'Kubilay Dökmetaş',
    recording: 'Diyarbakır Valiliği · TRT Arşiv kaydı',
    audioId: 'HgfXxD22fi8',
    audioUrl: sources.meclisMusic.url,
    storyHeading: 'Bir dost meclisinde başlayan sevda',
    story: 'Repertükül’ün Vedat Güldoğan’ın Diyarbakır Kültürü kitabından aktardığı hikâyede, Haluk adlı genç bir erkek dost toplantısında tanıştığı Nalan’a gönlünü kaptırır. Aile ve arkadaşları buluşmaları kolaylaştırmaya çalışır; Nalan’ın ailesi Diyarbakır’dan ayrılınca iki genç bir daha görüşemez. Bu, repertuvar kaydına eşlik eden sözlü hikâye koludur; bağımsız nüfus, gazete veya arşiv belgesiyle doğrulanmış bir olay olarak sunulmuyor.',
    storyVariants: [
      { heading: 'Sözlü hikâye aktarımı', body: 'Repertükül, anlatıyı Seniha Güran ve Şahin Cizrelioğlu adlı kaynak kişilerden derlendiğini belirterek aktarır. Hikâyedeki kişiler ve olaylar sözlü anlatı künyesiyle birlikte okunmalıdır.', certainty: 'Sözlü kültür aktarımı; bağımsız tarihsel doğrulama değildir.' },
      { heading: 'Repertuvar künyesi', body: 'Eser Diyarbakır yöresinde 2201 numarayla kayıtlıdır; kaynak kişi Celal Güzelses, derleyen plak kaydı, notaya alan Mehmet Özbek’tir.', certainty: 'Repertuvar bilgisi, türkü öyküsünden ayrı kaynak türüdür.' },
    ],
    placeLinks: [],
    sources: [sources.meclisSong, sources.meclisMusic, sources.erdag],
  },
  {
    id: 'yeni-kapinin-yokusu',
    title: 'Yeni Kapının Yokuşu',
    alternateTitle: 'Yenide Kapının Yokuşu',
    repertory: 'TRT repertuvarı · no. 2220 · Diyarbakır · kaynak kişi: Selahattin Mazlumoğlu',
    performer: 'Muzaffer Ertürk',
    recording: 'TRT Dinle · resmî katalog kaydı',
    audioUrl: sources.newGateSlopeMusic.url!,
    storyHeading: 'Yokuşta kalan bir sevda sesi',
    story: 'Dicle Üniversitesi tezindeki çözümlemede anlatıcı, sevdiğinin bakışına kapılmış fakat ona kavuşamamış bir âşıktır. Hayranlıkla başlayan sesleniş, karşılık bulmayan istekle siteme ve ayrılık kederine dönüşür. Gözyaşı ve yanma imgeleri, sevdanın yoğunluğunu artırır. “Yeni Kapının Yokuşu” adı, bu özlem ezgisini Yeni Kapı çevresinin kent belleğine yerleştirir.',
    storySources: [sources.contentAnalysisThesis, sources.newGateSlopeMusic],
    storyVariants: [
      { heading: 'Kavuşamama ve yokuş imgesi', body: 'Anlatıcı sevdiğine kavuşamamayı ve bunun yarattığı kederi dile getirir; yokuş adı sevda anlatısının kent çerçevesidir.', certainty: 'İçerik çözümlemesi, s. 63–64.', sources: [sources.contentAnalysisThesis] },
      { heading: 'Repertuvar ve icra', body: 'Türkü 2220 numarasıyla Diyarbakır yöresine kaydedilmiştir. TRT Dinle kataloğu Muzaffer Ertürk icrasını aynı repertuvar adıyla listeler. TRT katalog kaydı var; site içinde çalınabilecek izinli/gömülebilir kayıt doğrulanmadı.', certainty: 'Repertuvar ve TRT Dinle katalog künyesi.', sources: [sources.contentAnalysisThesis, sources.newGateSlopeMusic] },
    ],
    placeLinks: [
      { placeId: 'yeni-kapi', status: 'başlıkta açıkça geçiyor', confidence: 'yüksek', evidence: 'Başlık Yeni Kapı’nın yokuşunu adlandırır.' },
    ],
    sources: [sources.contentAnalysisThesis, sources.newGateSlopeMusic],
  },
  {
    id: 'seyrantepe-bagliktir',
    title: 'Seyrantepe Bağlıktır',
    repertory: 'Diyarbakır yöresi · kaynak kişi: Gıyas Coşkun · tezde analiz edilen repertuvar eseri',
    performer: 'Şeyhmus Esenkuş',
    recording: 'TRT Dinle · resmî katalog kaydı',
    audioUrl: sources.seyrantepeMusic.url!,
    storyHeading: 'Yer tasviriyle anlatılan ayrılık',
    story: 'Tez, eserdeki bağlık ve ova tasvirlerini yalnızca manzara bilgisi olarak değil, yârini yitiren anlatıcının özlem ve iç sıkıntısıyla birlikte yorumlar. Bu, türkünün sözlü anlatısına dair tematik bir okumadır; Seyrantepe’de yaşandığı belgelenmiş belirli bir olay öyküsü değildir. Aynı yer adını taşıyan farklı yerleşimler bulunduğu ve tez harita üzerinde kesin bir nokta vermediği için türküye sahte bir konum işareti eklenmemiştir.',
    storyVariants: [
      { heading: 'Mekân ve duygu', body: 'İçerik analizinde bağlık, ova ve tepe çevresi; ayrılık temasının duygu coğrafyası olarak değerlendirilir.', certainty: 'Çimen Kaçmaz, 2025, s. 93–94 ve 120; edebî yorum.' },
      { heading: 'Ses kaydı', body: 'Şeyhmus Esenkuş icrası TRT Dinle kataloğunda yer alır. Kayıt bu uygulamada barındırılmaz; dinleme bağlantısı yayıncıya gider.', certainty: 'TRT Dinle resmî katalog sayfası.' },
    ],
    placeLinks: [],
    sources: [sources.seyrantepeSong, sources.seyrantepeMusic, sources.contentAnalysisThesis],
  },
  {
    id: 'diyarbekir-kuceleri',
    title: 'Diyarbekir Küçeleri',
    repertory: 'TRT repertuvarı · no. 3732 · Diyarbakır · kaynak kişi: Gıyas Coşkun',
    performer: 'TRT Diyarbakır Mahallî İcra Topluluğu',
    recording: 'TRT GAP · Mahallî İcra Topluluğu kaydı',
    audioId: 'BUdEdweBZok',
    audioUrl: sources.diyarbekirKuceleriMusic.url!,
    storyHeading: 'Sokakları özlemle hatırlamak',
    story: 'Türkü, Diyarbekir sokaklarını sevilen kişiye duyulan özlem ve ayrılık anlatısının içine alır. Repertükül eseri Diyarbakır yöresine, kaynak kişi Gıyas Coşkun bilgisiyle kaydeder; TRT Diyarbakır Mahallî İcra Topluluğu aynı repertuvar adını seslendirir. “Küçeler” sözü, yârin izini arayan anlatıcının dolaştığı kenti göz önüne getirir. Suriçi’nin dar sokakları bu özlem türküsünün şehir sahnesidir.',
    storySources: [sources.contentAnalysisThesis, sources.diyarbekirKuceleriSong],
    storyVariants: [
      { heading: 'Sokaklarda aranan yâr', body: 'Şehir sokakları, uzakta kalan sevgiliyi arama ve ona kavuşma isteğinin kent imgesine dönüşür.', certainty: 'İçerik çözümlemesi, s. 54–56; tematik özet.', sources: [sources.contentAnalysisThesis] },
      { heading: 'TRT GAP icrası', body: 'TRT Diyarbakır Mahallî İcra Topluluğu eseri “Diyarbekir Küçeleri” adıyla seslendirir.', certainty: 'TRT Diyarbakır Mahallî İcra Topluluğu yayını.', sources: [sources.diyarbekirKuceleriMusic] },
    ],
    placeLinks: [
      { placeId: 'surici-sokaklari', status: 'bağlamsal durak', confidence: 'düşük', evidence: 'Başlık ve sözlerde Diyarbakır sokakları anılır ancak belirli bir Suriçi sokağı verilmez; atlas durağı yalnız temsili kent bağlamıdır.' },
    ],
    sources: [sources.contentAnalysisThesis, sources.diyarbekirKuceleriSong, sources.diyarbekirKuceleriMusic],
  },
  {
    id: 'benusene-gideyim',
    title: 'Benüsen’e Gideyim',
    alternateTitle: 'Benüsen’e Gideyim Yârimi Ben Göreyim',
    repertory: 'TRT repertuvarı · no. 327 · Diyarbakır · kaynak kişi: Cemil Değer',
    performer: 'TRT Arşiv · koro',
    recording: 'Diyarbakır Valiliği · TRT Arşiv kaydı',
    audioId: 'KXDEGZdQlO0',
    audioUrl: 'https://www.youtube.com/watch?v=KXDEGZdQlO0',
    audioFallbackId: 'ySKGmV07mrs',
    audioFallbackSourceUrl: 'https://www.youtube.com/watch?v=ySKGmV07mrs',
    storyHeading: 'Dicle kıyısındaki bahçelere duyulan özlem',
    story: 'Tez, Benüsen’i Yedikardeşler ve Evli Beden burçlarının dışında, Dicle yönündeki yeşil bir mesire alanı olarak tanımlar. Türkünün anlatıcısı sevdiğini görebilmek için Benüsen’e gitmek ister; böylece bahçe ve gezinti yeri özlem anlatısının sahnesine dönüşür. Repertuvar ve tez bu anlatıyı Benüsen adı çevresinde aktarır. Haritadaki durak, aynı adla anılan Ulu Beden Burcu’dur; eski mesire alanının tamamı tek bir işaretle gösterilemez.',
    storySources: [sources.benusenThesis, sources.benusenSong],
    storyVariants: [
      { heading: 'Tezdeki türkü okuması', body: 'Benüsen adı, sevdiği kişiyi görme arzusuyla birlikte anılır. Çimen Kaçmaz, mekânı sur burçlarının dışındaki Dicle kıyısı mesire alanı bağlamında açıklar.', certainty: 'İçerik çözümlemesi; gerçek kişilerin yaşam öyküsü iddiası değildir.', sources: [sources.benusenThesis] },
      { heading: 'Repertuvar ve icra', body: 'Repertükül kaydı eseri 327 numarayla ve kaynak kişi Cemil Değer bilgisiyle listeler. Bedri Ayseli’nin sanatçı kataloğunda aynı eser adıyla icra bulunur.', certainty: 'Repertuvar künyesi ve yayın kaydı.', sources: [sources.benusenSong, sources.benuseneMusic] },
    ],
    placeLinks: [
      { placeId: 'ben-u-sen', status: 'sözlerinde doğrudan geçiyor', confidence: 'yüksek', evidence: 'Benüsen adı türkü başlığında ve sözlerde doğrudan geçer. Pin daha geniş tarihî mesire alanını değil, aynı adla anılan Ulu Beden Burcu’nu gösterir; bu iki coğrafi ölçek aynı nokta değildir.' },
    ],
    sources: [sources.benusenThesis, sources.benusenSong, sources.benuseneMusic],
  },
  {
    id: 'bahcada-yesil-cinar',
    title: 'Bahçada Yeşil Çınar',
    repertory: 'TRT repertuvarı · no. 1769 · Diyarbakır · kaynak kişi: Celal Güzelses',
    performer: 'Adile Kurt Karatepe',
    recording: 'TRT Dinle · resmî katalog kaydı',
    audioUrl: sources.trtDiyarbakirPlaylist.url!,
    storyHeading: 'Gizli sevda ve duyulma korkusu',
    story: 'Çimen Kaçmaz’ın içerik analizinde bahçe ve çınar imgeleri, gizli bir sevda ve bu sevdanın çevre tarafından duyulması kaygısıyla okunur. Türkünün anlatıcısı duygusunu saklamaya çalışır; sözlerdeki gerilim, aşkın toplumsal gözden korunması isteğinden doğar. Bu açıklama türkü sözlerinin tematik yorumudur; kaynaklar belirli bir çiftin gerçek yaşam öyküsünü doğrulamaz. Bahçe adı belirli bir Diyarbakır bahçesini göstermediğinden haritada bir mekânla eşleştirilmemiştir.',
    storyVariants: [
      { heading: 'İçerik analizindeki anlatı', body: 'Tez, sevda ve gizliliği; sırrın duyulması halinde ortaya çıkabilecek sonuçlara ilişkin kaygıyla birlikte ele alır.', certainty: 'Tematik çözümleme; belgelenmiş biyografi değildir.' },
      { heading: 'Repertuvar ve kayıt', body: 'Repertükül kaydı eseri 1769 numarasıyla, kaynak kişi Celal Güzelses ve derleyen/notaya alan Muzaffer Sarısözen bilgileriyle verir. TRT Dinle kataloğunda Adile Kurt Karatepe icrası yer alır.', certainty: 'Künye ve icra bilgileri ayrı kayıt kaynaklarına dayanır.' },
    ],
    placeLinks: [],
    sources: [sources.bahcadaThesis, sources.bahcadaSong, sources.trtDiyarbakirPlaylist],
  },
  {
    id: 'ayvanda-yatan-oglan',
    title: 'Ayvanda Yatan Oğlan',
    repertory: 'TRT repertuvarı · no. 2175 · Diyarbakır · kaynak kişi: Celal Güzelses',
    performer: 'Ramazan Şenses',
    recording: 'TRT Dinle · resmî katalog kaydı',
    audioUrl: sources.trtDiyarbakirPlaylist.url!,
    storyHeading: 'Sevilen kişinin başkasıyla nişanlanması',
    story: 'Tezdeki söz çözümlemesinde anlatıcı, sevdiği kişinin nişanlandığını öğrenir; hayranlık ve kavuşamama duygusu bu haberle hüzne dönüşür. “Ayvan” imgesi ve anlatıcının seslenişi, türkünün şiirsel sahnesini kurar. Bu, sözlerdeki anlatıcının hikâyesidir; belirli bir kişinin başından geçtiği doğrulanmış tarihsel olay olarak sunulmaz. Başlıkta adı geçen ayvanın adresi kaynaklarda saptanmadığı için harita pimi eklenmemiştir.',
    storyVariants: [
      { heading: 'Türkü anlatısının özeti', body: 'Çimen Kaçmaz, eseri sevilen kişiye duyulan hayranlık ve onun başka biriyle nişanlandığının öğrenilmesi çevresinde yorumlar.', certainty: 'Sözlerin içerik analizi; gerçek kişi biyografisi değildir.' },
      { heading: 'Repertuvar ve kayıt', body: 'Repertükül kaydında eser 2175 numarası ve kaynak kişi Celal Güzelses ile listelenir. TRT Dinle kataloğunda Ramazan Şenses icrası bulunur.', certainty: 'Repertuvar künyesi ve yayın kaydı.' },
    ],
    placeLinks: [
      { placeId: 'cahit-sitki-muzesi', status: 'bağlamsal durak', confidence: 'düşük', evidence: '“Ayvan/eyvan” sözcüğü geleneksel ev mimarisini çağrıştırır; türkü kaynakları Cahit Sıtkı Tarancı Evi’ni olay yeri olarak belirtmez.' },
    ],
    sources: [sources.ayvandaThesis, sources.ayvandaSong, sources.trtDiyarbakirPlaylist],
  },
  {
    id: 'biner-paytona-gider-seyrana',
    title: 'Biner Paytona Gider Seyrana',
    repertory: 'Diyarbakır repertuvarı · Çimen Kaçmaz (2025), içerik analizi, s. 32 (basılı s. 22) · kaynak icra: Celal Güzelses',
    performer: 'Erol Köker',
    recording: 'TRT Dinle · resmî katalog kaydı',
    audioUrl: sources.trtEveDonusPlaylist.url!,
    storyHeading: 'Paytonla çıkılan seyran',
    story: 'Tez, “payton” ve “seyran” sözcüklerini bölgesel dil ve gündelik ulaşım kültürü bağlamında açıklar: anlatıcı atlı arabaya binerek gezintiye çıkar. Türküdeki seyran, sevilen kişiyle birlikte geçirilen zamanı ve gezip görme arzusunu taşır. Bu, sözlü anlatının kısa yorumudur; kaynaklar belirli bir güzergâh, tarihî yapı veya yaşanmış çiftin öyküsünü kanıtlamaz. Bu nedenle türkü haritada tek bir durağa bağlanmamıştır. TRT repertuvar numarası bu kaynaklarda doğrulanamadığından belirtilmemiştir.',
    storyVariants: [
      { heading: 'Dil ve gündelik hayat', body: 'İçerik analizi, payton sözcüğünü atlı araba; seyranı ise gezinti/gezme anlamıyla ele alarak eserdeki yerel kullanım biçimlerini kaydeder.', certainty: 'Tezdeki içerik çözümlemesi; belirli rota veya biyografi iddiası değildir.' },
      { heading: 'Kayıt kaynağı', body: 'Erol Köker icrası TRT Dinle’nin resmî kataloğunda eser adıyla listelenir. Site kaydı veya ses dosyasını kopyalamaz; dinleme bağlantısını yayıncıya açar.', certainty: 'Resmî yayın kataloğu; TRT repertuvar numarası teyit edilmemiştir.' },
    ],
    placeLinks: [
      { placeId: 'gazi-kosku', status: 'bağlamsal durak', confidence: 'düşük', evidence: 'Tezdeki “seyran” gezinti temasına karşılık Gazi Köşkü bir kültür durağı olarak önerilir; kaynak türkü rotasını veya burada yaşanmış bir olayı göstermiyor.' },
    ],
    sources: [sources.paytonaThesis, sources.trtEveDonusPlaylist],
  },
  {
    id: 'ogul-bugun-duman-almis-hevseli',
    title: 'Oğul Bugün Duman Almış Hevseli',
    alternateTitle: 'Ay Dıl Ay Dıl',
    repertory: 'Diyarbakır yöresi · kaynak icra: Ayşe Şan (tez kaydı) · repertuvar numarası burada ayrıca doğrulanmadı',
    performer: 'Kubilay Dökmetaş · TRT Arşiv varyantı',
    recording: 'Diyarbakır Valiliği · TRT Arşiv yayını “Ay Dıl Ay Dıl Dilim Yâr”',
    audioId: 'uqQDH5nC8Uw',
    audioUrl: sources.ogulHevselVideo.url!,
    storyHeading: 'Hevsel sisiyle anlatılan ayrılık',
    story: 'Çimen Kaçmaz’ın içerik çözümlemesinde anlatıcı, sevdiği kişiden ayrıldıktan sonra Hevsel’i duman ve sis içinde görür; bahçelerin görünüşü kendi kederini anlatan bir imgeye dönüşür. Bu anlatıda Hevsel adı, ayrılık duygusunu Dicle vadisinin manzarasıyla birleştirir. Tezde incelenen kaynak icra Ayşe Şan’a aittir. Diyarbakır Valiliği’nin TRT Arşiv kaydında Kubilay Dökmetaş aynı ezgiyi “Ay Dıl Ay Dıl Dilim Yâr” adıyla farklı bir icrada seslendirir.',
    storySources: [sources.ogulHevselThesis, sources.contentAnalysisThesis],
    storyVariants: [
      { heading: 'Tezde incelenen kayıt', body: 'Çimen Kaçmaz eseri “Oğul Bugün Duman Almış Hevseli” başlığıyla ve Ayşe Şan kaynak icrasıyla inceler. Hevsel adı eserde açıkça geçer.', certainty: 'İçerik çözümlemesi; tarihî olay kaydı değildir.', sources: [sources.ogulHevselThesis, sources.contentAnalysisThesis] },
      { heading: 'TRT Arşiv icrası', body: 'Diyarbakır Valiliği’nin yayımladığı TRT Arşiv kaydında Kubilay Dökmetaş, “Ay Dıl Ay Dıl Dilim Yâr” başlığıyla eseri seslendirir. Bu icra, tezde ele alınan Ayşe Şan kaydından farklıdır.', certainty: 'Kaynak icra ve arşiv yayını ayrı kayıtlardır.', sources: [sources.ogulHevselVideo, sources.ogulHevselThesis] },
    ],
    placeLinks: [
      { placeId: 'hevsel', status: 'başlıkta açıkça geçiyor', confidence: 'yüksek', evidence: 'Hevsel adı türkü başlığında ve tezdeki söz çözümlemesinde doğrudan geçer; iğne yalnızca geniş bahçe peyzajını temsil eder.' },
    ],
    sources: [sources.ogulHevselThesis, sources.contentAnalysisThesis, sources.ogulHevselMusic, sources.ogulHevselVideo],
  },
  {
    id: 'makaram-sari-baglar',
    title: 'Makaram Sarı Bağlar',
    repertory: 'Diyarbakır yöresi · kaynak kişi: Selahattin Mazlumoğlu · tezde incelenen repertuvar eseri',
    performer: 'Hasan Yıldırım (Avrupa Müzik kaydı)',
    recording: 'Gömülü oynatmaya uygun resmî kayıt doğrulanamadı; izinli ses kaydı bulunduğunda eklenecek.',
    audioUrl: sources.makaramOfficialVideo.url,
    audioFallbackEmbedUrl: 'https://embed.music.apple.com/us/song/587137274',
    audioFallbackProvider: 'Apple Music · Yurtseven Kardeşler · önizleme',
    storyHeading: 'Bağ imgesi içinde sevda ve sitem',
    story: 'Repertükül’de Hüsnü İpekçi ile Suphi Martağan’ın 1999’da derlediği ve Vedat Güldoğan’ın aktardığı sözlü anlatı, türküdeki sevda ve ayrılık temasını Aydın ile Asya’nın hikâyesine bağlar. Terzi Aydın, tahsildar Hulusi Bey’in kızı Asya’ya tutulur. Evlenmek ve işini düzene koymak umuduyla kumaş almak için İstanbul’a gider; dönünce Asya’nın başka bir aileye sözlendiğini öğrenir. Asya da sevdiği kişinin kendisi olduğunu fakat babasına karşı çıkamadığını anlatır. İkisi kaçmaya karar verince Aydın, arkadaşı Salih’ten yardım ister ve buluşmayı Urfa Kapısı’ndaki Sarıkız çevresinde kararlaştırırlar. Aydın ile Asya atla yola çıkar; anlatıya göre Gazi Köşkü’nün arkasından geçip Kurt Kayalıkları yönünde ilerleyerek bir köye sığınırlar. Jandarma köyü bulunca Asya, kendi isteğiyle geldiğini söyleyip Aydın’ın teslim olmasını ister. Aydın teslim olur ve Asya onu bekleyeceğini söyler.',
    storyVariants: [],
    placeLinks: [
      { placeId: 'gazi-kosku', status: 'sözlü anlatı bağı', confidence: 'orta', evidence: 'Gazi Köşkü yalnızca Repertükül’de aktarılan Aydın ile Asya sözlü hikâyesinin güzergâhında geçer; türkünün sözleri bu durağı adlandırmaz.' },
    ],
    sources: [sources.makaramFolklore, sources.makaramThesis, sources.contentAnalysisThesis, sources.makaramAudio],
  },
  {
    id: 'maden-dagi-dumandir',
    title: 'Maden Dağı Dumandır',
    repertory: 'Diyarbakır yöresi · Çimen Kaçmaz’ın içerik analizinde incelenmiştir',
    performer: 'Anonim · TRT Dinle kataloğundaki kayıt',
    recording: 'TRT Dinle · resmî katalog kaydı',
    audioUrl: sources.trtDiyarbakirPlaylist.url!,
    storyHeading: 'Dağ, maden emeği ve ayrılık',
    story: 'Tez, dağ ve duman imgelerini yolun zorluğu, engel ve ayrılıkla ilişkilendirir; türküyü maden işçilerinin güç koşullarını çağrıştıran bir ağıt olarak da yorumlar. Kaynaklar belirli bir madencinin veya sevda çiftinin yaşam öyküsünü bağımsız belgelerle doğrulamaz. Bu nedenle yaygın romantik anlatılar tarihî gerçek gibi aktarılmıyor.',
    storyVariants: [
      { heading: 'Maden Dağı’nın haritadaki yeri', body: '“Maden Dağı” adının hangi kesin dağ/ilçe noktasını anlattığı bu kaynaklarla doğrulanamadı. Maden ilçesi farklı idari coğrafyalarda kullanıldığı için türküyü Çüngüş’e sabitleyen bir iğne eklenmedi.', certainty: 'Konum belirsiz; repertuvar yöresi ile olay yeri aynı şey değildir.' },
      { heading: 'Resmî yayın kaydı', body: 'TRT Dinle seçkisinde anonim bir icra yer alır. Site ses dosyasını kopyalamaz; kaynak sayfası yayıncıya açılır.', certainty: 'TRT Dinle katalog bilgisi.' },
    ],
    placeLinks: [],
    sources: [sources.madenThesis, sources.contentAnalysisThesis, sources.trtDiyarbakirPlaylist],
  },
];

// Keep only tracks with a source-backed link to a featured Diyarbakır place.
const curatedPlaceIds = new Set([
  'mardin-kapi', 'yeni-kapi', 'ben-u-sen', 'kirklar', 'hevsel',
  'on-gozlu', 'karacadag', 'surici-sokaklari', 'dicle', 'gazi-kosku',
]);
const curatedSongOrder = [
  'mardin-kapi', 'uc-kardestik-geyik-avina', 'yeni-kapi', 'yeni-kapi-hancepek', 'benusene-gideyim',
  'suzan-suzi', 'ogul-bugun-duman-almis-hevseli', 'diyarbekir-sad-akar',
  'diyarbekir-kuceleri', 'yeni-kapinin-yokusu', 'haram-sudan-atladim', 'makaram-sari-baglar',
];
const localAudioCandidates: Record<string, string> = {
  'mardin-kapi': 'mardin-kapi-sen-olur.mp3',
  'uc-kardestik-geyik-avina': 'uc-kardestik-gettik-geyik-avina.mp3',
  'yeni-kapi': 'yeni-kapida-atlilar.mp3',
  'yeni-kapi-hancepek': 'yeni-kapi-hancepek.mp3',
  'benusene-gideyim': 'benusene-gideyim.mp3',
  'suzan-suzi': 'kirklar-daginin-duzu.mp3',
  'ogul-bugun-duman-almis-hevseli': 'ogul-bugun-duman-almis-hevseli.mp3',
  'diyarbekir-sad-akar': 'diyarbekir-sad-akar.mp3',
  'diyarbekir-kuceleri': 'diyarbekir-kuceleri.mp3',
  'yeni-kapinin-yokusu': 'yeni-kapinin-yokusu.mp3',
  'haram-sudan-atladim': 'haram-sudan-atladim.mp3',
  'makaram-sari-baglar': 'makaram-sari-baglar.mp3',
};
const curatedSongIds = new Set(curatedSongOrder);
const curatedSongRank = new Map(curatedSongOrder.map((id, index) => [id, index]));
export const songs: Song[] = allSongs
  .filter((song) => curatedSongIds.has(song.id))
  .sort((a, b) => (curatedSongRank.get(a.id) ?? Number.MAX_SAFE_INTEGER) - (curatedSongRank.get(b.id) ?? Number.MAX_SAFE_INTEGER))
  .map((song) => ({ ...song, localAudioCandidate: localAudioCandidates[song.id], placeLinks: song.placeLinks.filter((link) => curatedPlaceIds.has(link.placeId)) }))
  .filter((song) => song.placeLinks.length > 0);

// Curated song-linked places and explicitly selected historic landmarks enter the atlas.
const songPlaceIds = new Set(songs.flatMap((song) => song.placeLinks.map((link) => link.placeId)));
const featuredPlaceCandidates = [
  'mardin-kapi', 'yeni-kapi', 'kirklar', 'ben-u-sen', 'hevsel',
  'on-gozlu', 'karacadag', 'surici-sokaklari', 'dicle', 'gazi-kosku',
];
export const featuredPlaceIds = featuredPlaceCandidates.filter((id) => songPlaceIds.has(id));
const featuredRank = new Map(featuredPlaceIds.map((id, index) => [id, index]));
export const places: Place[] = allPlaces
    .filter((place) => songPlaceIds.has(place.id))
  .map((place) => {
    const geometry = placeGeometryById.get(place.id);
    return {
      ...place,
      ...(geometry ? { coordinates: geometry.coordinates, coordinateSource: geometry.coordinateSource ?? place.coordinateSource, coordinateNote: geometry.coordinateNote ?? place.coordinateNote, coordinateApproximate: geometry.approximate } : {}),
      ...(['mardin-kapi', 'hevsel', 'on-gozlu', 'ben-u-sen'].includes(place.id) ? { visualReference: sources.goTurkiyeDiyarbakir } : {}),
    };
  })
  .sort((a, b) => (featuredRank.get(a.id) ?? Number.MAX_SAFE_INTEGER) - (featuredRank.get(b.id) ?? Number.MAX_SAFE_INTEGER));

export const routes: CultureRoute[] = [
  {
    id: 'turku-kapilari',
    title: 'Kapılardan Suriçi’ne',
    subtitle: 'Mardin Kapı · Yeni Kapı · Suriçi sokakları',
    description: 'Kapı adlarını ve şehir sokaklarını türkü belleğinde buluşturan kısa bir kültür rotası.',
    stops: ['mardin-kapi', 'surici-sokaklari', 'yeni-kapi'],
    color: '#c05d3c',
    durationHint: 'Yaklaşık yürüyüş · duraklarda kalış hariç',
    recommendedMode: 'walking',
  },
  {
    id: 'dicle-turku-izleri',
    title: 'Dicle kıyısındaki türkü izleri',
    subtitle: 'Kırklar Dağı · Dicle Nehri · On Gözlü Köprü',
    description: 'Suzan Suzi çevresinde aktarılan sözlü efsaneyi ve Dicle’yle kurulan türkü bağlarını kaynaklarıyla incele.',
    stops: ['kirklar', 'dicle', 'on-gozlu'],
    color: '#477968',
    durationHint: 'Yaklaşık yürüyüş · yokuş ve duraklarda kalış hariç',
    recommendedMode: 'walking',
  },
  {
    id: 'surdan-dicleye-drive',
    title: 'Mardin Kapı’dan On Gözlü Köprü’ye',
    subtitle: 'Mardin Kapı · On Gözlü Köprü',
    description: 'Suriçi’nden Dicle kıyısındaki köprüye OSM araç yol ağı üzerinden hesaplanan yaklaşık erişim rotası.',
    stops: ['mardin-kapi', 'on-gozlu'],
    color: '#3478c6',
    durationHint: 'Yaklaşık otomobil rotası · canlı trafik ve navigasyon değildir',
    recommendedMode: 'driving',
  },
];

export const categoryInfo: Record<CategoryCode, { title: string; label: string; color: string; detail: string }> = {
  DOG: { title: 'Doğal coğrafya', label: 'DOĞA', color: '#477968', detail: 'Akarsu, topoğrafya, bitki örtüsü ve doğal peyzaj.' },
  BES: { title: 'Beşerî coğrafya', label: 'YAPI', color: '#b45c3d', detail: 'Yerleşme, ulaşım, kapı, köprü ve yapılı çevre.' },
  KUL: { title: 'Kültürel coğrafya', label: 'BELLEK', color: '#817052', detail: 'İnanç, kültürel miras ve yer kimliği.' },
  DUY: { title: 'Mekânsal duygu', label: 'DUYGU', color: '#8e658d', detail: 'Aidiyet, özlem ve mekânla kurulan duygu bağı.' },
  BEL: { title: 'Belirsiz / temsili', label: 'ARAŞTIRMA', color: '#69768b', detail: 'Yeri veya anlamı kaynaklarla henüz kesinleştirilemeyen ifadeler.' },
};

export const methodologySources: LinkSource[] = [
  sources.goTurkiyeDiyarbakir,
  sources.tgaQr,
  sources.ktbPhotoArchive,
  sources.ktbPhotoTerms,
  { label: 'Gezsen Diyarbakır · broşürdeki sosyal medya bağlantısı', url: 'https://www.instagram.com/gezsendiyarbakir/' },
  sources.karacadağGeography,
  sources.karacadağLegend,
  sources.unesco,
  sources.ministryHeritage,
  sources.trtDiyarbakirPlaylist,
  { label: 'Project OSRM · Route API documentation', url: 'https://project-osrm.org/docs/v26.6.1/http.html' },
  { label: 'OSRM demo server · makul ticari olmayan kullanım, hizmet garantisi yok', url: 'https://github.com/Project-OSRM/osrm-backend/wiki/Demo-server' },
  { label: 'OpenStreetMap · veri lisansı ve atıf koşulları', url: 'https://www.openstreetmap.org/copyright' },
  { label: 'OpenStreetMap Foundation · standart raster kutucukları kullanım politikası', url: 'https://operations.osmfoundation.org/policies/tiles/' },
  { label: 'YouTube Help · videoları gömme ve oynatıcı koşulları', url: 'https://support.google.com/youtube/answer/171780?hl=tr' },
];

export const researchBaseSources: LinkSource[] = [
  sources.contentAnalysisThesis,
  sources.contentAnalysisRecord,
  sources.musicGeographyArticle,
  sources.turkulerdeCografya,
  sources.guvenThesis,
  sources.erdag,
  sources.haramsuSong,
  sources.haramsuFolkloreStudy,
  sources.repertukulDiyarbakir,
];
