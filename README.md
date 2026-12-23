# Diyarbakır’ın Türkü Haritası

Diyarbakır türkülerindeki yer adlarını, kültürel peyzajı ve kaynaklı anlatıları interaktif atlas, durak sayfaları ve kültür rotalarında bir araya getiren web projesi.

## Başlatma

Node.js 20.19+ (veya 22.12+) ve npm gerekir.

```powershell
npm install
npm run dev
```

Üretim paketini oluşturup yerel olarak açmak için:

```powershell
npm run build
npm run preview
```

## Güncel içerik

- Atlas: 10 kaynaklı durak, 11 ilişkili türkü ve 3 kültür rotası.
- Bağlar ilçesi ve Hamravat atlas durağı olarak yer almaz. “Makaram Sarı Bağlar” repertuvar başlıklı türküdür; kaynaklı hikâye bağı Gazi Köşkü’ne kuruludur.
- Türkü anlatısı, tarihî mekân anlatısı ve halk rivayeti ayrı gösterilir. Kanıtlanmamış rivayetler tarihî olay gibi sunulmaz.
- Görünen her türkü YouTube kimliğiyle site içindeki oynatıcıya bağlanır. `npm run audit:youtube` video başlığını, gömme iznini ve YouTube’un anlık oynatılabilirlik durumunu kontrol eder. Kontrol, her tarayıcıda oynatım garantisi vermez; YouTube/ağ kısıtında video bağlantısı da sunulur.
- Fotoğraflarda kaynak ve lisans künyesi bulunur. Kırklar Dağı için UNESCO sayfasındaki görsel birincil seçenektir; yüklenemezse CC BY 3.0 geniş peyzaj görsellerine geçilir. Bu yedekler yakın plan dağ çekimi değildir.

## Harita ve rotalar

Atlas, OpenStreetMap sokak haritası ile NASA GIBS üzerindeki 15 Haziran 2025 tarihli MODIS Terra True Color görüntüsü arasında geçiş sunar. Uydu katmanı yaklaşık 300 m/piksel çözünürlüktedir ve sokak ayrıntısı vermez. Yürüyüş çizgileri yerel OSM yaya ağı kesitinden hesaplanır; kapsam dışındaki yerlere uydurma yol eklenmez. Otomobil rotası OSRM demo hizmetini kullanır; canlı trafik veya saha erişilebilirliği garantisi vermez.

## Kontroller

```powershell
npm run audit:data
npm run audit:youtube
npm run build
npm run report:qa
node scripts/export-content.cjs
```

`KONTROL-RAPORU.md` güncel durak, fotoğraf, türkü, hikâye ve koordinat kaynaklarını listeler. `Diyarbakirin-Turku-Haritasi-Teslim-Icerigi.txt` seçili içeriklerin düz metin kopyasıdır.

## Telif ve kaynak kullanımı

Site türkü ses dosyası veya video kopyalamaz; yayıncı oynatıcısını kullanır. Kaynak gösterimi tek başına telif izni değildir. Açık lisanslı görsellerin kaynak sayfası ve lisansı galeride yer alır. Kullanıcı tarafından sağlanan fotoğraflar için kullanım izni beyanı, beyanı bağımsız olarak doğrulanmış bir belge yerine geçmez.

## Proje yapısı

- `src/data.ts` — mekânlar, türküler, kaynaklar ve rota kayıtları
- `src/routes.ts` — yerel yaya ağı rotası ve OSRM otomobil rotası
- `src/MapCanvas.tsx` — Leaflet haritası, katmanlar ve rota işaretleri
- `src/App.tsx` — atlas, Rotam, türkü arşivi ve kaynakça
- `src/YouTubePlayer.tsx` — sayfa içi YouTube oynatıcı
- `src/QRCodeShare.tsx` — durak/türkü paylaşım kodu
- `public/assets/` — atıflı görseller
- `public/data/walking-network.geojson` — ODbL kapsamındaki yerel yol ağı kesiti

## GitHub Pages

`.github/workflows/deploy.yml`, `main` dalına gönderimden sonra uygulamayı derleyip GitHub Pages’e yollar. Bu kopyada henüz GitHub remote veya yayın adresi bağlı değildir.
