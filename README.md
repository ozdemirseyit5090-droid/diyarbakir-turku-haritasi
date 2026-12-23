# Diyarbakır’ın Türkü Haritası

Diyarbakır türkülerindeki yer adlarını, kültürel peyzajı ve anlatıları etkileşimli atlas, durak hikâyeleri ve kültür rotalarıyla bir araya getiren web projesi.

## Başlatma

Node.js 20.19+ (veya 22.12+) ve npm gerekir.

```powershell
npm install
npm run dev
```

Vite adresi terminalde gösterir. Üretim paketini oluşturup yerel olarak açmak için:

```powershell
npm run build
npm run preview
```

Kaynak, görsel, türkü-mekân bağı ve rota veri denetimi için:

```powershell
npm run audit:data
npm run report:qa
```

## İçerik

- 13 harita durağı ve kaynaklı biçimde ilişkili 16 türkü kaydı bulunur.
- Türkü hikâyesi, mekânın tarihî anlatısı ve varsa halk rivayeti ayrı bölümlerde sunulur. Rivayetler tarihî olay kaydı gibi yazılmaz.
- Her durağın fotoğrafı/çizimi, üreticisi, kaynak sayfası ve lisans bağlantısı galeride yer alır. Galeriler en fazla üç görseldir. Hamravat için doğrulanmış yeniden kullanım lisanslı fotoğraf bulunamadığından, tarihî su yolunu anlatan özgün ve ölçeksiz bir şema kullanılır.
- Kaynaklar durak ve türkü ayrıntılarında görünür. Sağlanan tezler, repertuvar kayıtları ve kurumsal kaynaklar içerik seçiminde önceliklidir.
- 11 kayıtta YouTube oEmbed başlık ve yayıncı bilgisi eşleşen video kimliğini doğrular; site içindeki YouTube oynatıcı bu yayını çağırır. Diğer 5 eser için eşleşen, gömülebilir kayıt doğrulanmadı; bunlarda doğrulanmamış oynat düğmesi yerine repertuvar kaynağı açılır. YouTube, bölge/hesap/ağ veya yayıncı gömme ayarına göre videoyu engelleyebilir; sitede aynı kaynağa açılan yedek bağlantı bulunur. Her cihazda oynama garantisi verilemez.

## Harita ve rotalar

Atlas, OpenStreetMap sokak haritası ile NASA GIBS üzerindeki 15 Haziran 2025 tarihli MODIS Terra True Color arşiv görüntüsü arasında geçiş sunar. Bu NASA katmanı yaklaşık 300 m/piksel çözünürlüktedir; şehir içi ayrıntı veya yol tarifi için uygun değildir. Harita üzerinde NASA GIBS / ESDIS atfı ve katman seçilince çözünürlük/tarih bilgisi görünür. Durak araması ve kültürel, beşerî, doğal sınıf filtreleri birlikte çalışır. Seçilen duraklar rota görünümünde mavi işaretlenir.

Yürüyüş rotaları `public/data/walking-network.geojson` içindeki OSM yaya ağı üzerinde yerelde hesaplanır. Bu veri Sur merkezi ile Dicle kıyısındaki belirli koridorları kapsar; il genelini kapsamaz. Veri dışında kalan noktalar için düz çizgiyle yanlış yaya rotası üretilmez. Otomobil rotası, kullanıcı rota istediğinde OSRM demo hizmetinden alınır; paylaşımlı hizmettir, makul ticari olmayan kullanıma yöneliktir ve çalışma süresi/yanıt garantisi vermez. Harita ve yol ağı üzerinde olmayan kısımlar için patika uydurulmaz.

Harita ve yol verisi kesiti 2026-11-28 tarihlidir; OSM katkıcı atfı ve ODbL bağlantısı haritada gösterilir. OSM standart raster kutucukları için hizmet politikası geçerlidir; hizmet en iyi çaba esaslıdır ve yoğun kullanım için barındırma garantisi vermez. Uydu altlığı NASA GIBS WMTS ile yüklenir; GIBS erişim belgeleri servisi kamuya açık standart web hizmeti olarak tanımlar. Uydu görüntüsü bölgesel bağlam içindir, sokak rotasının yerine geçmez.

## Ses, görsel ve kullanım hakları

Site türkü ses dosyası veya video kopyalamaz. YouTube kaydı yayıncının sayfasındaki gömülü oynatıcıyla çağrılır; yayıncı videoyu kaldırır ya da gömmeyi kapatırsa video çalışmayabilir. Kaynak gösterimi tek başına telif izni değildir. Açık lisanslı fotoğrafların kaynak sayfası ve lisansı görünür. Kullanıcının sağladığı iki fotoğraf için kullanıcı çekim veya yazılı kullanım izni olduğunu beyan etti; bu beyan site üzerinde künye olarak gösterilir, ayrıca bağımsız biçimde doğrulanmış değildir.

Hikâyelerden Türkçe sesli okuma, cihazın kendi metin okuma motorunu kullanır. Durak ve türkü için kalıcı hash bağlantılı QR kodu yayında PNG veya SVG olarak indirilebilir. Yerel önizleme, siteye ait herkese açık HTTPS adresi henüz belli olmadığından baskıya uygun QR üretmez.

## Kaynak metni dışa aktarma

Türkü, durak, hikâye, fotoğraf künyesi ve kaynak özetini UTF-8 metin olarak üretmek için:

```powershell
node scripts/export-content.cjs
```

Komut `Diyarbakirin-Turku-Haritasi-Teslim-Icerigi.txt` dosyasını günceller.

`npm run report:qa` durak, fotoğraf, türkü ve konum künyelerini `KONTROL-RAPORU.md` içinde derler; ayrıca bu oturumda hangi kontrollerin yapılmadığını açıkça listeler.

## Proje yapısı

- `src/data.ts` — mekânlar, türküler, kaynaklar ve rota kayıtları
- `src/routes.ts` — yerel yürüyüş ağı rotası ve OSRM otomobil rotası
- `src/MapCanvas.tsx` — Leaflet haritası, katmanlar, durak ve rota işaretleri
- `src/App.tsx` — atlas, Rotam, türkü arşivi ve kaynakça
- `src/YouTubePlayer.tsx` — sayfa içi YouTube oynatıcı
- `src/QRCodeShare.tsx` — durak/türkü paylaşım kodu
- `src/ReadAloud.tsx` — cihazdaki Türkçe sesli okuma
- `public/assets/` — atıflı görseller ve özgün Hamravat şeması
- `public/data/walking-network.geojson` — ODbL kapsamındaki yerel yol ağı kesiti

## GitHub Pages

`.github/workflows/deploy.yml`, `main` dalına gönderimden sonra uygulamayı derleyip GitHub Pages’e yollar. Vite `base` değeri depo alt yolu için otomatik ayarlanır. Bu klasörde henüz GitHub remote veya yayın adresi tanımlı değildir; iş akışı depoya bağlanınca çalışır.

1. Projeyi GitHub deposuna gönderin ve varsayılan dalı `main` yapın.
2. Depoda **Settings → Pages → Build and deployment → Source** bölümünden **GitHub Actions** seçin.
3. `main` dalına gönderimden sonra **Actions** sekmesinden dağıtım durumunu kontrol edin.
