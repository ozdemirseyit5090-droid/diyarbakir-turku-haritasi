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
  mediaType?: 'photo' | 'illustration';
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
  category: CategoryCode;
  tags: string[];
  summary: string;
  story: PlaceStory;
  folkStory?: PlaceStory;
  photo?: PhotoCredit;
  photos?: PhotoCredit[];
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
  audioUrl: string;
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

export const sources = {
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
  hamravatDiski: {
    label: 'DİSKİ · Diyarbakır’da suyun tarihçesi ve Hamravat su hattı',
    url: 'https://diski.gov.tr/wp-content/uploads/2016-Yili-Faaliyet-Raporu.pdf#page=38',
  },
  hamravatHistory: {
    label: 'Canan Koç ve D. Türkan Kejanlı · Geçmişten günümüze Diyarbakır’da su yapılarının gelişimi · DÜMF Mühendislik Dergisi, 9(2), 2018, s. 986–987',
    url: 'https://dergipark.org.tr/tr/download/article-file/532634#page=6',
  },
  hamravatStudy: {
    label: 'Dicle Üniversitesi Açık Erişim · Diyarbakır’ın kuruluşunda su ve Hamravat kaynakları',
    url: 'https://acikerisim.dicle.edu.tr/items/81c3b69a-4e51-4f43-bdb5-afca0eb82941/full',
  },
  hamravatSong: {
    label: 'Türkülerim.com · Suyumuz Hamravattır, Diyarbakır yöresi repertuvar kaydı',
    url: 'https://turkulerim.com/turkuler/suyumuz-hamravattir-8173.html',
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
  baglarDistrict: {
    label: 'Diyarbakır Kent ve Tanıtım Portalı · Bağlar İlçesi',
    url: 'https://diyarbakir.org.tr/mekan/baglar-ilcesi/',
  },
  baglarPlan: {
    label: 'Bağlar İlçe Millî Eğitim Müdürlüğü · Bağlar 2024–2028 stratejik planı · ilçe coğrafyası ve sınırları, s. 16',
    url: 'https://baglar.meb.gov.tr/meb_iys_dosyalar/2024_09/27134122_20242028stratejikplan.pdf#page=16',
  },
  baglarHistoricHomes: {
    label: 'Mehmet Emin Yakut · Şehir Coğrafyası Açısından Diyarbakır · Marmara Üniversitesi doktora tezi, 2020 · bağ evleri s. 320–321',
    url: 'https://katalog.marmara.edu.tr/veriler/yordambt/cokluortam/1B/5e4bebff6d29f.pdf#page=345',
  },
  baglarVineyards: {
    label: 'Sabri Mengirkaon · 19. Yüzyılda Diyarbekir’de Kıtlık · Mardin Artuklu Üniversitesi doktora tezi, 2021 · s. 72',
    url: 'https://gcris.artuklu.edu.tr/bitstreams/422c2bfa-34c9-49b8-8334-d109fa420410/download#page=85',
  },
  baglarInventory: {
    label: 'Ahmet Sümbül · Diyarbakır kültür envanteri yazı dizisi: Bağlar’daki tarihî bağ evleri',
    url: 'https://www.guneydoguekspres.com/tarihten-gunumuze-kultur-envanterimiz-23',
  },
  baglarUniversity: {
    label: 'Dicle Üniversitesi · Bağ Köşkü restorasyonu ve yerleşkedeki tarihî yapı',
    url: 'https://www.dicle.edu.tr/haberler/_dicle-universitesi-kampusunde-bulunan-bag-kosku-restorasyonunda-sona-gelindi-1020',
  },
  makaramFolklore: {
    label: 'Repertükül · Makaram Sarı Bağlar, TRT repertuvar no. 1179; 1999 sözlü derleme, Vedat Güldoğan aktarımı',
    url: 'https://www.repertukul.com/MAKARAM-SARI-BAGLAR-1179',
  },
  baglarPhoto: {
    label: 'Wikimedia Commons · BAĞLAR – panoramio.jpg · Necim · CC BY-SA 3.0',
    url: 'https://commons.wikimedia.org/wiki/File:BA%C4%9ELAR_-_panoramio.jpg',
  },
  baglarStreetPhoto: {
    label: 'Wikimedia Commons · SENTO CADDESİ – panoramio.jpg · Necim · CC BY-SA 3.0',
    url: 'https://commons.wikimedia.org/wiki/File:SENTO_CADDES%C4%B0_-_panoramio.jpg',
  },
  baglarParkPhoto: {
    label: 'Wikimedia Commons · Göletli Park, Diyarbakır · Cemallamec · CC BY-SA 4.0',
    url: 'https://commons.wikimedia.org/wiki/File:Goletli_Park,_Diyarbakir.jpg',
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
  erdag: {
    label: 'Necdet Erdağ · TRT repertuvarındaki Diyarbakır kırık havaları üzerine yüksek lisans tezi, Atatürk Üniversitesi, 2015 · tez no. 397659',
    url: 'https://tezara.org/theses/397659',
  },
  repertoireIndex: {
    label: 'Diyarbakır yöresi için repertuvar dizini · ikincil başlık/no. kontrolü',
    url: 'https://www.turkuler.com/nota/tumyoreler.asp?s=8&yoresi=D',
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
    label: 'Şanlıurfa Büyükşehir Belediyesi · Urfa Efsaneleri, Karacadağ efsanesi (PDF s. 69–70)',
    url: 'https://www.sanliurfa.bel.tr/files/1/bsb_sonra/il_kultur_mudurlugu/22_urfa_efsaneleri.pdf#page=82',
  },
  geyikAvinaRecord: {
    label: 'Repertükül · Üç Kardeştik Gettik Geyik Avına, repertuvar no. 2194 · Diyarbakır · kaynak kişi Celal Güzelses; hikâye Vedat Güldoğan derlemesi olarak aktarılır',
    url: 'https://www.repertukul.com/UC-KARDESTIK-GETTIK-GEYIK-AVINA-2194',
  },
  geyikAvinaMusic: {
    label: 'TRT 1 · Ertekin Şikar, Sen Türkülerini Söyle, 35. bölüm · resmî yayın',
    url: 'https://www.youtube.com/watch?v=XpkrhedkcpE',
  },
  newGateMusic: {
    label: 'TRT Radyo · Şeyhmus Esenkuş, Radyo Sanatçıları Türk Halk Müziği Konseri (23.12.2015)',
    url: 'https://www.youtube.com/watch?v=cgZnFlEvzT8',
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
  fourFootMinaret: {
    label: 'Kültür Portalı · Şeyh Mutahhar Camii (Dört Ayaklı Minare)',
    url: 'https://kulturportali.gov.tr/turkiye/diyarbakir/gezilecekyer/seyh-mutahhar-cam-dort-ayakli-mnare',
  },
  fourFootSong: {
    label: 'Serap Tanyıldız · Diyarbakır Folklor Metinlerindeki İnanç Unsurları · Dicle Üniversitesi Sosyal Bilimler Enstitüsü Dergisi, 32, 2023, s. 628 · Şeyh Matar türküsü ve Beysanoğlu derlemesi s. 122',
    url: 'https://dergipark.org.tr/tr/download/article-file/2772374#page=17',
  },
  diyarbekirBaglarSong: {
    label: 'Diyarbekir ile Bağlar Arası (Çavuş Türküsü) · Şevket Beysanoğlu, Diyarbakır Folkloru 1. Kitap, 1943, s. 122; kaynak kişi Kebapçı Cemil Şallı · eser kaydı',
    url: 'https://edebiyatvesanatakademisi.com/post/diyarbekir-ile-baglar-arasi/129381',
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
  benusenFolkloreMeb: {
    label: 'Diyarbakır tarihi eğitim dosyası · Ben û Sen efsanesi, s. 23 · halk anlatısı kaydı',
    url: 'https://alikuscu.meb.k12.tr/meb_iys_dosyalar/21/15/730504/dosyalar/2022_03/27112651_dbakir-tarihi.pdf#page=23',
  },
  yusufTapanBiography: {
    label: 'Biyografya · Yusuf Tapan biyografisi; Şevket Beysanoğlu ve İhsan Işık yayınlarına atıf',
    url: 'https://www.biyografya.com/tr/biographies/yusuf-tapan-95363285',
  },
  newGateSlopeSong: {
    label: 'Türkü Arşivi · Yeni Kapının Yokuşu, TRT repertuvar no. 2220',
    url: 'https://turkuarsivi.com/turku/yeni-kapinin-yokusu',
  },
  newGateSlopeMusic: {
    label: 'TRT Dinle · Muzaffer Ertürk, Yeni Kapının Yokuşu (resmî katalog)',
    url: 'https://www.trtdinle.com/playlist/bulbulun-kanadi-sari-1855980?id=1610249',
  },
  benuseneMusic: {
    label: 'Bedri Ayseli · Benusen’e Gideyim · YouTube Music sanatçı kataloğu',
    url: 'https://www.youtube.com/watch?v=ySKGmV07mrs',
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
  newGateOralStory: {
    label: 'Türkü Arşivi · Yeni Kapıda Atlılar, repertuvar no. 3022; Yusuf Tapan’ın eşi ve oğlundan 1999’da derlendiği bildirilen sözlü anlatı',
    url: 'https://turkuarsivi.com/turku/yeni-kapida-atlilar',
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
  newGateHancepekArchive: {
    label: 'Türkü Arşivi · Yeni Kapı Hançepek, repertuvar no. 2219 ve kayıt durumu',
    url: 'https://turkuarsivi.com/turku/yeni-kapi-hancepek',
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
    label: 'Avrupa Müzik · Hasan Yıldırım, Makaram Sarı Bağlar · resmî ses yayını',
    url: 'https://www.youtube.com/watch?v=_7AIX5kQRZY',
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

const photo = (src: string, alt: string, author: string, license: string, sourceUrl: string, note?: string, mediaType: PhotoCredit['mediaType'] = 'photo'): PhotoCredit => ({
  src,
  alt,
  author,
  license,
  licenseUrl: license === 'CC BY 2.0' ? 'https://creativecommons.org/licenses/by/2.0/'
    : license === 'CC BY 3.0 PL' ? 'https://creativecommons.org/licenses/by/3.0/pl/'
      : license === 'CC BY 3.0' ? 'https://creativecommons.org/licenses/by/3.0/'
        : license === 'CC BY-SA 3.0' ? 'https://creativecommons.org/licenses/by-sa/3.0/'
          : license === 'CC BY 4.0' ? 'https://creativecommons.org/licenses/by/4.0/'
            : license === 'Public domain' ? 'https://commons.wikimedia.org/wiki/Commons:Licensing'
              : 'https://creativecommons.org/licenses/by-sa/4.0/',
  sourceUrl,
  note,
  mediaType,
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
    coordinates: [37.90647, 40.23556],
    coordinateSource: osmCoordinate([37.90647, 40.23556]),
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
      '/assets/mardin-kapi-genis-acidan.jpg',
      'Mardin Kapı’nın sur duvarıyla birlikte geniş görünümü, 1990',
      'Ziegler175',
      'CC BY-SA 4.0',
      'https://commons.wikimedia.org/wiki/File:OTDiyarbakirMardinKapisiS%C3%BCdtor.jpg',
      '1990 tarihli, kapının cephe ve sur ilişkisini gösteren geniş açı; tarihî olayları belgeleme iddiası taşımaz.',
    ),
    photos: [
      photo('/assets/mardin-kapi.jpg', 'Mardin Kapı’nın kemer ve geçiş alanından ayrıntılı görünümü', 'Dick Osseman (Dosseman)', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Diyarbak%C4%B1r_At_Mardin_Kap%C4%B1_in_2024_7117.jpg'),
      photo('/assets/mardin-kapi-03.jpg', 'Mardin Kapı kemerinin iç yüzünden taş örgü ve geçiş alanı', 'Dick Osseman (Dosseman)', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Diyarbak%C4%B1r_At_Mardin_Kap%C4%B1_in_2024_7118.jpg'),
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
      sources: [sources.benusenPortal, sources.benusenFolkloreMeb],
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
    coordinates: [37.9103, 40.2451],
    coordinateSource: osmCoordinate([37.9103, 40.2451]),
    coordinateNote: 'Harita işareti Yeni Kapı’nın konumunu gösterir.',
    category: 'BES',
    tags: ['sur kapısı', 'doğu surları', 'kent geçidi'],
    summary: 'Dicle’ye açılan tarihî kapı ve ona bağlanan doğu surları; adı iki Diyarbakır türküsünde geçer.',
    story: {
      heading: 'Dicle’ye açılan geçit',
      body: 'Yeni Kapı, Diyarbakır surlarının Dicle’ye bakan doğu kapısıdır; Dicle Kapısı ve Su Kapısı adlarıyla da anılır. Diyarbakır Kent ve Tanıtım Portalı kapıyı basık kemerli tek girişli bir geçit olarak tanımlar, yapımını 1240–1241 yıllarına tarihler ve Ulu Cami’deki bir kitabede “Su Kapısı” adıyla geçtiğini aktarır. Bu, çevredeki doğu surlarıyla beraber kenti nehir ve Hevsel yönüne bağlayan tarihî eşiktir.\n\n“Yeni Kapıda Atlılar” ve “Yeni Kapı Hançepek” eserlerinde kapı adı doğrudan geçer. Galerideki iki tarihli kare, kapının çevresindeki doğu sur kesitini farklı açılardan gösterir. Türküdeki atlılar ve sevda anlatısı, kapı adını kentin gündelik ulaşım ve sokak belleğiyle buluşturur.',
      sources: [sources.newGateHistory, sources.unesco, sources.newGate],
    },
    folkStory: {
      heading: 'Yeni Kapıda Atlılar’ın anlatılan sevda öyküsü',
      body: 'Türkü Arşivi’nde aktarılan varyanta göre, varlıklı Nevaf Bey’in kızı Necla ile ailenin yanında çalışan Harun birbirini sever; sınıf farkı ve ailenin itirazı kavuşmalarını güçleştirir. Necla’nın ailesi evliliğe razı olmayınca, Harun’a ulaşması için içine altın saklanmış bir tavuk gönderildiği anlatılır. Harun işareti yanlış anlayıp hediyeyi reddeder; Necla başka biriyle nişanlanır ve bu yanlış anlaşılma ayrılığın dönüm noktası olur.\n\nKaynak, anlatının 1999’da Ankara/Sincan’da Yusuf Tapan’ın eşi ve oğlundan derlendiğini bildirir. Bu, türküye eşlik eden sözlü hikâye varyantıdır.',
      sources: [sources.newGateOralStory],
    },
    photo: photo(
      '/assets/yeni-kapi.jpg',
      'Yeni Kapı çevresindeki doğu surlarının dış yüzü',
      'Dick Osseman (Dosseman)',
      'CC BY-SA 4.0',
      'https://commons.wikimedia.org/wiki/File:Diyarbak%C4%B1r_Outside_walls_East_side_2638_in_2005.jpg',
      '2005 tarihli dış sur görünümü; kapı ile aynı doğu sur kesiminde çekilmiştir.',
    ),
    photos: [
      photo('/assets/yeni-kapi-02.jpg', 'Yeni Kapı çevresindeki doğu surlarının ikinci açısı, 2005', 'Dick Osseman (Dosseman)', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Diyarbak%C4%B1r_Outside_walls_East_side_2637_in_2005.jpg', 'Commons’ta Yeni Kapı kategorisinde arşivlenmiş dış sur görünümü.'),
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
    photo: photo('/assets/surici-sokak-01.jpg', 'Diyarbakır Suriçi’nde gündelik hayatın sürdüğü taş döşeli dar sokak', 'Dick Osseman (Dosseman)', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Diyarbak%C4%B1r_Street_scene_in_Sur_0037_in_2007.jpg', 'Suriçi içinde bir sokak sahnesi; repertuvarda adı geçen kesin sokak olarak tanımlanmıyor.'),
    photos: [
      photo('/assets/surici-sokak-02.jpg', 'Suriçi’nde dar sokak ve geleneksel kent dokusu', 'Dick Osseman (Dosseman)', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Diyarbak%C4%B1r_Street_scene_in_Sur_2739_in_2005.jpg'),
      photo('/assets/surici-sokak-03.jpg', 'Akşam ışığında Suriçi taş sokaklarından bir görünüm', 'Dick Osseman (Dosseman)', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Diyarbak%C4%B1r_Street_scene_in_Sur_in_2025_1538.jpg'),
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
      '/assets/diyarbakir-surlari.jpg',
      'Diyarbakır surlarının bazalt taş örgüsü',
      'Roni Bayram',
      'CC BY-SA 4.0',
      'https://commons.wikimedia.org/wiki/File:Diyarbakir_Surlari.jpg',
      'Sur hattının bir bölümüdür; türkülerde anlatılan belirli bir olayın yeri olarak yorumlanmamalıdır.',
    ),
    photos: [photo('/assets/surlar-02.jpg', 'Diyarbakır surlarının şehir içinden görünen bir bölümü', 'Hedda Gabler (Commons kullanıcı adı)', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Diyarbakir_city_walls_2008.jpg')],
  },
  {
    id: 'hevsel',
    name: 'Hevsel Bahçeleri',
    shortName: 'Hevsel',
    district: 'Sur · Dicle Vadisi',
    coordinates: [37.9018, 40.2390],
    coordinateSource: osmCoordinate([37.9018, 40.2390]),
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
      '/assets/hevsel-bahceleri.jpg',
      'Hevsel Bahçeleri ve Dicle vadisinin kültürel peyzajı',
      'Radosław Botev',
      'CC BY 3.0 PL',
      'https://commons.wikimedia.org/wiki/File:Hevsel_Gardens,_Diyarbak%C4%B1r_(1).jpg',
    ),
    photos: [
      photo('/assets/hevsel-02.jpg', 'Dicle ile sulanan Hevsel Bahçeleri’nin geniş görünümü', 'Cemallamec', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Hevsel_Bah%C3%A7eleri.jpg'),
      photo('/assets/hevsel-03.jpg', 'Hevsel Bahçeleri’nin Dicle vadisi boyunca uzanan görünümü', 'Radosław Botev', 'CC BY 3.0 PL', 'https://commons.wikimedia.org/wiki/File:Hevsel_Gardens,_Diyarbak%C4%B1r_(2).jpg'),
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
      '/assets/on-gozlu-kopru.jpg',
      'On Gözlü Köprü üzerinde yürüyen ziyaretçiler ve Dicle Nehri; akşam görünümü',
      'Vincent Vega',
      'CC BY-SA 4.0',
      'https://commons.wikimedia.org/wiki/File:OnGozluKopruAksam.jpg',
      'Wikimedia Commons dosya kaydı fotoğrafı 25 Haziran 2021 tarihine ve köprü üzerindeki çekim noktasına bağlıyor.',
    ),
    photos: [{
      src: '/assets/on-gozlu-user-crop-v2.jpg',
      alt: 'On Gözlü Köprü’nün Dicle üzerindeki kemerlerini gösteren, kullanıcı tarafından sağlanan fotoğraf',
      author: 'Fotoğrafçı belirtilmedi',
      license: 'Kullanıcı çekim veya yazılı izin beyanı',
      sourceLabel: 'Kullanıcı tarafından sağlandı',
      note: 'Kullanıcı çekim veya yazılı kullanım izni olduğunu beyan etti; izin belgesi bağımsız olarak incelenmedi.',
    }],
  },
  {
    id: 'dicle',
    name: 'Dicle Nehri',
    shortName: 'Dicle Nehri',
    district: 'Sur · Hevsel Vadisi',
    coordinates: [37.9273066, 40.247941],
    coordinateSource: { label: 'OpenStreetMap · Dicle kıyısındaki yaya patikası · way 1471689683', url: 'https://www.openstreetmap.org/way/1471689683' },
    coordinateNote: 'Harita işareti Dicle kıyısına yakın yaya erişim noktasını gösterir.',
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
    photo: photo('/assets/dicle-01-commons.jpg', 'On Gözlü Köprü’nün altından akan Dicle Nehri ve vadi peyzajı', 'David Stanley', 'CC BY 2.0', 'https://commons.wikimedia.org/wiki/File:The_Tigris_River_(6526105001).jpg'),
    photos: [
      photo('/assets/dicle-02-commons.jpg', 'Diyarbakır yakınındaki Dicle vadisinin geniş görünümü', 'Bjørn Christian Tørrissen', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Tigris_River_At_Diyarbakir.JPG'),
      photo('/assets/dicle-03-commons.jpg', 'Dicle Nehri’nin köprü karşısından gün batımına yakın görünümü', 'Kaya Elifnur 72', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Dicle_Nehri_(_Diyarbak%C4%B1r_).jpg'),
    ],
  },
  {
    id: 'gazi-kosku',
    name: 'Gazi Köşkü · Samanoğlu',
    shortName: 'Gazi Köşkü',
    district: 'Yenişehir · Dicle yamacı',
    coordinates: [37.89555, 40.22960],
    coordinateSource: osmCoordinate([37.89555, 40.22960]),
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
    ],
  },
  {
    id: 'kirklar',
    name: 'Kırklar Dağı',
    shortName: 'Kırklar Dağı',
    district: 'Sur · Dicle Vadisi',
    coordinates: [37.88094, 40.24304],
    coordinateSource: osmCoordinate([37.88094, 40.24304]),
    coordinateNote: 'Yaklaşık atlas işareti. Suzan Suzi rivayetindeki olayın kesin konumu olarak yorumlanmamalıdır.',
    category: 'DOG',
    tags: ['Dicle Vadisi', 'ziyaret yeri', 'türkü adı'],
    summary: 'Dicle Vadisi’ndeki doğal ve ziyaret belleği; adı Suzan Suzi türküsünde doğrudan geçer.',
    story: {
      heading: 'Dicle kıyısında bir doğal ve kültürel peyzaj',
      body: 'Kırklar Dağı, Diyarbakır’ın güneybatısında Dicle kıyısı ve Hevsel peyzajına bakan doğal bir yükseltidir. Dağın önemi, Kırklar Ziyareti çevresinde gelişen inanç belleği, Dicle Vadisi’ndeki konumu ve adını doğrudan taşıyan türküyle şekillenir. Haritadaki işaret, dağlık alanın ve ziyaret çevresinin temsilî merkezini gösterir.',
      sources: [sources.kirklarLegendAnalysis, sources.kirklarThesis, sources.guvenThesis],
    },
    folkStory: {
      heading: 'Kırklar ziyareti ve Suzan Suzi rivayeti',
      body: 'Kırklar Ziyareti’ne ilişkin anlatıda, kırk evliyanın dağın içindeki mağarada ibadet ettiğine ve perşembe geceleri güvercin olup mağaraya girdiklerine inanılır. Suzan Suzi rivayetinde çocuğu olmayan varlıklı bir Süryani aile adak adar; doğan kızlarına Suzi adını verir ve her doğum gününde onu Kırklar Ziyareti’ne götürür. Suzi büyüyünce Müslüman komşularının oğlu Adil’le birbirine âşık olur. Bir ziyaret günü hizmetliler kurbanla ilgilenirken birlikte kaçarlar. Rivayetin trajik sonunda Suzi, On Gözlü Köprü yakınında Dicle’de boğulur; Adil ise aklını yitirir. Bu hikâye Kırklar Dağı, ziyaret yeri ve nehir arasındaki halk belleğinde farklı söyleyişlerle yaşar.',
      sources: [sources.kirklarLegendAnalysis, sources.kirklarFolkloreStudy, sources.kirklarThesis, sources.guvenThesis],
    },
    photo: {
      src: '/assets/kirklar-dagi-cizim.svg',
      alt: 'Kırklar Dağı ve Dicle Vadisi için ölçekli olmayan şematik atlas çizimi',
      author: 'DİTÜRKAT · özgün şema',
      license: 'CC BY 4.0',
      licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
      sourceLabel: 'Proje çizimi',
      note: 'Bu bir fotoğraf değildir. Kırklar Dağı’nın doğrulanmış, yeniden kullanımına izin verilen fotoğrafı bulunamadığı için yanlış yer fotoğrafı kullanılmadı.',
      mediaType: 'illustration',
    },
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
    id: 'dort-ayakli', name: 'Şeyh Mutahhar Camii · Dört Ayaklı Minare', shortName: 'Dört Ayaklı Minare', district: 'Sur · Savaş Mahallesi',
    coordinates: [37.9106967, 40.2377818], coordinateSource: osmCoordinate([37.9106967, 40.2377818], { type: 'node', id: 3350765397 }),
    coordinateNote: 'OpenStreetMap anıt işareti. Minare cami avlusundadır; harita noktası yaklaşma koordinatıdır.',
    category: 'KUL', tags: ['Akkoyunlu', 'cami', 'taş mimari'],
    summary: 'Dört sütun üzerinde yükselen minaresiyle Suriçi’nin ayırt edici taş yapılarından biri.',
    story: {
      heading: 'Dört sütun üzerinde yükselen minare',
      body: 'Şeyh Mutahhar Camii, Akkoyunlu hükümdarı Kasım Bey’in emriyle 1500’de yaptırılmıştır. Yapının en tanınan unsuru, dört ayrı taş sütun üzerinde yükselen kare gövdeli minaresidir; halk arasında “Dört Ayaklı Minare” adı bu biçimden gelir. Minare ile caminin cephelerinde siyah bazalt ve açık renkli taşın birlikte kullanımı, Suriçi’ndeki taş işçiliğinin güçlü örneklerinden birini oluşturur.\n\nYapının adı ve tarihi, kitabeye dayalı envanter bilgileriyle aktarılır. Minarenin dört sütununu dört mezhebe bağlayan yorumlar ve altından geçme dilekleri bugün halk arasında anlatılsa da bunlar inşa kitabesinin verdiği tarihî bilgi değildir. “Diyarbekir ile Bağlar Arası” (Çavuş Türküsü) derlemesindeki “Şekh Matar’dan bir mum aldım” dizesi, Serap Tanyıldız’ın akademik incelemesinde Dört Ayaklı Minare olarak bilinen Şeyh Mutahhar Camii veya mahallesiyle eşleştirilir.',
      sources: [sources.fourFootMinaret, sources.fourFootSong, sources.diyarbekirBaglarSong],
    },
    photo: {
      src: '/assets/dort-ayakli-kullanici.jpg',
      alt: 'Diyarbakır Şeyh Mutahhar Camii avlusundaki Dört Ayaklı Minare, kullanıcı tarafından sağlanan fotoğraf',
      author: 'Fotoğrafçı belirtilmedi',
      license: 'Kullanıcı çekim veya yazılı izin beyanı',
      sourceLabel: 'Kullanıcı tarafından sağlandı',
      note: 'Kullanıcı çekim veya yazılı kullanım izni beyan etti; fotoğrafçı adı belirtilmedi.',
    },
    photos: [
      photo('/assets/dort-ayakli-02.jpg', 'Dört Ayaklı Minare’nin sokak seviyesinden görünümü', 'H.H. ALMAS', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:D%C3%B6rt_Ayakl%C4%B1_Minare.jpg'),
      photo('/assets/dort-ayakli-03.jpg', 'Şeyh Mutahhar Camii ile Dört Ayaklı Minare’nin birlikte görünümü', 'Dick Osseman (Dosseman)', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Diyarbak%C4%B1r_Sheikh_Matar_Mosque_2811.jpg'),
    ],
    folkStory: {
      heading: 'Dört sütun ve dilek anlatısı',
      body: 'Minarenin dört sütununun dört İslam mezhebini simgelediği ve sütunların arasından belirli sayıda geçmenin dilekleri kabul ettireceği günümüzde halk arasında anlatılır. Yerel bir yazıda bu inanışın son yıllarda sosyal medya ve ziyaretçi ritüelleriyle yaygınlaştığı, dört mezhep yorumunun tarihî kaynaklarla doğrulanmadığı özellikle belirtilir. Bu nedenle yapının tarihini anlatan kitabe bilgisi ile güncel halk inanışını birbirinden ayırıyoruz.',
      sources: [{ label: 'Amida Haber · Dört Ayaklı Minare çevresindeki güncel halk inanışı ve tarihî kanıt ayrımı', url: 'https://amidahaber.com/yazarlar/enver-yilmaz/taslarin-hafizasi-insanlarin-inanci-1376' }, sources.fourFootMinaret],
    },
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
      sources: [sources.suluklu, { label: 'MEB okul dergisi · Sülüklü Han adı ve kuyu anlatısı', url: 'https://yuzuncuyilio.meb.k12.tr/meb_iys_dosyalar/21/17/708533/dosyalar/2019_05/26141109_okul_dergisi.pdf#page=18' }],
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
      photo('/assets/karacadag-blick-nach-osten.jpg', 'Karapınar yönünden Karacadağ volkanik sırtlarına bakış', 'Christian1311', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Karap%C4%B1nar;_Blick_nach_Osten_auf_Karacada%C4%9F-Berge.JPG', 'Dosya başlığı Karacadağ dağlarını ve volkanik krater sırtını tanımlar.'),
    ],
  },
  {
    id: 'hamravat',
    name: 'Hamravat Su Yolu · Gözeli kaynak bölgesi',
    shortName: 'Hamravat',
    district: 'Kayapınar · Serapgüzeli / Gözeli',
    coordinates: [37.9057878, 40.0816011],
    coordinateSource: osmCoordinate([37.9057878, 40.0816011], { type: 'node', id: 9897556599 }),
    coordinateNote: 'OpenStreetMap’teki Serapgüzeli yerleşim noktasıdır; tarihî su kaynağının kesin çıkışını veya güzergâhını göstermez.',
    category: 'BES',
    tags: ['tarihî su yolu', 'Gözeli', 'Hamravat', 'su kültürü'],
    summary: 'Diyarbakır’a su taşıyan tarihî Hamravat sisteminin kaynak çevresi.',
    story: {
      heading: 'Gözeli’den şehre taşınan tarihî su',
      body: 'DİSKİ’nin kurumsal tarihçesi Hamravat suyunun kaynağını, Diyarbakır’dan yaklaşık 14 kilometre uzaktaki Serapgüzeli ve Gözeli çevresinde gösterir. Tarihî su, kapalı kanallar ve kemerlerle şehre taşınarak sur içindeki çeşme, cami, hamam ve evlerin kullanımına ulaştırılmıştır. Koç ve Kejanlı’nın akademik incelemesi, 1867’de Diyarbakır’ı gezen R. J. Garden’ın aktardığı su kemeri tarifini ve şehre yaklaşan bölümdeki 27 taş ayağı kaydeder; aynı çalışma, 1930’da dağıtımın demir borularla yapılmaya başladığını bildirir. DİSKİ’nin kurumsal tarihçesi hattın yapımını 1535 yılına tarihler. Harita işareti Gözeli kaynak çevresini gösterir.',
      sources: [sources.hamravatDiski, sources.hamravatStudy, sources.hamravatHistory],
    },
    photo: {
      src: '/assets/hamravat-schematic.svg',
      alt: 'Gözeli kaynak bölgesinden Diyarbakır’a uzanan Hamravat su yolunu şematik olarak anlatan özgün çizim',
      author: 'DİTÜRKAT · özgün şema',
      license: 'CC BY 4.0',
      licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
      sourceUrl: 'https://diski.gov.tr/wp-content/uploads/2016-Yili-Faaliyet-Raporu.pdf#page=38',
      note: 'Şematik çizimdir; tarihî su kemerlerinin fotoğrafı veya kesin güzergâh haritası değildir.',
      mediaType: 'illustration',
    },
  },
  {
    id: 'baglar',
    name: 'Bağlar İlçesi · eski bağ kültürü',
    shortName: 'Bağlar',
    district: 'Bağlar · Diyarbakır',
    coordinates: [37.92279, 40.19564],
    coordinateSource: osmCoordinate([37.92279, 40.19564], { type: 'relation', id: 1665230 }),
    coordinateNote: 'Harita işareti Bağlar ilçesinin merkezini gösterir.',
    category: 'BES',
    tags: ['ilçe', 'bağ kültürü', 'kentleşme', 'üzüm bağları'],
    summary: 'Adını tarihî üzüm bağlarından alan, Diyarbakır’ın güneybatısındaki ilçe ve kent belleği alanı.',
    story: {
      heading: 'Bağlardan kent ilçesine',
      body: 'Diyarbakır’ın batısındaki, bugün Bağlar ilçesinin bulunduğu alan 19. yüzyılda üzüm bağları ve bağ evleriyle tanınıyordu. Mardin Artuklu Üniversitesi tarih doktora tezi, bağcılığın Diyarbekir tarımındaki önemini ve bugünkü Bağlar bölgesindeki büyük bağları kaydeder. Mehmet Emin Yakut’un şehir coğrafyası çalışması ise eski bağ evlerinin yazın bağ tarımını yürütmek ve dinlenmek için kullanıldığını; evlerin 5 Nisan, Ali Pınar ve Kaynartepe çevresinde bulunduğunu, 1960’lardan sonra yoğun göçle bağların yapılaşmaya açıldığını aktarır. Çalışmada altı bağ evi örneği ve bir yapının Dicle Üniversitesi yerleşkesine taşınması da belirtilir. Günümüzdeki ilçe, bu tarımsal ve sayfiye peyzajının zaman içinde kent dokusuna dönüşmesiyle gelişmiştir.',
      sources: [sources.baglarVineyards, sources.baglarHistoricHomes, sources.baglarInventory, sources.baglarUniversity, sources.baglarDistrict],
    },
    photo: photo('/assets/baglar-panoramio.jpg', 'Bağlar ilçesinden geniş kent görünümü', 'Necim', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:BA%C4%9ELAR_-_panoramio.jpg', 'Bağlar ilçesinin günümüz kent görünümüdür.'),
    photos: [
      photo('/assets/baglar-sento.jpg', 'Bağlar ilçesindeki Sento Caddesi, 2016', 'Necim', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:SENTO_CADDES%C4%B0_-_panoramio.jpg', 'Bağlar’ın günümüz kent dokusundan görünüm.'),
      photo('/assets/baglar-goletli.jpg', 'Bağlar ilçesindeki Göletli Park ve gölet', 'Cemallamec', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Goletli_Park,_Diyarbakir.jpg', 'Bağlar ilçesindeki güncel yeşil alan.'),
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
      { placeId: 'on-gozlu', status: 'sözlü anlatı bağı', confidence: 'düşük', evidence: 'Suzan Suzi rivayetinin bir kolu, Suzi’nin Dicle’de On Gözlü Köprü yakınında boğulduğunu anlatır.' },
    ],
      sources: [sources.kirklarLegendAnalysis, sources.kirklarFolkloreStudy, sources.kirklarThesis, sources.guvenThesis, sources.suzanMusic, sources.erdag, sources.repertoireIndex],
  },
  {
    id: 'mardin-kapi',
    title: 'Mardin Kapı Şen Olur',
    repertory: 'TRT repertuvarı · no. 2200 · Diyarbakır · kaynak kişi: Celal Güzelses',
    performer: 'Arzu Kuş',
    recording: 'TRT Radyo · Ankara Radyosu Radyo Sanatçıları Türk Halk Müziği Konseri · 2015',
    compositionCredit: 'Eser: geleneksel · bu kayıt çağdaş bir yorumdur; beste künyesi için repertuvar kaydı esas alınır.',
    audioId: '0gnfulgFbng',
    audioUrl: sources.mardinMusic.url,
    storyHeading: 'Varyantlar, diller ve sözlü anlatı',
    story: 'İstanbul Teknik Üniversitesi’nde yayımlanan müzikoloji çalışması, türkünün Türkçe varyantını Süryanice “Tarço d-Marde Şaynoyo” söyleyişiyle birlikte ele alır ve bu söyleyişi “Dağ Kapının Taşları” anlamıyla açıklar. Başlık ve farklı dildeki varyantlar, Diyarbakır’ın çok dilli kent belleğinin eserdeki izleridir.\n\nRecep Serttaş ile Güle’ye ilişkin anlatıda, Hançepek’te kunduracılık yapan Recep’in müşterisinin kızı Güle’ye tutulduğu, ayakkabısını evlerine teslim ederken onunla göz göze geldiği ve yaşadığı karşılıksız sevdayı türküye dönüştürdüğü söylenir. Arkadaşlarının türküyü Celal Güzelses’e tanıttığı, Recep’in daha sonra Diyarbakır’dan ayrılıp geri döndüğü ve öldüğü de bu sözlü öyküde yer alır. Vedat Güldoğan’ın aktardığı 2001 derlemesinde bu hikâye Ferman ve Hüsnü İpekçi’den alınmıştır. Türkü adı, Mardin Kapı ve diğer kent kapılarını anarak bu sevda anlatısını Diyarbakır’ın tarihî kent dokusuna bağlar.',
    storySources: [sources.mardinOralHistory],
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
    performer: 'Ertekin Şikar',
    recording: 'TRT 1 · Sen Türkülerini Söyle, 35. bölüm · resmî yayın',
    audioId: 'XpkrhedkcpE',
    audioUrl: sources.geyikAvinaMusic.url!,
    storyHeading: 'Karacadağ’a uzanan av ve kardeş acısı',
    story: 'Repertükül’de Vedat Güldoğan’a atfedilen derleme anlatısına göre, Diyarbakırlı bir avcı topluluğu hafta sonu Karacadağ’a gider. Geyik sürüsünün peşindeki av sırasında Halil’in tüfeğinden çıkan kurşun ağabeyi Ramazan’ı ölümcül biçimde yaralar. Ramazan’ın cenazesi Diyarbakır’a getirilir; aylar sonra aile Halil’den dul kalan yengesiyle evlenmesini ister. Halil bunu kabul etmez, yengesiyle kardeşlik bağını korur ve sonunda kentten ayrılır. Derleme, kardeş acısını ve geride kalanların yasını türkünün anlatısıyla ilişkilendirir. Bu sözlü hikâye, Seniha Güran’dan derlendiği belirtilen anlatı koludur.',
    storySources: [sources.geyikAvinaRecord, sources.contentAnalysisThesis],
    storyVariants: [
      { heading: 'Akademik içerik çözümlemesi', body: 'İçerik analizi çalışması av ve yaralanma imgelerini sevda ile etkilenme duygusunun mecazlı anlatımı olarak yorumlar. Bu okuma, Repertükül’de aktarılan kardeş acısı anlatısından ayrıdır.', certainty: 'Çimen Kaçmaz’ın türkü içerik analizi.', sources: [sources.contentAnalysisThesis] },
    ],
    placeLinks: [
      { placeId: 'karacadag', status: 'sözlü anlatı bağı', confidence: 'yüksek', evidence: 'Repertükül no. 2194 için aktarılan derleme anlatısı avcı grubunun Karacadağ’a gittiğini açıkça söyler; bu, türkü hikâyesidir.' },
    ],
    sources: [sources.geyikAvinaRecord, sources.contentAnalysisThesis, sources.geyikAvinaMusic, sources.erdag],
  },
  {
    id: 'mardin-kapisinda-kelek',
    title: 'Mardin Kapısında Kelek Bağlanmış',
    repertory: 'Diyarbakır varyantı · Çiğdem Erdoğan’ın Yemen türküleri incelemesi, 2016 · s. 93–94',
    performer: 'Hayri Yoldaş · derleyen; Hüsnü İpekçi · kaynak kişi',
    recording: 'Repertuvar varyantı · Yemen Türküsü',
    audioUrl: sources.yemenThesis.url!,
    storyHeading: 'Mardin Kapısı’ndan Yemen yoluna bağlanan ağıt',
    story: 'Çiğdem Erdoğan’ın Yemen türküleri üzerine çalışması, “Mardin Kapısında Kelek Bağlanmış” eserini Diyarbakır yöresine ait Yemen Türküsü varyantı olarak kaydeder. Tez künyesinde Hayri Yoldaş derleyen, Hüsnü İpekçi kaynak kişi olarak yer alır. Türkünün sözlerinde Mardin Kapısı ile Yemen’e giden askerler yan yana anılır; geride kalan anaların, babaların ve genç kadınların ayrılık acısı dile gelir. “Ano Yemen’dir, gülü çimendir” nakaratı, Diyarbakır kapısından başlayan kent anlatısını Yemen’e uzanan gurbet ve askerlik belleğine bağlar.',
    storySources: [sources.yemenThesis],
    storyVariants: [],
    placeLinks: [
      { placeId: 'mardin-kapi', status: 'başlıkta açıkça geçiyor', confidence: 'yüksek', evidence: 'Mardin Kapısı adı Yemen’e gidişi ve askerlerin vedasını anlatan varyantın başlığında yer alır.' },
    ],
    sources: [sources.yemenThesis],
  },
  {
    id: 'suyumuz-hamravattir',
    title: 'Suyumuz Hamravattır',
    repertory: 'Diyarbakır yöresi · Şamil Yeşilyurt’un türkü incelemesi ve repertuvar kaydı',
    performer: 'Şevket Beysanoğlu · kaynak kişi',
    recording: 'Diyarbakır yöresi repertuvar kaydı',
    audioUrl: sources.hamravatSong.url!,
    storyHeading: 'Hamravat adı ve şehir belleği',
    story: 'Diyarbakır yöresi repertuvar kaydı, Hamravat adını taşıyan bu türküyü şehirdeki başka yer adlarıyla birlikte kaydeder. Eserin başlığı tarihî Hamravat suyuyla açık bir ad bağı kurar; ancak kaynaklar türkünün belirli bir olayını, kişisini veya tarihî bir su yolu güzergâhında yaşandığını doğrulamaz. DİSKİ’nin kurumsal tarihçesi Hamravat suyunun Gözeli ve Serapgüzeli çevresinden Diyarbakır’a taşınmasını anlatır. Bu nedenle türkü anlatısı burada bir sevda metninin yer adlarıyla kurduğu şehir sahnesi olarak okunur; tarihî su yolunun kanıtı gibi sunulmaz.',
    storySources: [sources.hamravatSong, sources.hamravatDiski],
    storyVariants: [],
    placeLinks: [
      { placeId: 'hamravat', status: 'türkü varyantında geçiyor', confidence: 'yüksek', evidence: 'Hamravat adı türkü başlığında yer alır; DİSKİ’nin su tarihi kaydı tarihî kaynağı Gözeli/Serapgüzeli çevresine yerleştirir. Bu, olay yeri veya eski hattın güzergâhını kanıtlamaz.' },
    ],
    sources: [sources.hamravatSong, sources.hamravatDiski],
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
      { placeId: 'mardin-kapi', status: 'sözlü anlatı bağı', confidence: 'yüksek', evidence: 'Türkü Haramsu ile Urfa Kapı’yı anar; yerel kaynak Haramsu kanalını Mardin Kapı’dan Urfa Kapı yönüne uzanan eski kent su ağı içinde açıklar.' },
    ],
    sources: [sources.contentAnalysisThesis, sources.haramsuSong, sources.haramsuFolkloreStudy, sources.hevselFolklore, sources.haramsuMusic],
  },
  {
    id: 'yeni-kapi',
    title: 'Yeni Kapıda Atlılar',
    repertory: 'TRT repertuvarı · no. 3022 · Diyarbakır',
    performer: 'Şeyhmus Esenkuş',
    recording: 'TRT Radyo · Ankara Radyosu Radyo Sanatçıları Türk Halk Müziği Konseri · 2015',
    audioId: 'cgZnFlEvzT8',
    audioUrl: sources.newGateMusic.url,
    storyHeading: 'Necla ile Harun anlatısı ve türküde kalan nişan sözü',
    story: 'Türkü Arşivi’nde aktarılan sözlü varyant, varlıklı Nevaf Bey’in kızı Necla ile ailesinin yanında çalışan Harun’un birbirini sevdiğini anlatır. Ailenin sınıf farkı nedeniyle evliliğe karşı çıktığı, Harun’a ulaşması için içine altın saklanmış bir tavuk gönderildiği söylenir. Harun işareti anlayamayınca hediyeyi reddeder; Necla başka biriyle nişanlanır. Bu yanlış anlaşılma, anlatıda ayrılığın dönüm noktası olur.\n\nKaynak, öykünün Vedat Güldoğan tarafından 1999’da Ankara/Sincan’da Yusuf Tapan’ın eşi ve oğlundan derlendiğini bildirir.',
    storySources: [sources.newGateOralStory],
    storyVariants: [
      { heading: 'Sözlü anlatının aktarımı', body: 'Yusuf Tapan ailesinden derlenen varyantta Necla’nın gönderdiği tavuk içindeki altın, Harun’a sevgi işareti olarak gönderilir; Harun ise bunu yanlış yorumlayıp kabul etmez.', certainty: '1999’da Ankara/Sincan’da derlendiği bildirilen sözlü anlatı; bağımsız tarihî belge değildir.', sources: [sources.newGateOralStory] },
      { heading: 'Türküdeki söz ve yer adı', body: 'Repertuvar kaynağı türküyü Diyarbakır yöresine kaydeder. Yeni Kapı söz ve başlıkta geçer; atlıların kimliği ve gerçek rotası belirtilmez.', certainty: 'Repertuvar künyesi ile sözlü öykü ayrı kanıt türleridir.', sources: [sources.contentAnalysisThesis, sources.erdag] },
    ],
    placeLinks: [
      { placeId: 'yeni-kapi', status: 'başlıkta açıkça geçiyor', confidence: 'yüksek', evidence: 'Yeni Kapı adı türkü başlığında geçer; atlılar ve sevda anlatısı eserin hikâyesini kurar.' },
    ],
    sources: [sources.contentAnalysisThesis, sources.erdag, sources.newGateOralStory, sources.yusufTapanBiography, sources.newGateHistory, sources.newGateMusic],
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
    sources: [sources.bulbulSong, sources.bulbulMusic, sources.repertoireIndex],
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
    sources: [sources.fourCornersSong, sources.fourCornersMusic, sources.repertoireIndex],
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
      { placeId: 'dicle', status: 'repertuvar notunda açıklanıyor', confidence: 'yüksek', evidence: 'Repertükül açıklaması “şad akar” imgesini Dicle ile ilişkilendirir; türkü belirli bir kıyıyı veya köprüyü tanımlamaz.' },
    ],
    sources: [sources.contentAnalysisThesis, sources.sadAkarSong, sources.repertoireIndex, sources.sadAkarMusic],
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
    repertory: 'TRT repertuvarı · no. 2220 · Diyarbakır · kaynak kişi: Selahattin Mazlumoğlu',
    performer: 'Muzaffer Ertürk',
    recording: 'TRT Dinle · resmî katalog kaydı',
    audioUrl: sources.newGateSlopeMusic.url!,
    storyHeading: 'Yokuşta kalan bir sevda sesi',
    story: 'Dicle Üniversitesi tezindeki çözümlemede anlatıcı, sevdiğinin bakışına kapılmış fakat ona kavuşamamış bir âşıktır. Hayranlıkla başlayan sesleniş, karşılık bulmayan istekle siteme ve ayrılık kederine dönüşür. Gözyaşı ve yanma imgeleri, sevdanın yoğunluğunu artırır. “Yeni Kapının Yokuşu” adı, bu özlem ezgisini Yeni Kapı çevresinin kent belleğine yerleştirir.',
    storySources: [sources.contentAnalysisThesis, sources.newGateSlopeSong],
    storyVariants: [
      { heading: 'Kavuşamama ve yokuş imgesi', body: 'Anlatıcı sevdiğine kavuşamamayı ve bunun yarattığı kederi dile getirir; yokuş adı sevda anlatısının kent çerçevesidir.', certainty: 'İçerik çözümlemesi, s. 63–64.', sources: [sources.contentAnalysisThesis] },
      { heading: 'Repertuvar ve kayıt', body: 'Türkü 2220 numarasıyla Diyarbakır yöresine kaydedilmiştir. TRT Dinle kataloğunda Muzaffer Ertürk icrası yer alır.', certainty: 'Repertuvar künyesi ve resmî yayın kataloğu.', sources: [sources.newGateSlopeSong, sources.newGateSlopeMusic] },
    ],
    placeLinks: [
      { placeId: 'yeni-kapi', status: 'başlıkta açıkça geçiyor', confidence: 'yüksek', evidence: 'Başlık Yeni Kapı’nın yokuşunu adlandırır.' },
    ],
    sources: [sources.contentAnalysisThesis, sources.newGateSlopeSong, sources.newGateSlopeMusic],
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
      { placeId: 'surici-sokaklari', status: 'başlıkta açıkça geçiyor', confidence: 'orta', evidence: '“Küçeleri” Diyarbakır sokaklarını doğrudan anar; repertuvar tek bir sokak adı vermediği için atlas işareti Suriçi sokak ağının temsili odağıdır.' },
    ],
    sources: [sources.contentAnalysisThesis, sources.diyarbekirKuceleriSong, sources.diyarbekirKuceleriMusic],
  },
  {
    id: 'diyarbekir-ile-baglar-arasi',
    title: 'Diyarbekir ile Bağlar Arası',
    alternateTitle: 'Çavuş Türküsü',
    repertory: 'Diyarbakır folklor derlemesi · Şevket Beysanoğlu, Diyarbakır Folkloru 1. Kitap, 1943, s. 122',
    performer: 'Kebapçı Cemil Şallı',
    recording: '1943’te yayımlanan folklor derlemesindeki metin; doğrulanmış resmî ses kaydı bulunamadı',
    audioUrl: sources.diyarbekirBaglarSong.url!,
    storyHeading: 'Şeyh Matar adını taşıyan şehir türküsü',
    story: 'Beysanoğlu’nun Diyarbakır folkloru derlemesinde “Çavuş Türküsü” adıyla yer alan metin, Diyarbekir ile çevresindeki bağları anarak açılır; sevda, kıskançlık ve askerî hitaplar aynı anlatı içinde ilerler. Bir bölümünde anlatıcı Şeyh Matar’dan mum alıp yârinin yolunu gözlediğini söyler. Serap Tanyıldız’ın Dicle Üniversitesi dergisindeki incelemesi, bu Şeyh Matar adını halk arasında Dört Ayaklı Minare olarak bilinen Şeyh Mutahhar Camii veya çevresindeki mahalleyle açıkça ilişkilendirir. Kaynaklarda belirli bir âşık, olay tarihi veya kişisel yaşam öyküsü doğrulanmadığından, türkü burada sözlerindeki kent ve sevda anlatısı olarak sunulur.',
    storySources: [sources.fourFootSong, sources.diyarbekirBaglarSong],
    placeLinks: [
      { placeId: 'dort-ayakli', status: 'sözlerinde doğrudan geçiyor', confidence: 'yüksek', evidence: 'Derleme metninde “Şekh Matar’dan bir mum aldım” dizesi bulunur; akademik inceleme Şeyh Matar adını Dört Ayaklı Minare olarak bilinen cami/mahalleyle tanımlar.' },
    ],
    sources: [sources.fourFootSong, sources.diyarbekirBaglarSong],
  },
  {
    id: 'benusene-gideyim',
    title: 'Benüsen’e Gideyim',
    alternateTitle: 'Benüsen’e Gideyim Yârimi Ben Göreyim',
    repertory: 'TRT repertuvarı · no. 327 · Diyarbakır · kaynak kişi: Cemil Değer',
    performer: 'Bedri Ayseli',
    recording: 'YouTube Music · Bedri Ayseli sanatçı kataloğu',
    audioId: 'ySKGmV07mrs',
    audioUrl: sources.benuseneMusic.url!,
    storyHeading: 'Dicle kıyısındaki bahçelere duyulan özlem',
    story: 'Tez, Benüsen’i Yedikardeşler ve Evli Beden burçlarının dışında, Dicle yönündeki yeşil bir mesire alanı olarak tanımlar. Türkünün anlatıcısı sevdiğini görebilmek için Benüsen’e gitmek ister; böylece bahçe ve gezinti yeri özlem anlatısının sahnesine dönüşür. Repertuvar ve tez bu anlatıyı Benüsen adı çevresinde aktarır. Haritadaki durak, aynı adla anılan Ulu Beden Burcu’dur; eski mesire alanının tamamı tek bir işaretle gösterilemez.',
    storySources: [sources.benusenThesis, sources.benusenSong],
    storyVariants: [
      { heading: 'Tezdeki türkü okuması', body: 'Benüsen adı, sevdiği kişiyi görme arzusuyla birlikte anılır. Çimen Kaçmaz, mekânı sur burçlarının dışındaki Dicle kıyısı mesire alanı bağlamında açıklar.', certainty: 'İçerik çözümlemesi; gerçek kişilerin yaşam öyküsü iddiası değildir.', sources: [sources.benusenThesis] },
      { heading: 'Repertuvar ve icra', body: 'Repertükül kaydı eseri 327 numarayla ve kaynak kişi Cemil Değer bilgisiyle listeler. Bedri Ayseli’nin sanatçı kataloğunda aynı eser adıyla icra bulunur.', certainty: 'Repertuvar künyesi ve yayın kaydı.', sources: [sources.benusenSong, sources.benuseneMusic] },
    ],
    placeLinks: [
      { placeId: 'ben-u-sen', status: 'bağlamsal durak', confidence: 'orta', evidence: 'Türkü başlığı Benüsen gezinti alanını anar; atlas durağı aynı adla bilinen Ulu Beden Burcu’dur.' },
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
    id: 'hangi-bagin-bagbanisan',
    title: 'Hangi Bağın Bağbanısan Gülüsen',
    repertory: 'TRT repertuvarı · no. 2846 · Diyarbakır · kaynak kişi: Ramazan Şenses · derleyen/notaya alan: Ahmet Yamacı',
    performer: 'Gökhan Taş',
    recording: 'Gökhan Taş resmî sanatçı kanalı · LiBeRecords · 2020',
    audioId: 'qWZvIE76ytA',
    audioUrl: sources.hangiBagAudio.url!,
    storyHeading: 'Güzelliğe hayranlık ve kavuşma özlemi',
    story: 'Çimen Kaçmaz’ın içerik analizi bu Diyarbakır türküsünü sevgiliye duyulan hayranlık ve kavuşma özlemi üzerinden yorumlar. Repertuvar metnindeki “Diyarbakır etrafında bağlar var” dizesi, sevda anlatısını kentin bağ peyzajına taşır. Tarih ve mimarlık araştırmaları, bugünkü Bağlar ilçesinin batı kesiminde üzüm bağları ve bazalt taşlı bağ evleri bulunduğunu; bağ evlerinin 5 Nisan, Alipınar ve Kaynartepe çevresinde yer aldığını kaydeder. 1960’lardan sonra yoğun göçle bağ alanlarının yerini yapılaşma almaya başlar. Bağ Köşkü, bu yazlık yaşam ve bağ evi mimarisinden günümüze ulaşan yapılardan biridir; Dicle Üniversitesi kayıtları yapının kampüse taşınıp onarıldığını belgelemektedir. Türkü bu durakta, Diyarbakır’ın eski bağ kültürüyle birlikte dinlenir.',
    storySources: [sources.hangiBagRecord, sources.hangiBagThesis, sources.baglarVineyards, sources.baglarHistoricHomes, sources.baglarUniversity],
    storyVariants: [
    ],
    placeLinks: [
      { placeId: 'baglar', status: 'bağlamsal durak', confidence: 'orta', evidence: 'Türküde Diyarbakır çevresindeki bağlar anılır; tarih ve mimarlık kaynakları bugünkü Bağlar ilçesinin eski bağ kültürünü ve bağ evlerini belgeliyor.' },
    ],
    sources: [sources.hangiBagRecord, sources.hangiBagThesis, sources.repertoireIndex, sources.hangiBagAudio, sources.baglarVineyards, sources.baglarHistoricHomes, sources.baglarUniversity],
  },
  {
    id: 'makaram-sari-baglar',
    title: 'Makaram Sarı Bağlar',
    repertory: 'Diyarbakır yöresi · kaynak kişi: Selahattin Mazlumoğlu · tezde incelenen repertuvar eseri',
    performer: 'Hasan Yıldırım',
    recording: 'YouTube · Avrupa Müzik resmî ses yayını',
    audioUrl: sources.makaramAudio.url!,
    audioId: '_7AIX5kQRZY',
    storyHeading: 'Bağ imgesi içinde sevda ve sitem',
    story: 'Repertükül’de Hüsnü İpekçi ile Suphi Martağan’ın 1999’da derlediği ve Vedat Güldoğan’ın aktardığı sözlü anlatı, türküdeki sevda ve ayrılık temasını Aydın ile Asya’nın hikâyesine bağlar. Terzi Aydın, tahsildar Hulusi Bey’in kızı Asya’ya tutulur. Evlenmek ve işini düzene koymak umuduyla kumaş almak için İstanbul’a gider; dönünce Asya’nın başka bir aileye sözlendiğini öğrenir. Asya da sevdiği kişinin kendisi olduğunu fakat babasına karşı çıkamadığını anlatır. İkisi kaçmaya karar verince Aydın, arkadaşı Salih’ten yardım ister ve buluşmayı Urfa Kapısı’ndaki Sarıkız çevresinde kararlaştırırlar. Aydın ile Asya atla yola çıkar; anlatıya göre Gazi Köşkü’nün arkasından geçip Kurt Kayalıkları yönünde ilerleyerek bir köye sığınırlar. Jandarma köyü bulunca Asya, kendi isteğiyle geldiğini söyleyip Aydın’ın teslim olmasını ister. Aydın teslim olur ve Asya onu bekleyeceğini söyler.',
    storyVariants: [],
    placeLinks: [
      { placeId: 'gazi-kosku', status: 'sözlü anlatı bağı', confidence: 'yüksek', evidence: 'Repertükül’de aktarılan Aydın ile Asya hikâyesi, kaçış güzergâhını Gazi Köşkü’nün arkasından geçecek şekilde anlatır.' },
    ],
    sources: [sources.makaramFolklore, sources.makaramThesis, sources.contentAnalysisThesis, sources.makaramAudio],
  },
  {
    id: 'yeni-kapi-hancepek',
    title: 'Yeni Kapı Hançepek',
    repertory: 'TRT Türk Halk Müziği repertuvarı · no. 2219 · Diyarbakır · kaynak kişi: Celal Güzelses',
    performer: 'Celal Güzelses kaynaklı repertuvar kaydı',
    recording: 'TRT repertuvarı · no. 2219',
    audioUrl: sources.newGateHancepekArchive.url,
    storyHeading: 'Üç yer adıyla kurulan bir sevda sahnesi',
    story: 'TRT repertuvar incelemesi, Celal Güzelses’ten alınan “Yeni Kapı Hançepek” türküsünü 2219 numarayla kaydeder. Ezgi, Yeni Kapı, Hançepek ve Şeyh Matar adlarını aynı sevda sahnesinde buluşturur. Hançepek, Yeni Kapı çevresindeki tarihî mahalledir; Şeyh Matar da kapı yakınındaki türbe adıyla türküde geçer.\n\nAnlatıcı sevdiğine “gel gidelim” diye seslenir, ona çorap ve fistan almayı teklif eder. “Hayın yâr” ve “zalim yâr” karşılıklı seslenişleri sevdalıların atışmasını ve yakınlaşma isteğini ezgiye taşır. Repertuvar notunda aynı havanın “Karanfilli Mamiler” adıyla da okunduğu belirtilir.',
    storySources: [sources.newGateHancepekThesis, sources.newGateHancepekThesisRecord],
    storyVariants: [{ heading: 'Repertuvar ve varyant adı', body: 'İnönü Üniversitesi açık arşivindeki repertuvar incelemesi eseri 2219 numarasıyla verir; aynı notta bu havanın “Karanfilli Mamiler” adıyla da okunduğu belirtilir.', certainty: 'Repertuvar künyesi ve nota açıklaması.', sources: [sources.newGateHancepekThesis, sources.newGateHancepekArchive] }],
    placeLinks: [
      { placeId: 'yeni-kapi', status: 'başlıkta açıkça geçiyor', confidence: 'yüksek', evidence: 'Yeni Kapı adı repertuvar başlığında ve sözlerinde doğrudan geçer.' },
      { placeId: 'surici-sokaklari', status: 'başlıkta açıkça geçiyor', confidence: 'yüksek', evidence: 'Türküde Hançepek adı geçer; repertuvar notu burayı Yeni Kapı çevresindeki tarihî mahalle olarak tanımlar.' },
    ],
    sources: [sources.contentAnalysisThesis, sources.newGateHancepekThesis, sources.newGateHancepekThesisRecord, sources.newGateHancepekArchive, sources.repertoireIndex],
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
  'mardin-kapi', 'yeni-kapi', 'dort-ayakli', 'ben-u-sen', 'kirklar', 'hevsel',
  'on-gozlu', 'karacadag', 'surici-sokaklari', 'dicle', 'hamravat', 'baglar', 'gazi-kosku',
]);
const curatedSongOrder = [
  'mardin-kapi', 'uc-kardestik-geyik-avina', 'yeni-kapi', 'yeni-kapi-hancepek', 'benusene-gideyim',
  'suzan-suzi', 'ogul-bugun-duman-almis-hevseli', 'diyarbekir-sad-akar', 'diyarbekir-ile-baglar-arasi',
  'diyarbekir-kuceleri', 'yeni-kapinin-yokusu', 'mardin-kapisinda-kelek',
  'suyumuz-hamravattir', 'haram-sudan-atladim', 'hangi-bagin-bagbanisan', 'makaram-sari-baglar',
];
const curatedSongIds = new Set(curatedSongOrder);
const curatedSongRank = new Map(curatedSongOrder.map((id, index) => [id, index]));
export const songs: Song[] = allSongs
  .filter((song) => curatedSongIds.has(song.id))
  .sort((a, b) => (curatedSongRank.get(a.id) ?? Number.MAX_SAFE_INTEGER) - (curatedSongRank.get(b.id) ?? Number.MAX_SAFE_INTEGER))
  .map((song) => ({ ...song, placeLinks: song.placeLinks.filter((link) => curatedPlaceIds.has(link.placeId)) }))
  .filter((song) => song.placeLinks.length > 0);

// Only places with an actual song-to-place record can enter the atlas. Curated
// priorities are filtered through that relation so an unlinked landmark cannot
// accidentally return to the map or place index.
const songPlaceIds = new Set(songs.flatMap((song) => song.placeLinks.map((link) => link.placeId)));
const featuredPlaceCandidates = [
  'mardin-kapi', 'yeni-kapi', 'dort-ayakli', 'kirklar', 'ben-u-sen', 'hevsel',
  'on-gozlu', 'karacadag', 'surici-sokaklari', 'dicle', 'hamravat', 'baglar', 'gazi-kosku',
];
export const featuredPlaceIds = featuredPlaceCandidates.filter((id) => songPlaceIds.has(id));
const featuredRank = new Map(featuredPlaceIds.map((id, index) => [id, index]));
export const places: Place[] = allPlaces
  .filter((place) => songPlaceIds.has(place.id))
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
    subtitle: 'Kırklar Dağı · On Gözlü Köprü · Dicle Nehri',
    description: 'Suzan Suzi çevresinde aktarılan sözlü efsaneyi ve Dicle’yle kurulan türkü bağlarını kaynaklarıyla incele.',
    stops: ['kirklar', 'on-gozlu', 'dicle'],
    color: '#477968',
    durationHint: 'Yaklaşık yürüyüş · yokuş ve duraklarda kalış hariç',
    recommendedMode: 'walking',
  },
  {
    id: 'hamravat-yeni-kapi-drive',
    title: 'Hamravat’tan Yeni Kapı’ya',
    subtitle: 'Hamravat kaynak bölgesi · Yeni Kapı',
    description: 'Kaynak bölgesiyle tarihî kapıyı otomobil yol ağı üzerinde birleştiren yaklaşık kent rotası; tarihî Hamravat su kanalının güzergâhını göstermez.',
    stops: ['hamravat', 'yeni-kapi'],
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
  sources.hamravatDiski,
  sources.hamravatStudy,
  sources.hamravatHistory,
  sources.baglarDistrict,
  sources.baglarPlan,
  sources.karacadağGeography,
  sources.karacadağLegend,
  sources.unesco,
  sources.ministryHeritage,
  sources.trtDiyarbakirPlaylist,
  { label: 'Project OSRM · Route API documentation', url: 'https://project-osrm.org/docs/v26.6.1/http.html' },
  { label: 'OSRM demo server · makul ticari olmayan kullanım, hizmet garantisi yok', url: 'https://github.com/Project-OSRM/osrm-backend/wiki/Demo-server' },
  { label: 'NASA GIBS · açık WMTS hizmet erişimi ve MODIS uydu katmanı belgeleri', url: 'https://nasa-gibs.github.io/gibs-api-docs/access-basics/' },
  { label: 'NASA GIBS · uydu katmanı çözünürlük tablosu', url: 'https://nasa-gibs.github.io/gibs-api-docs/access-advanced-topics/' },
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
  sources.newGateHancepekThesis,
  sources.yemenThesis,
  sources.hamravatSong,
  sources.haramsuSong,
  sources.haramsuFolkloreStudy,
  sources.repertukulDiyarbakir,
];
