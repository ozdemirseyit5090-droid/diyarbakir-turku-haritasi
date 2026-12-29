# DİTÜRKAT kalıcı proje şartları

## Proje

Diyarbakır'ın Türkü Haritası (DİTÜRKAT), tarihî mekânları görselleri, hikâyeleri ve türküleriyle gezdiren bir CBS atlasıdır. Turist rahat kullanmalı; tasarım doğal görünmeli. Teknoloji: Vite, React, TypeScript, Leaflet. Yayın hedefi GitHub Pages.

## Her mekânda

- Mekân hikâyesi belgeli tarihe dayanmalı. Rivayetler ayrı başlıkta ve açıkça “rivayet” etiketiyle sunulmalı.
- Her görsel için gösterdiği yer/açı, çekim tarihi, fotoğrafçı ve lisans yazılmalı. Bilinmeyen bilgi uydurulmamalı.
- Türkü, hikâyesi ve mekân bağı açıklanmalı. Yer adı başlıkta veya sözde geçiyorsa güven yüksek; yalnız rivayette geçiyorsa orta; dolaylı çıkarımsa düşük.
- Her mekânın bölümünü açan QR kod bulunmalı.

## Türkü oynatma

- Dinle seçeneği ziyaretçiyi başka sayfaya göndermeden türkü sayfasında çalmalı.
- YouTube varsa yalnız resmî IFrame Player kullanılmalı. Iframe `referrerpolicy="strict-origin-when-cross-origin"` taşımalı, görünür olmalı ve üstüne katman konmamalı.
- Gömülemeyen kayıtta yalnız yazılı izinli veya proje için kaydettirilmiş ses dosyası kullanılmalı. Böyle kayıt yoksa “Kayıt yakında” denmeli. YouTube ve benzeri hizmetlerden ses/video indirilmemeli.
- Ziyaretçinin cihazdan dosya seçmesi ana çalar olamaz.

## Konum, harita ve CBS

- Koordinatlar güvenilir kaynakla doğrulanmalı. Kesin olmayan yer tek nokta gibi sunulmamalı; yaklaşık alan olarak gösterilmeli.
- İzin verilince canlı konum ve doğruluk dairesi gösterilmeli.
- Uydu tabanı Esri World Imagery olmalı. API anahtarı kullanıcıdan alınmalı, alan adıyla sınırlandırılması istenmeli. “Powered by Esri” ve veri sağlayıcı atfı görünmeli.
- Sokak tabanı OpenStreetMap olmalı.
- Mekân verileri GeoJSON’da tutulmalı. Mekân, sur, Hevsel ve rota katmanları açılıp kapanmalı; arama, filtre, bilgi kartı, ölçek, mesafe ölçümü ve GeoJSON indirme sağlanmalı.
- Yaya rotası routed-foot kullanmalı. Yol ağı bittiği yerde uydu üzerinde kesikli “yaklaşık” bağlantı gösterilmeli.

## Kaynak ve kullanım

- Öncelik: UNESCO, Kültür ve Turizm Bakanlığı, Valilik/Belediye, Vakıflar, TRT; hakemli DergiPark yayınları, YÖK tezleri, TDV İslâm Ansiklopedisi ve yazarı/sayfası belli kitaplar. Rivayetlerde derleme kaynağı kullanılabilir.
- Blog, forum, sözlük, sosyal medya, yazarsız site ve üretilmiş metin kaynak değildir. Vikipedi yalnız asıl kaynağı bulmak için kullanılabilir.
- Her metin, fotoğraf, ses, koordinat ve harita katmanı için kaynak, doğrudan bağlantı/sayfa, lisans ve erişim tarihi tutulmalı. Ana sayfa bağlantısı kaynak sayılmaz; kaynakta iddia gerçekten görünmeli.
- Telif ihlali yapılmamalı. Tez/PDF izinsiz kopyalanmamalı; resmî sayfasına bağlantı verilmeli.
- Fotoğraf gerçekten o mekânı göstermeli. Mümkünse modern yapıların kadraja girmediği açı seçilmeli.

## Ziyaretçi gizliliği

- Geliştirici notları, yerel klasör yolları, test araçları ve özel uygulama ayrıntıları ziyaretçiye gösterilmemeli.

## Rapor ve doğrulama

- Yapılan değişiklik, kaynak dayanağı, belirsizlik ve test edilmemiş noktalar raporlanmalı.
- Test edilmeyen hiçbir özellik çalışıyor diye sunulmamalı. Yerel test, yayın ortamı testi yerine geçmez.
