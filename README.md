# Katovia

Katovia'nın güncel kaynakları `src/` içinde, üretilen HTML sayfaları `site/` içindedir. Yayın çıktısı `dist/` klasörüdür.

Kalan bölümler: TODAY (üç günlük oyun), PLAY (üç interaktif deneyim ve 16 oyun), CHALLENGE (Reaction Duel) ve CREATE (Language Forge).

## Geliştirme ve kontrol

Node.js 22.12 veya üzeri gerekir.

```sh
npm ci
npm run dev
npm run build
npm run check
npm run test:browser
npm run test:dev
```

`npm run dev` yerel geliştirme sunucusunu, `npm run preview` derlenmiş `dist/` çıktısını sunar. Tarayıcı testleri kurulu Chrome kullanır; Edge için `PLAYWRIGHT_CHANNEL=msedge` ayarlanabilir.

Sayfalar `scripts/generate-pages.mjs` ile kataloglardan üretilir. Derleme yalnızca güncel sayfaları, oyun manifestindeki dosyaları ve gerekli statik dosyaları kopyalar; yerel bağlantılar ve çıktı izin listesi doğrulanır. Oyun dosyalarının bütünlüğü SHA-256 ile kontrol edilir.

Eski içerikler, prototipler ve eski site sürümlerini koruyan kopyalama adımları kaldırılmıştır. Artık kullanılmayan adresler 404 döner. Üretim yayını hazırlanırken `dist/` tam olarak senkronize edilmeli; eski yayının üzerine yalnızca dosya eklemek silinen içerikleri kaldırmaz.

`npm run build` siteyi internete yayımlamaz.

Masaüstünden aktarılan 10 oyunun EN/TR sayfaları ve varlıkları `src/standalone-games/` içindedir. `scripts/standalone-games.mjs` bunları `/play/`, `/tr/play/` ve `/game-assets/` yollarına kopyalar. Katalog `src/catalog/standalone-games.js` dosyasındadır; kaynak klasördeki ZIP ve tek dosyalık kopyalar yayınlanmaz.
