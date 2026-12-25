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
export const CANADA_NEWS_UPDATED_AT = '2026-12-25T21:00:00Z';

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
  hour: '21:00 UTC',
  date: '2026-12-25',
  fetchedAt: '2026-12-25T21:00:00Z',
  method: 'urllib',
  fta: {
    status: 'In negotiations',
    httpStatus: 200,
    bytes: 25990,
    elapsedS: 0.478,
    dctermsModified: '2026-10-09',
  },
  ftaConsult: {
    status: 'Closed',
    httpStatus: 200,
    bytes: 23144,
    elapsedS: 0.679,
    dctermsModified: '2026-11-13',
    twoWayTradeCadBillion: 4.3,
  },
  pmo: {
    lastModified: 'Fri, 25 Dec 2026 07:22:08 GMT',
    httpStatus: 200,
    bytes: 51241,
    elapsedS: 1.355,
    dctermsModified: '2026-10-23',
    round1: 'November 30 to December 4, 2026, in Ankara',
  },
  expressEntryJson: {
    lastModified: 'Thu, 17 Dec 2026 15:10:33 GMT',
    httpStatus: 200,
    bytes: 755093,
    elapsedS: 1.144,
    rounds: 462,
    latestDraw: 461,
    drawName: 'Researchers with Canadian Work Experience, 2026-Version 2',
    invitations: 500,
    crs: 518,
    drawDateTime: 'December 17, 2026 at 11:58:56 UTC',
    previousDraw: 460,
    previousName: 'French-Language proficiency 2026-Version 2',
    previousInvitations: 3000,
    previousCrs: 424,
  },
  expressEntryChanges: {
    lastModified: 'Fri, 25 Dec 2026 14:24:50 GMT',
    httpStatus: 200,
    bytes: 36091,
    elapsedS: 3.211,
    dctermsModified: '2026-11-18',
  },
  expressEntryRounds: {
    lastModified: 'Fri, 25 Dec 2026 13:43:42 GMT',
    httpStatus: 200,
    bytes: 142157,
    elapsedS: 2.115,
    dctermsModified: '2026-12-14',
  },
  levels: {
    lastModified: 'Fri, 25 Dec 2026 15:07:00 GMT',
    httpStatus: 200,
    bytes: 40557,
    elapsedS: 2.233,
    dateModified: '2026-11-20',
    permanentResidents: 380000,
    temporaryResidents: 370000,
  },
  levelsSupplementary: {
    lastModified: 'Fri, 25 Dec 2026 13:55:35 GMT',
    httpStatus: 200,
    bytes: 52014,
    elapsedS: 3.167,
    dctermsModified: '2026-11-05',
  },
  workerRetention: {
    lastModified: 'Fri, 25 Dec 2026 15:13:54 GMT',
    httpStatus: 200,
    bytes: 33187,
    elapsedS: 3.108,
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
      en: 'Canada–Türkiye FTA round 1 held in Ankara',
      tr: 'Kanada–Türkiye STA 1. turu Ankara’da yapıldı',
    },
    desc: {
      en: 'First round: Nov 30–Dec 4; still in talks.',
      tr: 'İlk tur: 30 Kas–4 Ara; müzakereler sürüyor.',
    },
    content: {
      en:
        'Canada and Türkiye remain in negotiations on a comprehensive free trade agreement. Official status on the Global Affairs Canada FTA page is still “in negotiations” after the July 7, 2026 launch, public consultations from July 31 to September 14, and a Notice of Intent on September 21. Leaders set the first negotiating round for November 30 to December 4, 2026 in Ankara; that window ended December 4, and no conclusion has been posted. Two-way merchandise trade reached $4.3 billion in 2025. Turkish-Canadian businesses can follow tariff, services, and investment talks on the official FTA page. Verified 21:00 UTC on December 25, 2026.',
      tr:
        'Kanada ve Türkiye kapsamlı bir serbest ticaret anlaşmasında müzakerelere devam ediyor. Global Affairs Canada STA sayfasındaki resmî durum, 7 Temmuz 2026’daki başlangıç, 31 Temmuz–14 Eylül kamu istişareleri ve 21 Eylül müzakere niyet bildiriminden sonra hâlâ “müzakereler sürüyor”. Liderler ilk müzakere turunu 30 Kasım–4 Aralık 2026’da Ankara’da yapmayı kararlaştırdı; bu pencere 4 Aralık’ta kapandı ve sonuç açıklanmadı. İki yönlü mal ticareti 2025’te 4,3 milyar dolara ulaştı. Türk-Kanadalı işletmeler gümrük, hizmet ve yatırım başlıklarını resmî STA sayfasından izleyebilir. 25 Aralık 2026 21:00 UTC.',
    },
  },
  {
    id: 'express-entry-last-461',
    color: 'bg-primary-mid',
    link: CANADA_NEWS_SOURCES.expressEntryChanges,
    url: NEWS_IMAGES.immigration,
    category: { en: 'Immigration', tr: 'Göçmenlik' },
    title: {
      en: 'Express Entry last draw now #461',
      tr: 'Express Entry son çekiliş artık #461',
    },
    desc: {
      en: 'Researchers: 500 ITAs, CRS 518.',
      tr: 'Araştırmacı: 500 davet, CRS 518.',
    },
    content: {
      en:
        'IRCC’s official rounds JSON is now headed by #461 on December 17, 2026: Researchers with Canadian Work Experience, 2026-Version 2, 500 invitations, lowest CRS 518, drawDateTime December 17, 2026 at 11:58:56 UTC. Previous last draw #460 on December 16, 2026 still follows: French-Language proficiency 2026-Version 2, 3,000 invitations, lowest CRS 424. Previous last draw #459 on December 14, 2026 still follows: Skilled Military Recruits, 2026-Version 1, 2 invitations, lowest CRS 367. As of 21:00 UTC on December 25, 2026, Express Entry changes dated November 17 still cover researcher eligibility and the Labour Market Integration factor.',
      tr:
        'IRCC’nin resmî çekiliş listesinin başında artık 17 Aralık 2026’daki #461 var: Researchers with Canadian Work Experience, 2026-Version 2, 500 davet, en düşük CRS 518, drawDateTime 17 Aralık 2026 11:58:56 UTC. Önceki son çekiliş #460 16 Aralık 2026: French-Language proficiency 2026-Version 2, 3.000 davet, en düşük CRS 424. Önceki son çekiliş #459 14 Aralık 2026: Skilled Military Recruits, 2026-Version 1, 2 davet, en düşük CRS 367. 25 Aralık 2026 21:00 UTC itibarıyla Express Entry değişiklikleri hâlâ araştırmacı yeterliliği ve İşgücü Piyasası Entegrasyonu faktörünü kapsıyor.',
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
      en:
        'IRCC’s 2027–2029 Immigration Levels Plan, confirmed on the November 2026 supplementary tables as of 21:00 UTC on December 25, 2026, keeps permanent-resident admissions at 380,000 a year and new temporary-resident arrivals at 370,000 a year (220,000 workers and 150,000 students). Economic class stays about 64% of PR admissions. A time-limited 2027 measure can transition up to 200,000 people already in Canada (100,000 workers and families plus a 100,000 humanitarian cohort).',
      tr:
        'IRCC’nin 2027–2029 Göçmenlik Seviyeleri Planı, 25 Aralık 2026 21:00 UTC itibarıyla Kasım 2026 ek tablolarında teyit edildi. Kalıcı oturum hedefi yılda 380.000, yeni geçici sakin hedefi yılda 370.000 (220.000 işçi ve 150.000 öğrenci) olarak sabit. Ekonomik sınıf kabullerin yaklaşık %64’ü. 2027’de halihazırda Kanada’da bulunan 200.000 kişiye kadar geçiş (100,000 işçi/aile ve 100.000 insani kohort) öngörülüyor.',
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
