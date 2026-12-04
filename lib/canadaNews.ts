export type CanadaNewsLang = 'en' | 'tr';

export type CanadaNewsItem = {
  id: string;
  title: string;
  desc: string;
  content: string;
  category: string;
  color: string;
  link: string;
  url: string;
};

export type BannerCarouselItem = {
  id: string;
  title: string;
  desc?: string;
  content?: string;
  url?: string;
  type: 'news' | 'ad';
  category?: string;
  color?: string;
  link?: string;
  mediaType?: string;
  active?: boolean;
  [key: string]: unknown;
};

/** Snapshot verified against official Canada pages on this hourly run. */
export const CANADA_NEWS_UPDATED_AT = '2026-12-04T16:00:00Z';

export const CANADA_NEWS_SOURCES = {
  fta: 'https://www.international.gc.ca/trade-commerce/trade-agreements-accords-commerciaux/agr-acc/turkiye/fta-ale/info.aspx?lang=eng',
  ftaConsult: 'https://international.canada.ca/en/global-affairs/consultations/trade/2026-07-29-turkiye',
  ftaRound1:
    'https://www.pm.gc.ca/en/news/news-releases/2026/10/23/prime-minister-carneys-historic-visit-turkiye-launches-new-strategic',
  expressEntryChanges:
    'https://www.canada.ca/en/immigration-refugees-citizenship/services/immigrate-canada/express-entry/changes.html',
  expressEntryRounds:
    'https://www.canada.ca/en/immigration-refugees-citizenship/corporate/mandate/policies-operational-instructions-agreements/ministerial-instructions/express-entry-rounds.html',
  expressEntryJson: 'https://www.canada.ca/content/dam/ircc/documents/json/ee_rounds_123_en.json',
  levelsPlan:
    'https://www.canada.ca/en/immigration-refugees-citizenship/news/2026/11/building-a-stronger-canada-through-a-well-managed-predictable-immigration-system.html',
  levelsSupplementary:
    'https://www.canada.ca/en/immigration-refugees-citizenship/corporate/immigration-system/levels/supplementary-immigration-levels-2027-2029.html',
  workerRetention:
    'https://www.canada.ca/en/immigration-refugees-citizenship/news/2026/11/minister-metlege-diab-highlights-how-canada-is-working-with-provinces-and-territories-to-support-worker-retention.html',
} as const;

/**
 * This hour's official-page fetch notes. Homepage copy stays bilingual news;
 * tests assert these values so the snapshot cannot silently reuse last hour.
 */
export const CANADA_NEWS_FETCH_SNAPSHOT = {
  hour: '16:00 UTC',
  date: '2026-12-04',
  fta: {
    status: 'In negotiations',
    http2Head: 'HTTP/2 200',
    http2Get: 'HTTP/2 GET 200 25990',
    curlHttp11: 'curl HTTP/1.1 GET 200 25990',
    urllib: 'urllib HTTP 200 25990',
    wget: 'wget HTTP/1.1 200 25990',
    bytes: 25990,
  },
  pmo: {
    lastModified: 'Fri, 04 Dec 2026 07:11:40 GMT',
    http2GetBytes: 50754,
    curlHttp11Bytes: 50764,
    urllibBytes: 50764,
    wgetBytes: 50764,
  },
  expressEntryJson: {
    lastModified: 'Thu, 26 Nov 2026 14:25:56 GMT',
    bytes: 747001,
    rounds: 457,
    latestDraw: 456,
    drawName: 'STEM occupations, 2026-Version 3',
    invitations: 600,
    crs: 547,
    drawDateTime: 'November 26, 2026 at 12:52:00 UTC',
  },
  expressEntryChanges: {
    lastModified: 'Fri, 04 Dec 2026 13:17:46 GMT',
    wgetBytes: 36161,
    dctermsModified: '2026-11-18',
    canadaCaCurlHttp2: 'INTERNAL_ERROR',
    canadaCaCurlHttp11: 'timed out',
    canadaCaUrllib: 'timed out',
    wget: 'wget HTTP/1.1 GET succeeded',
  },
  expressEntryRounds: {
    lastModified: 'Fri, 04 Dec 2026 16:04:52 GMT',
    wgetBytes: 142199,
  },
  levels: {
    lastModified: 'Fri, 04 Dec 2026 13:15:47 GMT',
    wgetBytes: 40677,
    dateModified: '2026-11-20',
    permanentResidents: 380000,
    temporaryResidents: 370000,
  },
  levelsSupplementary: {
    lastModified: 'Fri, 04 Dec 2026 15:34:47 GMT',
    wgetBytes: 52077,
    dctermsModified: '2026-11-05',
  },
  workerRetention: {
    lastModified: 'Fri, 04 Dec 2026 13:04:31 GMT',
    wgetBytes: 33224,
    dateModified: '2026-11-12',
  },
} as const;

const NEWS_IMAGES = {
  immigration: 'https://images.unsplash.com/photo-1544013589-444e26c6d044?auto=format&fit=crop&w=1200&q=80',
  trade: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1200&q=80',
  community: 'https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&w=1200&q=80',
  default: 'https://images.unsplash.com/photo-1503424886307-b090341d25d1?auto=format&fit=crop&w=1200&q=80',
} as const;

type LocalizedNews = {
  id: string;
  color: string;
  link: string;
  url: string;
  category: Record<CanadaNewsLang, string>;
  title: Record<CanadaNewsLang, string>;
  desc: Record<CanadaNewsLang, string>;
  content: Record<CanadaNewsLang, string>;
};

const CURATED_CANADA_NEWS: LocalizedNews[] = [
  {
    id: 'canada-tr-fta-round1-ankara',
    color: 'bg-primary',
    link: CANADA_NEWS_SOURCES.fta,
    url: NEWS_IMAGES.trade,
    category: { en: 'Trade', tr: 'Ticaret' },
    title: {
      en: 'Canada–Türkiye FTA round 1 ends in Ankara',
      tr: 'Kanada–Türkiye STA 1. turu Ankara’da bitiyor',
    },
    desc: {
      en: 'First round: Nov 30–Dec 4; still in talks.',
      tr: 'İlk tur: 30 Kas–4 Ara; müzakereler sürüyor.',
    },
    content: {
      en: 'Canada and Türkiye remain in negotiations on a comprehensive free trade agreement. Official status on the Global Affairs Canada FTA page is still “in negotiations” after the July 7, 2026 launch, public consultations from July 31 to September 14, and a Notice of Intent on September 21. Leaders set the first negotiating round for November 30 to December 4, 2026 in Ankara; that window ends today, and no conclusion has been posted. Two-way merchandise trade reached $4.3 billion in 2025. Turkish-Canadian businesses can follow tariff, services, and investment talks on the official FTA page. Verified 16:00 UTC on December 4, 2026: FTA HTTP/2 HEAD+GET 200 25990, curl HTTP/1.1 GET 200, urllib HTTP 200, wget 25990. PMO visit page Last-Modified Fri, 04 Dec 2026 07:11:40 GMT (HTTP/2 GET 50754; curl HTTP/1.1 / urllib / wget 50764).',
      tr: 'Kanada ve Türkiye kapsamlı bir serbest ticaret anlaşmasında müzakerelere devam ediyor. Global Affairs Canada STA sayfasındaki resmî durum, 7 Temmuz 2026’daki başlangıç, 31 Temmuz–14 Eylül kamu istişareleri ve 21 Eylül müzakere niyet bildiriminden sonra hâlâ “müzakereler sürüyor”. Liderler ilk müzakere turunu 30 Kasım–4 Aralık 2026’da Ankara’da yapmayı kararlaştırdı; bu pencere bugün kapanıyor ve sonuç açıklanmadı. İki yönlü mal ticareti 2025’te 4,3 milyar dolara ulaştı. Türk-Kanadalı işletmeler gümrük, hizmet ve yatırım başlıklarını resmî STA sayfasından izleyebilir. 4 Aralık 2026 16:00 UTC doğrulaması: STA HTTP/2 HEAD+GET 200 25990, curl HTTP/1.1 GET 200, urllib HTTP 200, wget 25990. Başbakan ziyaret sayfası Last-Modified Fri, 04 Dec 2026 07:11:40 GMT (HTTP/2 GET 50754; curl HTTP/1.1 / urllib / wget 50764).',
    },
  },
  {
    id: 'express-entry-last-456',
    color: 'bg-primary-mid',
    link: CANADA_NEWS_SOURCES.expressEntryChanges,
    url: NEWS_IMAGES.immigration,
    category: { en: 'Immigration', tr: 'Göçmenlik' },
    title: {
      en: 'Express Entry last draw now #456',
      tr: 'Express Entry son çekiliş artık #456',
    },
    desc: {
      en: 'STEM: 600 ITAs, CRS 547.',
      tr: 'STEM: 600 davet, CRS 547.',
    },
    content: {
      en: 'IRCC’s official rounds JSON is still headed by #456 on November 26, 2026: STEM occupations, 600 invitations, lowest CRS 547, drawDateTime November 26, 2026 at 12:52:00 UTC. As of 16:00 UTC on December 4, 2026, JSON GET lists #456 first among 457 rounds; wget HTTP/1.1 200 747001 bytes, Last-Modified still Thu, 26 Nov 2026 14:25:56 GMT. canada.ca curl HTTP/2 returned INTERNAL_ERROR this hour; curl HTTP/1.1 GET timed out; urllib timed out; wget HTTP/1.1 GET succeeded (changes wget 36161, Last-Modified Fri, 04 Dec 2026 13:17:46 GMT; rounds wget 142199, Last-Modified Fri, 04 Dec 2026 16:04:52 GMT). Official Express Entry page still shows dcterms.modified 2026-11-18: the two-week invitation pause language is gone, and the researcher eligibility section still says it came into effect on November 17, 2026 (NOC 41200 stipends/grants now count; NOC 41201 research assistants are no longer eligible for the researchers category). The Labour Market Integration factor (up to 150 points) and job-offer points without an LMIA from November 3 remain. Check the official Express Entry changes page rather than a temporary on-screen score.',
      tr: 'IRCC’nin resmî çekiliş listesinin başında hâlâ 26 Kasım 2026’daki #456 var: STEM meslekleri, 600 davet, en düşük CRS 547, drawDateTime 26 Kasım 2026 12:52:00 UTC. 4 Aralık 2026 16:00 UTC itibarıyla JSON GET 457 tur arasında #456’yı ilk sırada gösteriyor; wget HTTP/1.1 200 747001 bayt, Last-Modified still 26 Kas 2026 14:25:56 GMT. canada.ca curl HTTP/2 bu saatte INTERNAL_ERROR verdi; curl HTTP/1.1 GET timed out; urllib timed out; wget HTTP/1.1 GET succeeded (değişiklikler wget 36161, Last-Modified Fri, 04 Dec 2026 13:17:46 GMT; çekiliş wget 142199, Last-Modified Fri, 04 Dec 2026 16:04:52 GMT). Resmî Express Entry sayfası hâlâ dcterms.modified 2026-11-18 gösteriyor: iki haftalık davet duraklaması metni kalktı ve araştırmacı uygunluğu bölümü hâlâ 17 Kasım 2026’da yürürlüğe girdiğini söylüyor (NOC 41200 burs/hibe artık sayılıyor; NOC 41201 araştırma asistanları araştırmacı kategorisine uygun değil). 3 Kasım’dan beri İşgücü Piyasası Entegrasyonu faktörü (en fazla 150 puan) ve LMIA’sız iş teklifi puanları duruyor. Geçici ekran puanı yerine resmî Express Entry değişiklik sayfasını kontrol edin.',
    },
  },
  {
    id: 'levels-plan-2027-2029',
    color: 'bg-primary',
    link: CANADA_NEWS_SOURCES.levelsPlan,
    url: NEWS_IMAGES.immigration,
    category: { en: 'Immigration', tr: 'Göçmenlik' },
    title: {
      en: '2027–2029 plan: 380,000 PR a year',
      tr: '2027–2029 planı: yılda 380.000 daimi oturum',
    },
    desc: {
      en: '370,000 new temporary residents each year too.',
      tr: 'Yılda 370.000 yeni geçici sakin hedefi de sabit.',
    },
    content: {
      en: 'IRCC’s 2027–2029 Immigration Levels Plan, confirmed on the November 2026 supplementary tables as of 16:00 UTC on December 4, 2026, still holds permanent-resident admissions at 380,000 a year (range 352,500–422,000) and new temporary-resident arrivals at 370,000 (220,000 workers and 150,000 students). canada.ca curl HTTP/2 returned INTERNAL_ERROR this hour; curl HTTP/1.1 GET timed out; urllib timed out; wget HTTP/1.1 GET succeeded (levels wget 40677, Last-Modified Fri, 04 Dec 2026 13:15:47 GMT, dateModified 2026-11-20; supplementary wget 52077, Last-Modified Fri, 04 Dec 2026 15:34:47 GMT; Dieppe/worker retention wget 33224, Last-Modified Fri, 04 Dec 2026 13:04:31 GMT, page dateModified still 2026-11-12). Official levels and Dieppe page content is unchanged. Economic admissions stay at 64.4%, including 100,000 federal high-skilled and 95,000 provincial-nominee places. A separate 2027 time-limited measure may transition up to 200,000 people already in Canada to permanent residence through worker and humanitarian cohorts; a 12 November Dieppe news release still confirms up to 100,000 workers and families via extra PNP space intended for use by 31 March 2027. These are planned admissions, not an open application intake.',
      tr: 'IRCC’nin 2027–2029 Göçmenlik Seviyeleri Planı, 4 Aralık 2026 16:00 UTC itibarıyla Kasım 2026 ek tablolarında doğrulandığı üzere daimi oturum kabullerini yılda 380.000’de (352.500–422.000 aralık) ve yeni geçici sakin girişlerini 370.000’de (220.000 işçi, 150.000 öğrenci) tutuyor. canada.ca curl HTTP/2 bu saatte INTERNAL_ERROR verdi; curl HTTP/1.1 GET timed out; urllib timed out; wget HTTP/1.1 GET succeeded (seviyeler wget 40677, Last-Modified Fri, 04 Dec 2026 13:15:47 GMT, dateModified 2026-11-20; ek tablolar wget 52077, Last-Modified Fri, 04 Dec 2026 15:34:47 GMT; Dieppe/işçi tutma wget 33224, Last-Modified Fri, 04 Dec 2026 13:04:31 GMT, sayfa dateModified hâlâ 2026-11-12). Resmî seviyeler ve Dieppe sayfa içeriği değişmedi. Ekonomik kabuller %64,4’te kalacak; buna 100,000 federal yüksek nitelikli ve 95.000 eyalet adayı kontenjanı dahildir. 2027’ye özgü ayrı bir geçici tedbirle halihazırda Kanada’daki 200.000 kişiye kadar işçi ve insani kohortlarla daimi oturuma geçiş işlenebilir; 12 Kasım Dieppe haber bülteni, ek PNP kontenjanıyla 31 Mart 2027’ye kadar kullanılmak üzere 100.000 işçi ve aileyi hâlâ teyit ediyor. Bunlar planlanan kabullerdir; genel başvuru açılışı değildir.',
    },
  },
];

export function newsImageForCategory(category: string): string {
  const cat = (category || '').toLowerCase();
  if (cat.includes('immig') || cat.includes('göç')) return NEWS_IMAGES.immigration;
  if (
    cat.includes('trade') ||
    cat.includes('ticaret') ||
    cat.includes('econ') ||
    cat.includes('fin') ||
    cat.includes('ekon')
  ) {
    return NEWS_IMAGES.trade;
  }
  if (cat.includes('comm') || cat.includes('topluluk') || cat.includes('cult') || cat.includes('kült')) {
    return NEWS_IMAGES.community;
  }
  return NEWS_IMAGES.default;
}

export function getDefaultCanadaNews(lang: CanadaNewsLang = 'tr'): CanadaNewsItem[] {
  return CURATED_CANADA_NEWS.map((item) => ({
    id: item.id,
    title: item.title[lang],
    desc: item.desc[lang],
    content: item.content[lang],
    category: item.category[lang],
    color: item.color,
    link: item.link,
    url: item.url,
  }));
}

function normalizeTitle(title: string | undefined): string {
  return (title || '').trim().toLowerCase();
}

export function toNewsBannerItem(
  news: Partial<CanadaNewsItem> & { id?: string | number; title?: string },
): BannerCarouselItem {
  const category = news.category || '';
  return {
    id: String(news.id ?? news.title ?? 'news'),
    title: news.title || '',
    desc: news.desc,
    content: news.content,
    category,
    color: news.color || 'bg-primary',
    link: news.link || '#',
    url: news.url || newsImageForCategory(category),
    type: 'news',
    mediaType: 'image',
    active: true,
  };
}

export function combineBannerItems(
  activeBanners: Array<{ id: string; title?: string; type?: string }>,
  newsItems: Array<Partial<CanadaNewsItem> & { id?: string | number; title?: string }>,
  includeLiveNews: boolean,
): BannerCarouselItem[] {
  const banners: BannerCarouselItem[] = activeBanners.map((banner) => ({
    ...(banner as BannerCarouselItem),
    id: String(banner.id),
    title: String(banner.title || ''),
    type: banner.type === 'news' ? 'news' : 'ad',
  }));

  if (!includeLiveNews) return banners;

  const existingTitles = new Set(banners.map((banner) => normalizeTitle(banner.title)));
  const newsBanners = newsItems
    .map(toNewsBannerItem)
    .filter((item) => item.title.trim() && !existingTitles.has(normalizeTitle(item.title)));

  return [...newsBanners, ...banners];
}
