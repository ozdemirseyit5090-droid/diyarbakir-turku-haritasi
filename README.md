# Diyarbakır’ın Türkü Haritası

Diyarbakır türkülerindeki yer adlarını, kültürel peyzajı ve kaynaklı anlatıları interaktif atlas, durak sayfaları ve kültür rotalarında bir araya getiren web projesi.

## Başlatma

Node.js 20.19+ (veya 22.12+) ve npm gerekir.

```powershell
npm install
npm run dev
npm run build
```

## Güncel içerik ve ses

- Atlas: 10 kaynaklı durak, 10 türkü kaydı ve 3 kültür rotası.
- Üst menüdeki EN seçeneği durak ve türkü anlatıları, galeri açıklamaları, oynatıcı ve rota arayüzü için İngilizce içerik sunar. Kaynakların yayımlanmış başlıkları bibliyografik doğruluk için özgün dilinde korunur.
- Fotoğraf galerileri yedi saniyede bir ilerler; fareyle üzerine gelindiğinde, klavye odağı galerideyken veya hareket azaltma tercihi açıkken otomatik geçiş durur. Geçiş kullanıcı tarafından kapatılıp açılabilir.
- Tarihî anlatı ile rivayet ayrı gösterilir; kaynaklandırılmış rivayet yoksa doğrulanmamış anlatı eklenmez. Türkü ve mekân kayıtlarındaki ilişki verisi korunur; ziyaretçi sayfalarında güven/ilişki kartları gösterilmez.
- Türküler görünür YouTube IFrame Player API oynatıcısıyla çalar. Gömülebilen resmî kayıt yoksa “Kayıt yakında” gösterilir. Yalnız yazılı izinli kayıt `public/audio/` altında `localAudioPath` ile eklenebilir; kullanıcıya dosya seçtirilmez.
- Fotoğraf için kadraj, fotoğrafçı, kaynak, lisans ve biliniyorsa çekim tarihi verilir. Doğrulanamayan alanlar açıkça belirtilir.
- On Gözlü Köprü galerisinden 2020 gece karesi çıkarılmıştır. Karacadağ’ın önceki üçüncü galeri öğesi olan özgün kış illüstrasyonu da istek üzerine kaldırılmıştır; lisansı doğrulanmış karlı fotoğraf bulunmadığından kış görseli eklenmemiştir.

## Harita ve rotalar

OpenStreetMap sokak karoları kullanılır; bağlantı aksarsa yerel OSM vektör karoları yedek olur. Yaya rotaları `routing.openstreetmap.de/routed-foot` üzerinden istenir. Duraklara 15 metreden fazla yaklaşma farkı varsa yaklaşık erişim çizgisi kesikli gösterilir. Otomobil rotası OSRM demo hizmetini kullanır.

Uydu katmanı Maxar / Vantor Open Data'nın 18 Haziran 2022 tarihli, deprem öncesi görüntülerini kullanır. Sağlayıcı koşulları CC BY-NC 4.0 olduğundan yalnız ticari olmayan kullanım içindir; haritada atıf ve lisans görünür. Görüntüler güncel yapı durumunu göstermez. Ticari yayın gerekirse bu katmanı kapatıp uygun lisanslı bir sağlayıcı anahtarı yapılandırın. [Maxar Open Data kullanım protokolü](https://maxar-marketing.s3.amazonaws.com/files/downloads/119757_opendataprotocol_2020_04.pdf).

Canlı Esri uydu tabanı isteğe bağlıdır. Esri Developers hesabında bir API anahtarı oluşturun, anahtarı yalnızca GitHub Pages alan adına sınırlandırın ve anahtarı depo içinde değil, yerel `.env.local` dosyasında saklayın:

```text
VITE_ARCGIS_API_KEY=buraya_anahtar
```

GitHub Actions veya diğer derleme ortamında aynı değişkeni secret olarak tanımlayın. Anahtar ayarlı değilken harita lisanslı 2022 Maxar/Vantor görüntüsüne döner; canlı Esri tabanı ayarlı değilken "canlı" diye sunulmaz.

Kaynaklı atlas noktaları `src/places.geojson` dosyasındadır. Bu sürümde sur/Hevsel tema katmanlarının açma kapama arayüzü, mesafe ölçme ve GeoJSON indirme henüz bulunmuyor.

## Fotoğraf inceleme araçları

```powershell
npm run photos:prepare
npm run photos:review
```

## Durak QR kodları

Yayımlanmış HTTPS adresini verdikten sonra her durağın PNG ve SVG QR kodunu topluca üret:

```powershell
$env:SITE_URL = 'https://kullanici.github.io/proje/'
npm run qr:export
```

Dosyalar `public/qr/` altına yazılır. QR bağlantısı `#durak/<mekân-id>` açar; sitedeki durak kartları da yayın adresinden kendi kodlarını indirir. Gerçek yayın adresi doğrulanmadan baskı kodu üretme.

## Kontroller ve döküm

```powershell
npm run audit:data
npm run audit:youtube
npm run build
node scripts/export-content.cjs
```

## Telif ve yayın

Site türkü ses/video dosyası kopyalamaz. Yalnızca resmî YouTube gömme veya projeye yazılı izinli ses dosyası kullanılır. Kaynak gösterimi telif izni yerine geçmez. `.github/workflows/deploy.yml` GitHub Pages yayını için yapılandırılmıştır; Android APK paketlemesi bu sürümün kapsamında değildir.
