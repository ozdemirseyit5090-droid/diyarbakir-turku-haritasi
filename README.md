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

- Atlas: 10 kaynaklı durak, 12 ilişkili türkü ve 3 kültür rotası.
- Bağlar ilçesi ve Hamravat atlas durağı olarak yer almaz. “Makaram Sarı Bağlar” repertuvar başlıklı türküdür; kaynaklı hikâye bağı Gazi Köşkü’ne kuruludur.
- Türkü anlatısı, tarihî mekân anlatısı ve halk rivayeti ayrı gösterilir. Kanıtlanmamış rivayetler tarihî olay gibi sunulmaz.
- Her türkü kartında yayın ya da repertuvar kaynak sayfası bağlantısı ve cihazından izinli ses dosyası seçerek dinleme alanı bulunur. Seçilen dosya sayfa açıkken bellekte kalır, sunucuya gönderilmez ve sayfa yenilenince silinir. “Yeni Kapı Hançepek” için Türkü Arşivi’nde yayımlanmış kayıt bulunmadığı bildiriliyor.
- Fotoğraflarda kaynak ve lisans künyesi bulunur. Kırklar Dağı için UNESCO görsel kaydına bağlantı verilir. Yeniden kullanım izni doğrulanmış bir fotoğraf bulunana kadar başka bir yerin fotoğrafı gösterilmez.

## Yerel fotoğraf seçimi

```powershell
npm run photos:prepare
npm run photos:review
```

Seçim sayfası `http://127.0.0.1:4176/` adresinde açılır. İlk komut Wikimedia Commons adaylarını `tmp/photo-review` altında hazırlar. İkinci komut mevcut fotoğrafları ve adayları kaynaklarıyla gösterir. Her durak için en fazla üç fotoğraf seçilip kodlar kopyalanabilir. Seçimler kendiliğinden siteye yayımlanmaz.

## Harita ve rotalar

Diyarbakır merkezinde sokak görünümü öncelikle standart OpenStreetMap
kutucuklarını kullanır. Bağlantı aksarsa 25 Aralık 2026 tarihli
OpenStreetMap verisinden çizilen yerel vektör parçaları yedek olarak
gösterilir. Yerel kapsam
40.210–40.270 doğu boylamı ve 37.875–37.935 kuzey enlemidir. Dışarıda
standart OpenStreetMap kutucukları kullanılır ve internet gerekir. Yerel
veri `public/data/street-atlas/` altında ODbL kapsamında sunulur.
Kaynak ve lisans için [OpenStreetMap](https://www.openstreetmap.org/copyright)
sayfasına bakın.

Vektör verisini yeniden üretmek için `python scripts/build-street-atlas.py
--download` komutu ilgili OSM alanlarını indirip yerel dosyaları oluşturur.
İndirilen XML dosyaları geçici `tmp/osm-map/` klasöründe tutulur.
Uydu katmanında varsayılan **Ayrıntılı mozaik**, EOxCloudless Sentinel-2
2025 görüntüsünü kullanır. ArcGIS anahtarı yapılandırılmışsa varsayılan
görüntü Esri World Imagery olur. İsteğe bağlı **Son çekim**, NASA CMR kataloğundan Diyarbakır
merkezi veya Karacadağ için son 30 gündeki uygun HLS S30 çekim gününü bulur.
Görüntüler OpenVEDA TiTiler-CMR üzerinden sunulur. Seçilen gün arayüzde
gösterilir. Görüntü yaklaşık 30 m çözünürlüklüdür ve bulutlar ya da boşluklar
olabilir. Bu bir canlı video yayını değildir. Sekme görünürken 30 dakikada bir
katalog yeniden sorgulanır. Sorguda ziyaretçinin GPS koordinatları yerine
atlasın sabit bölge merkezleri kullanılır. Harita karoları görüntülenen alan
için ilgili sağlayıcıdan istenir. Hizmete ulaşılamazsa yıllık mozaik gösterilir
ve durum ekranda belirtilir.

EOxCloudless Sentinel-2 görüntüsünde 14.
düzeyden sonra mevcut görüntü büyütülür, yeni ayrıntı eklenmez. Harita 19. düzeye kadar
yakınlaştırılabilir. Diyarbakır merkezi ve Karacadağ çevresi için 14. düzeydeki
karolar yerel olarak da bulunur. Görüntünün doğal çözünürlüğü yaklaşık 10 metredir.

Daha ayrıntılı görüntü için bir ArcGIS Location Platform veya ArcGIS Online
hesabından Basemap Styles erişimi olan bir tarayıcı API anahtarı edinilebilir.
Yerel denemede Uydu görüntüsü → Eski Esri uydu görünümü alanından anahtar
girilebilir. Bu giriş yalnızca açık sayfada geçerlidir ve kaydedilmez.
Proje kökünde `.env.local` dosyasına `VITE_ARCGIS_API_KEY=anahtariniz` yazıp
geliştirme sunucusunu yeniden başlatın veya üretim derlemesini yeniden alın.
Anahtar istemci derlemesinde görünür. Yalnızca tarayıcı kullanımına uygun,
gereken yetkilerle sınırlandırılmış bir anahtar kullanın. Hizmetin kullanım
koşulları ve ücretlendirmesi hesabınıza bağlıdır. Anahtar yoksa EOxCloudless
gösterilir. ArcGIS görüntülerinin tarihi ve çözünürlüğü bölgeye göre değişir.
[ArcGIS hizmet bilgisi](https://developers.arcgis.com/rest/basemap-styles/service-data/)

EOxCloudless 2025 mozaiği CC BY-NC-SA 4.0 koşullarına tabidir. Ticari olmayan kullanım ve harita üzerindeki atıf gerekir. [EOX lisans koşulları](https://cloudless.eox.at/documentation/license) · [NASA HLS](https://hls.gsfc.nasa.gov/) · [TiTiler-CMR örneği](https://developmentseed.org/titiler-cmr/1.1.7/api/visualizing_orbital_swath_data/). Yürüyüş çizgileri yerel OSM yaya ağı kesitinden hesaplanır; kapsam dışındaki yerlere uydurma yol eklenmez. Otomobil rotası OSRM demo hizmetini kullanır; canlı trafik veya saha erişilebilirliği garantisi vermez.

### Diyarbakır merkezinde ayrıntılı uydu görüntüsü

Varsayılan bölgesel uydu görünümü, merkezde OpenAerialMap kataloğundaki
Maxar Open Data görüntülerini EOxCloudless üzerine yerleştirir. Maxar
çekimleri 18 Haziran 2022 tarihlidir ve yaklaşık 37 cm yer örnekleme
aralığına sahiptir. Deprem öncesi görüntüler güncel yapı durumunu göstermez.
Katalog kapsamı dışında ve düşük yakınlaştırma düzeylerinde Sentinel-2
mozaiği kullanılır. Karacadağ için bu yüksek çözünürlüklü kapsam yoktur.

Maxar görüntüleri [CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/)
lisansındadır. EOxCloudless da ticari olmayan kullanımla sınırlıdır. Ticari
yayın için ayrıca uygun lisans gerekir.
[Maxar katalog künyesi](https://api.imagery.hotosm.org/stac/collections/maxar-opendata)
ve [olay koleksiyonu](https://maxar-opendata.s3.amazonaws.com/events/Kahramanmaras-turkey-earthquake-23/collection.json).
Kullanılan sahne kimlikleri `src/diyarbakirImagery.ts` dosyasındadır.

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

Site türkü ses dosyası veya video kopyalamaz. Yerel ses oynatıcı kullanıcının cihazından seçtiği dosyayı açar. Kaynak gösterimi tek başına telif izni değildir. Açık lisanslı görsellerin kaynak sayfası ve lisansı galeride yer alır. Kullanıcı tarafından sağlanan fotoğraflar için kullanım izni beyanı, beyanı bağımsız olarak doğrulanmış bir belge yerine geçmez.

## Proje yapısı

- `src/data.ts` — mekânlar, türküler, kaynaklar ve rota kayıtları
- `src/routes.ts` — yerel yaya ağı rotası ve OSRM otomobil rotası
- `src/MapCanvas.tsx` — Leaflet haritası, katmanlar ve rota işaretleri
- `src/App.tsx` — atlas, Rotam, türkü arşivi ve kaynakça
- `src/SongAudioPlayer.tsx` — cihazdaki izinli ses dosyası oynatıcısı ve yayın bağlantısı
- `src/QRCodeShare.tsx` — durak/türkü paylaşım kodu
- `public/assets/` — atıflı görseller
- `public/data/walking-network.geojson` — ODbL kapsamındaki yerel yol ağı kesiti

## GitHub Pages

`.github/workflows/deploy.yml`, `main` dalına gönderimden sonra uygulamayı derleyip GitHub Pages’e yollar. Bu kopyada henüz GitHub remote veya yayın adresi bağlı değildir.
