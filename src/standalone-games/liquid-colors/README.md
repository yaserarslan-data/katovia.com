# Katovia Games — 002 Liquid Colors

## English — Game introduction
Liquid Colors is a relaxing interactive fluid art experience. Move flowing colors, create swirling patterns and watch your own living artwork evolve. No scores, timers or competition: simply explore the satisfying movement of color at your own pace.

**Purpose and enjoyment:** Creative expression, visual satisfaction and the freedom to experiment with moving colors.

**How to play:** Drag or touch the canvas to inject color and momentum. Choose Neon, Pastel, Galaxy or Ink. Adjust speed, persistence and brush size. Toggle auto flow, pause, sound, or fullscreen. Clear the canvas, add a color burst or save a PNG. Focus the canvas and use arrow keys, Space or Enter for keyboard input.

## Türkçe — Oyun tanıtımı
Liquid Colors, rahatlatıcı ve interaktif bir akışkan sanat deneyimidir. Renkleri hareket ettir, girdaplar oluştur ve kendi canlı sanat eserinin dönüşümünü izle. Puan, süre sınırı veya yarış yok; renklerin tatmin edici hareketini kendi ritminde keşfet.

**Amaç ve keyif:** Yaratıcılık, görsel tatmin ve hareketli renklerle özgürce deney yapma.

**Nasıl oynanır:** Fareyle sürükle veya ekrana dokun. Neon, Pastel, Galaksi ya da Mürekkep paletini seç. Hız, kalıcılık ve fırça boyutunu ayarla. Otomatik akışı, duraklatmayı, sesi ve tam ekranı kontrol et. Alanı temizle, renk ekle veya PNG kaydet. Klavyeyle ok tuşlarını, boşluk ve Enter tuşunu kullan.

## Technical / Teknik
- Original JavaScript CPU-based grid fluid approximation: velocity advection, iterative pressure projection, RGB dye advection. No external dependencies or third-party media. Audio synthesized with Web Audio.
- EN: `play/liquid-colors/index.html`; TR: `tr/play/liquid-colors/index.html`. Shared assets in `assets/`. Open either HTML file in a browser or serve the package root with a static server.
- SEO: localized static copy, titles/descriptions, self-canonical, reciprocal hreflang, x-default, Open Graph, VideoGame JSON-LD, instructions, FAQ and related games. Share image captured from actual simulation.
- Integration pending: copy pages/assets into appropriate source locations (not only dist), update catalog, build entries, sitemap and existing locale navigation; verify final URLs and deployment. Do not overwrite unrelated files. No live deployment performed.
- Tests: JavaScript syntax; Chromium HTML injection desktop drag, pause, sound toggle, PNG download, clear, mobile touch and overflow; no page errors. Local file navigation blocked by test environment policy. Physical phones, Safari, Firefox, production routes, fullscreen and audio quality not independently verified.
