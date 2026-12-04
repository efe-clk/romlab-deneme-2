/**
 * Tüm arayüz metinleri ve sayfa adresleri.
 * Yeni dil eklemek için: `languages`, `routes` ve `ui` içine yeni bir anahtar ekle.
 */

export const languages = { tr: "Türkçe", en: "English" } as const;
export type Lang = keyof typeof languages;
export const defaultLang: Lang = "tr";

export type RouteKey = "home" | "projects" | "news" | "about";

/** Her dilin kendi URL'leri (Türkçe adresler Türkçe). */
export const routes: Record<Lang, Record<RouteKey, string>> = {
  tr: { home: "/tr/", projects: "/tr/projeler/", news: "/tr/haberler/", about: "/tr/hakkinda/" },
  en: { home: "/en/", projects: "/en/projects/", news: "/en/news/", about: "/en/about/" },
};

export const ui = {
  tr: {
    "site.description": "Republic of Makers: yazılım ve donanımla bir şeyler üreten insanların topluluğu.",
    "nav.home": "Ana sayfa",
    "nav.projects": "Projeler",
    "nav.news": "Haberler",
    "nav.about": "Hakkında",
    "nav.skip": "İçeriğe geç",
    "nav.menu": "Menü",
    "theme.label": "Tema",
    "theme.system": "Sistem",
    "theme.light": "Açık",
    "theme.dark": "Koyu",
    "search.open": "Ara",
    "search.placeholder": "Sitede ara ya da bir sayfaya git…",
    "search.pages": "Sayfalar",
    "search.results": "Sonuçlar",
    "search.empty": "Sonuç bulunamadı.",
    "search.hint": "gezin · seç · kapat",
    "hero.kicker": "Republic of Makers",
    "hero.title.a": "Üretenlerin",
    "hero.title.b": "cumhuriyeti.",
    "hero.lead": "Yazılım ve donanımla bir şeyler yapan insanların topluluğu. Projelerimizi, haberlerimizi ve bağlantılarımızı tek bir yerde topluyoruz.",
    "hero.cta": "Projelere göz at",
    "hero.cta2": "ROM nedir?",
    "areas.kicker": "Alanlar",
    "areas.title": "Ne yapıyoruz?",
    "areas.lead": "Fikirden çalışan ürüne kadar, ellerimizi kirletmekten çekinmediğimiz üç alan.",
    "area.software": "Yazılım",
    "area.software.text": "Araçlar, web uygulamaları, komut satırı programları. Rust'tan web'e kadar.",
    "area.hardware": "Donanım",
    "area.hardware.text": "Gömülü sistemler, mikrodenetleyiciler, elektronik devreler ve prototipler.",
    "area.infra": "Altyapı",
    "area.infra.text": "Kendi sunucularımızda, kendi kontrolümüzde çalışan servisler.",
    "projects.kicker": "Projeler",
    "projects.title": "Topluluk projeleri",
    "projects.lead": "Her proje kendi alt alan adında yaşar. Hepsi burada bir arada.",
    "projects.all": "Tümünü gör",
    "projects.soon": "yakında",
    "projects.live": "yayında",
    "principles.kicker": "İlkeler",
    "principles.title": "Nasıl çalışıyoruz?",
    "p1.t": "Yaparak öğren", "p1.d": "Okumak iyi, yapmak daha iyi. Her proje bir derstir.",
    "p2.t": "Açık kaynak", "p2.d": "Ürettiğimizi paylaşırız. Kod herkese açıktır.",
    "p3.t": "Kendi sunucun", "p3.d": "Verimiz bizde kalır. Servislerimizi kendimiz barındırırız.",
    "p4.t": "Sade tut", "p4.d": "Az ama çalışan, çok ama yarım kalandan iyidir.",
    "news.kicker": "Haberler",
    "news.title": "Son gelişmeler",
    "news.page.title": "Haberler ve duyurular",
    "news.page.lead": "Topluluktaki gelişmeler, yeni projeler ve güncellemeler.",
    "news.all": "Tüm haberler",
    "news.back": "Haberler",
    "news.rss": "RSS ile takip et",
    "faq.kicker": "SSS",
    "faq.title": "Sık sorulanlar",
    "faq.q1": "Republic of Makers nedir?",
    "faq.a1": "Yazılım ve donanımla üreten insanların topluluğu. romlab.dev de bu topluluğun ana merkezi.",
    "faq.q2": "Katılmak için üye olmak gerekiyor mu?",
    "faq.a2": "Hayır. Siteyi ve projeleri herkes özgürce gezebilir. İsteğe bağlı üyelik ileride eklenecek.",
    "faq.q3": "Sitede nasıl arama yaparım?",
    "faq.a3": "Sağ üstteki arama düğmesine bas ya da klavyede Ctrl+K (Mac'te ⌘K) kısayolunu kullan.",
    "faq.q4": "Projeler nerede yayınlanıyor?",
    "faq.a4": "Her proje kendi alt alan adında yaşar: proje.romlab.dev. Bu site hepsini bir araya getirir.",
    "about.kicker": "Hakkında",
    "about.title": "Republic of Makers nedir?",
    "about.lead": "Yazılım ve donanımla bir şeyler üreten insanların topluluğu.",
    "footer.rights": "Republic of Makers",
    "notfound.title": "Sayfa bulunamadı",
    "notfound.text": "Aradığın sayfa taşınmış ya da hiç var olmamış olabilir.",
    "notfound.home": "Ana sayfaya dön",
  },
  en: {
    "site.description": "Republic of Makers: a community of people who build things with software and hardware.",
    "nav.home": "Home",
    "nav.projects": "Projects",
    "nav.news": "News",
    "nav.about": "About",
    "nav.skip": "Skip to content",
    "nav.menu": "Menu",
    "theme.label": "Theme",
    "theme.system": "System",
    "theme.light": "Light",
    "theme.dark": "Dark",
    "search.open": "Search",
    "search.placeholder": "Search the site or jump to a page…",
    "search.pages": "Pages",
    "search.results": "Results",
    "search.empty": "No results found.",
    "search.hint": "navigate · select · close",
    "hero.kicker": "Republic of Makers",
    "hero.title.a": "The republic",
    "hero.title.b": "of makers.",
    "hero.lead": "A community of people who build things with software and hardware. Our projects, news and links, all in one place.",
    "hero.cta": "Browse projects",
    "hero.cta2": "What is ROM?",
    "areas.kicker": "Areas",
    "areas.title": "What do we do?",
    "areas.lead": "From idea to working product: three areas where we get our hands dirty.",
    "area.software": "Software",
    "area.software.text": "Tools, web apps and command-line programs. From Rust to the web.",
    "area.hardware": "Hardware",
    "area.hardware.text": "Embedded systems, microcontrollers, circuits and prototypes.",
    "area.infra": "Infrastructure",
    "area.infra.text": "Services running on our own servers, under our own control.",
    "projects.kicker": "Projects",
    "projects.title": "Community projects",
    "projects.lead": "Every project lives on its own subdomain. They all come together here.",
    "projects.all": "See all",
    "projects.soon": "soon",
    "projects.live": "live",
    "principles.kicker": "Principles",
    "principles.title": "How we work",
    "p1.t": "Learn by making", "p1.d": "Reading is good, building is better. Every project is a lesson.",
    "p2.t": "Open source", "p2.d": "We share what we make. The code is open to everyone.",
    "p3.t": "Self-hosted", "p3.d": "Our data stays with us. We host our own services.",
    "p4.t": "Keep it simple", "p4.d": "A little that works beats a lot that's half-done.",
    "news.kicker": "News",
    "news.title": "Latest updates",
    "news.page.title": "News and announcements",
    "news.page.lead": "What's happening in the community: new projects and updates.",
    "news.all": "All news",
    "news.back": "News",
    "news.rss": "Follow via RSS",
    "faq.kicker": "FAQ",
    "faq.title": "Frequently asked",
    "faq.q1": "What is Republic of Makers?",
    "faq.a1": "A community of people who build with software and hardware. romlab.dev is its home base.",
    "faq.q2": "Do I need an account to take part?",
    "faq.a2": "No. Anyone can browse the site and projects freely. Optional membership will come later.",
    "faq.q3": "How do I search the site?",
    "faq.a3": "Press the search button at the top right, or use Ctrl+K (⌘K on Mac).",
    "faq.q4": "Where are projects hosted?",
    "faq.a4": "Each project lives on its own subdomain: project.romlab.dev. This site brings them all together.",
    "about.kicker": "About",
    "about.title": "What is Republic of Makers?",
    "about.lead": "A community of people who build things with software and hardware.",
    "footer.rights": "Republic of Makers",
    "notfound.title": "Page not found",
    "notfound.text": "The page you're looking for may have moved or never existed.",
    "notfound.home": "Back to home",
  },
} as const satisfies Record<Lang, Record<string, string>>;

export type UiKey = keyof (typeof ui)["tr"];

export function useT(lang: Lang) {
  return (key: UiKey): string => ui[lang][key] ?? ui[defaultLang][key];
}

/** Bir sayfanın diğer dildeki karşılığı. */
export function altLang(lang: Lang): Lang {
  return lang === "tr" ? "en" : "tr";
}

export function formatDate(date: Date, lang: Lang): string {
  return new Intl.DateTimeFormat(lang === "tr" ? "tr-TR" : "en-US", {
    day: "numeric", month: "long", year: "numeric", timeZone: "UTC",
  }).format(date);
}
