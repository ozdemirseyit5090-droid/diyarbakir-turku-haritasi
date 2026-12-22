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
```

## İçerik

- 12 harita durağı ve bu duraklarla kaynaklı biçimde ilişkili 15 türkü kaydı bulunur.
- Türkü hikâyesi, mekânın tarihî anlatısı ve varsa halk rivayeti ayrı bölümlerde sunulur. Rivayetler tarihî olay kaydı gibi yazılmaz.
- Her durağın fotoğrafı/çizimi, üreticisi, kaynak sayfası ve lisans bağlantısı galeride yer alır. Galeriler en fazla üç görseldir. Hamravat için doğrulanmış yeniden kullanım lisanslı fotoğraf bulunamadığından, tarihî su yolunu anlatan özgün ve ölçeksiz bir şema kullanılır.
- Kaynaklar durak ve türkü ayrıntılarında görünür. Sağlanan tezler, repertuvar kayıtları ve kurumsal kaynaklar içerik seçiminde önceliklidir.
- 11 kayıtta, kaynağı denetlenmiş YouTube videosu site içindeki YouTube oynatıcısında açılır. Diğer 4 eser için eşleşen, gömülebilir bir YouTube kaydı doğrulanmadı; bunlarda repertuvar ve anlatı kaynakları gösterilir, doğrulanmamış video oynat düğmesi sunulmaz.

## Harita ve rotalar

Atlas, OpenStreetMap sokak haritası ve Esri uydu katmanı arasında geçiş sunar. Durak araması ve kültürel, beşerî, doğal sınıf filtreleri birlikte çalışır. Seçilen duraklar rota görünümünde mavi işaretlenir.

Yürüyüş rotaları `public/data/walking-network.geojson` içindeki OSM yaya ağı üzerinde yerelde hesaplanır. Bu veri Sur merkezi ile Dicle kıyısındaki belirli koridorları kapsar; il genelini kapsamaz. Veri dışında kalan noktalar için düz çizgiyle yanlış yaya rotası üretilmez. Otomobil rotası, kullanıcı rota istediğinde OSRM hizmetinden alınır; internet hizmeti erişilemiyorsa site hata durumunu gösterir.

Harita ve yol verisi kesiti 2026-11-28 tarihlidir; OSM katkıcı atfı ve ODbL bağlantısı haritada gösterilir. Uydu katmanında Esri atfı bulunur.

## Ses, görsel ve kullanım hakları

Site türkü ses dosyası veya video kopyalamaz. YouTube kaydı yayıncının sayfasındaki gömülü oynatıcıyla çağrılır; yayıncı videoyu kaldırır ya da gömmeyi kapatırsa video çalışmayabilir. Kaynak gösterimi tek başına telif izni değildir. Fotoğraflar dosya sayfasında belirtilen açık lisans koşullarıyla kullanılır; her fotoğrafın kaynak ve lisans bağlantısı görünür. Yeni içerik eklenirken kaynak doğrulaması ve lisans koşulları ayrıca incelenmelidir.

Hikâyelerden Türkçe sesli okuma, cihazın kendi metin okuma motorunu kullanır. Durak ve türkü için QR paylaşım bağlantısı üretilebilir.

## Kaynak metni dışa aktarma

Türkü, durak, hikâye, fotoğraf künyesi ve kaynak özetini UTF-8 metin olarak üretmek için:

```powershell
node scripts/export-content.cjs
```

Komut `Diyarbakirin-Turku-Haritasi-Teslim-Icerigi.txt` dosyasını günceller.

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

`.github/workflows/deploy.yml`, `main` dalına gönderimden sonra uygulamayı derleyip GitHub Pages’e yollar. Vite `base` değeri depo alt yolu için otomatik ayarlanır.

1. Projeyi GitHub deposuna gönderin ve varsayılan dalı `main` yapın.
2. Depoda **Settings → Pages → Build and deployment → Source** bölümünden **GitHub Actions** seçin.
3. `main` dalına gönderimden sonra **Actions** sekmesinden dağıtım durumunu kontrol edin.
