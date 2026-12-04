# romlab.dev (son teknoloji sürümü)

Republic of Makers ana sitesi.

**Teknolojiler:** Astro 7 · Tailwind CSS 4 · TypeScript (strictest) · WebGL2 · Pagefind · View Transitions API · CSS scroll-driven animations · Popover API · Web Components

## Komutlar

| Komut | Ne yapar |
|---|---|
| `npm install` | Bağımlılıkları kurar |
| `npm run dev` | Yerel önizleme: http://localhost:4321 (arama sadece build sonrası çalışır) |
| `npm run build` | `dist/` klasörüne site + arama dizini üretir |
| `npm run preview` | Derlenmiş siteyi aramayla birlikte önizler |
| `npm run check` | TypeScript ve Astro tip kontrolü |

## İçerik nerede?

| Dosya | Ne değişir |
|---|---|
| `src/i18n/ui.ts` | Tüm arayüz metinleri (TR/EN) ve sayfa adresleri |
| `src/content/projects.yaml` | Projeler: yeni blok ekle, `status: live` ya da `soon` |
| `src/content/news/tr/*.md`, `news/en/*.md` | Haberler. Aynı haberin iki dili aynı `translationKey` ile eşleşir |
| `src/content/pages/<dil>/about.md` | Hakkında sayfası |
| `src/styles/global.css` | Renkler (iki tema tek yerde), tipografi, bileşen stilleri |

### Yeni haber

`src/content/news/tr/` içine yeni bir `.md` dosyası:

```md
---
title: Başlık
summary: Kısa özet.
date: 2026-12-10
translationKey: benzersiz-anahtar
---

Metin…
```

İngilizcesi için aynı `translationKey` ile `news/en/` içine bir dosya ekle. Liste, ana sayfa, RSS, site haritası ve arama otomatik güncellenir.

## Özellikler

- **Arama:** `Ctrl+K` / `⌘K` ya da `/`. Pagefind tamamen tarayıcıda çalışır, sunucu gerekmez. Her dil kendi dizininde aranır.
- **Tema:** sistem / açık / koyu. Seçim hatırlanır, geçiş animasyonlu (View Transitions).
- **Hero animasyonu:** WebGL2 shader. Fareyi izler, ekranda değilken durur, "hareketi azalt" ayarına uyar. WebGL yoksa CSS degradesi görünür.
- **Sayfa geçişleri:** Astro ClientRouter. Haber başlığı listeden detay sayfasına akarak geçer.
- **SEO:** hreflang, canonical, Open Graph, `sitemap-index.xml`, dil başına RSS (`/tr/rss.xml`, `/en/rss.xml`).

## Coolify

Build Pack: **Dockerfile**, port **80**. Dockerfile siteyi derler ve Caddy ile sunar (dil yönlendirme, güvenlik başlıkları, önbellek).
