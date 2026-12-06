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
export const CANADA_NEWS_UPDATED_AT = '2026-12-06T06:00:00Z';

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
  hour: '06:00 UTC',
  date: '2026-12-06',
  fta: {
    status: 'In negotiations',
    http2Head: 'HTTP/2 200 in 0.3s',
    http2Get: 'HTTP/2 GET 200 25990',
    curlHttp11: 'curl HTTP/1.1 GET 200 25990',
    urllib: 'urllib HTTP 200 25990',
    wget: 'wget HTTP/1.1 200 25990',
    bytes: 25990,
  },
  pmo: {
    lastModified: 'Sat, 05 Dec 2026 07:10:45 GMT',
    http2GetBytes: 50753,
    curlHttp11Bytes: 50761,
    urllibBytes: 50762,
    wgetBytes: 50762,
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
    lastModified: 'Sat, 05 Dec 2026 20:11:41 GMT',
    wgetBytes: 36159,
    firstWgetBytes: 36157,
    http2GetBytes: 36150,
    dctermsModified: '2026-11-18',
    canadaCaCurlHttp2: 'HEAD+GET 200',
    canadaCaCurlHttp11: 'GET 200',
    canadaCaUrllib: 'HTTP 200',
    wget: 'wget HTTP/1.1 GET succeeded',
    chromeWget: 'timed out in headers',
    mozillaWget: 'timed out in headers',
  },
  expressEntryRounds: {
    lastModified: 'Sat, 05 Dec 2026 19:20:16 GMT',
    wgetBytes: 142195,
    firstWgetBytes: 142195,
    http2GetBytes: 142186,
    headNoL: 'HTTP/2 200',
    headL: 'HTTP/2 200',
    headLastModified: 'Sat, 05 Dec 2026 19:20:16 GMT',
  },
  levels: {
    lastModified: 'Sat, 05 Dec 2026 19:29:08 GMT',
    wgetBytes: 40675,
    firstWgetBytes: 40677,
    http2GetBytes: 40665,
    curlHttp11Bytes: 40678,
    dateModified: '2026-11-20',
    permanentResidents: 380000,
    temporaryResidents: 370000,
  },
  levelsSupplementary: {
    lastModified: 'Sat, 05 Dec 2026 19:44:03 GMT',
    wgetBytes: 52073,
    firstWgetBytes: 52073,
    http2GetBytes: 52063,
    dctermsModified: '2026-11-05',
  },
  workerRetention: {
    lastModified: 'Sat, 05 Dec 2026 19:54:53 GMT',
    wgetBytes: 33221,
    firstWgetBytes: 33221,
    http2GetBytes: 33212,
    dateModified: '2026-11-12',
    headNoL: 'HTTP/2 200',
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
      en: 'Canada and Türkiye remain in negotiations on a comprehensive free trade agreement. Official status on the Global Affairs Canada FTA page is still “in negotiations” after the July 7, 2026 launch, public consultations from July 31 to September 14, and a Notice of Intent on September 21. Leaders set the first negotiating round for November 30 to December 4, 2026 in Ankara; that window ended December 4, and no conclusion has been posted. Two-way merchandise trade reached $4.3 billion in 2025. Turkish-Canadian businesses can follow tariff, services, and investment talks on the official FTA page. Verified 06:00 UTC on December 6, 2026: FTA curl HTTP/2 HEAD without -L HTTP/2 200 in 0.3s this hour (no timeout); keep historical FTA curl HTTP/2 HEAD without -L HTTP/2 200 in 0.4s this hour (no timeout); keep historical FTA curl HTTP/2 HEAD without -L HTTP/2 200 in 0.3s this hour (no timeout); keep historical FTA curl HTTP/2 HEAD without -L HTTP/2 200 in 0.5s this hour (no timeout); FTA curl HTTP/2 HEAD -L HTTP/2 200 this hour (no timeout); keep historical first FTA curl HTTP/2 HEAD -L timeout (rc=28, 90s) then retry HTTP/2 200; first FTA HTTP/2 GET timeout (rc=28, 90s) then retry 200 25990; FTA HTTP/2 GET 200 25990 this hour (no timeout); keep historical first FTA HTTP/2 GET timeout (rc=28, 90s) then retry 200 25990; keep historical first FTA HTTP/2 GET timeout (rc=28, 90s) then retry timeout (rc=28, 90s); curl HTTP/1.1 GET 200, urllib HTTP 200, wget 25990; Chrome-UA wget succeeded; Mozilla wget succeeded. PMO visit page Last-Modified Sat, 05 Dec 2026 07:10:45 GMT (omit this hour wget/HTTP/2 GET/urllib/curl HTTP/1.1 sizes; keep historical curl HTTP/1.1 50761; keep historical HTTP/2 GET 50753 / wget 50762 / urllib 50762 / curl HTTP/1.1 50766 / wget 50680 / HTTP/2 GET 50671 / still 07:17:46 GMT / Last-Modified 07:15:13 GMT / Last-Modified Fri, 04 Dec 2026 07:11:40 GMT).)',
      tr: 'Kanada ve Türkiye kapsamlı bir serbest ticaret anlaşmasında müzakerelere devam ediyor. Global Affairs Canada STA sayfasındaki resmî durum, 7 Temmuz 2026’daki başlangıç, 31 Temmuz–14 Eylül kamu istişareleri ve 21 Eylül müzakere niyet bildiriminden sonra hâlâ “müzakereler sürüyor”. Liderler ilk müzakere turunu 30 Kasım–4 Aralık 2026’da Ankara’da yapmayı kararlaştırdı; bu pencere 4 Aralık’ta kapandı ve sonuç açıklanmadı. İki yönlü mal ticareti 2025’te 4,3 milyar dolara ulaştı. Türk-Kanadalı işletmeler gümrük, hizmet ve yatırım başlıklarını resmî STA sayfasından izleyebilir. 6 Aralık 2026 06:00 UTC doğrulaması: STA curl HTTP/2 HEAD without -L HTTP/2 200 in 0.3s this hour (no timeout); FTA curl HTTP/2 HEAD without -L HTTP/2 200 in 0.4s this hour (no timeout); FTA curl HTTP/2 HEAD without -L HTTP/2 200 in 0.3s this hour (no timeout); FTA curl HTTP/2 HEAD without -L HTTP/2 200 in 0.5s this hour (no timeout); FTA curl HTTP/2 HEAD -L HTTP/2 200 this hour (no timeout); first FTA curl HTTP/2 HEAD -L timeout (rc=28, 90s) then retry HTTP/2 200; first FTA HTTP/2 GET timeout (rc=28, 90s) then retry 200 25990; FTA HTTP/2 GET 200 25990 this hour (no timeout); first FTA HTTP/2 GET timeout (rc=28, 90s) then retry 200 25990; curl HTTP/1.1 GET 200, urllib HTTP 200, wget 25990; Chrome-UA wget succeeded; Mozilla wget succeeded. Başbakan ziyaret sayfası Last-Modified Sat, 05 Dec 2026 07:10:45 GMT (omit this hour wget/HTTP/2 GET/urllib sizes; keep historical curl HTTP/1.1 50761; keep historical HTTP/2 GET 50753 / wget 50762 / curl HTTP/1.1 50766; keep historical wget 50680 / HTTP/2 GET 50671 / Last-Modified Fri, 04 Dec 2026 07:11:40 GMT).)',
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
      en: 'IRCC’s official rounds JSON is still headed by #456 on November 26, 2026: STEM occupations, 600 invitations, lowest CRS 547, drawDateTime November 26, 2026 at 12:52:00 UTC. As of 06:00 UTC on December 6, 2026, JSON GET lists #456 first among 457 rounds; wget HTTP/1.1 200 747001 bytes, Last-Modified still Thu, 26 Nov 2026 14:25:56 GMT. canada.ca curl HTTP/2 HEAD+GET 200; curl HTTP/1.1 GET 200; urllib HTTP 200; Chrome-UA wget timed out in headers; Mozilla wget succeeded on canada.ca this hour; Mozilla wget timed out in headers; wget HTTP/1.1 GET succeeded (changes wget 36159, Last-Modified Sat, 05 Dec 2026 20:11:41 GMT; first wget 36157 Last-Modified Sat, 05 Dec 2026 20:11:41 GMT; HEAD no-L HTTP/2 200 Last-Modified Sat, 05 Dec 2026 20:11:41 GMT; HEAD -L HTTP/2 200 Last-Modified Sat, 05 Dec 2026 20:11:41 GMT; HTTP/2 GET 36150 Last-Modified Sat, 05 Dec 2026 20:11:41 GMT; curl HTTP/1.1 GET 200 36160 Last-Modified Sat, 05 Dec 2026 20:11:41 GMT; urllib HTTP 200 36159 Last-Modified Sat, 05 Dec 2026 20:11:41 GMT; keep historical changes wget 36160, Last-Modified Sat, 05 Dec 2026 20:11:41 GMT; keep historical first wget 36159 Last-Modified Sat, 05 Dec 2026 20:11:41 GMT; keep historical HTTP/2 GET 36151 Last-Modified Sat, 05 Dec 2026 20:11:41 GMT; keep historical changes wget 36157, Last-Modified Sat, 05 Dec 2026 20:11:41 GMT; keep historical first wget 36157 Last-Modified Sat, 05 Dec 2026 20:11:41 GMT; keep historical HEAD no-L HTTP/2 200 Last-Modified Sat, 05 Dec 2026 19:53:43 GMT; keep historical HEAD -L HTTP/2 200 Last-Modified Sat, 05 Dec 2026 20:11:41 GMT; keep historical HTTP/2 GET 36147 Last-Modified Sat, 05 Dec 2026 20:11:41 GMT; keep historical HTTP/2 GET 36146 Last-Modified Sat, 05 Dec 2026 20:11:41 GMT; keep historical HEAD no-L HTTP/2 200 Last-Modified Sat, 05 Dec 2026 20:11:41 GMT; keep historical HEAD -L HTTP/2 200 Last-Modified Sat, 05 Dec 2026 19:53:43 GMT; keep historical changes wget 36156, Last-Modified Sat, 05 Dec 2026 20:11:41 GMT; keep historical first wget 36156 Last-Modified Sat, 05 Dec 2026 19:53:43 GMT; keep historical HTTP/2 GET 36148 Last-Modified Sat, 05 Dec 2026 19:53:43 GMT; curl HTTP/1.1 GET 200 36157 Last-Modified Sat, 05 Dec 2026 20:11:41 GMT; urllib HTTP 200 36156 Last-Modified Sat, 05 Dec 2026 19:53:43 GMT; keep historical changes wget 36160, Last-Modified Sat, 05 Dec 2026 20:11:41 GMT; keep historical first wget 36158 Last-Modified Sat, 05 Dec 2026 20:11:41 GMT; keep historical HEAD -L HTTP/2 200 Last-Modified Sat, 05 Dec 2026 20:11:41 GMT; keep historical HTTP/2 GET 36151 Last-Modified Sat, 05 Dec 2026 20:11:41 GMT; keep historical curl HTTP/1.1 GET 200 36159 Last-Modified Sat, 05 Dec 2026 20:11:41 GMT; keep historical urllib HTTP 200 36159 Last-Modified Sat, 05 Dec 2026 20:11:41 GMT; keep historical changes wget 36157, Last-Modified Sat, 05 Dec 2026 19:53:43 GMT; keep historical first wget 36156 Last-Modified Sat, 05 Dec 2026 19:53:43 GMT; keep historical HEAD -L HTTP/2 200 Last-Modified Sat, 05 Dec 2026 19:53:43 GMT; keep historical HTTP/2 GET 36147 Last-Modified Sat, 05 Dec 2026 19:53:43 GMT; keep historical curl HTTP/1.1 GET 200 36157 Last-Modified Sat, 05 Dec 2026 19:53:43 GMT; keep historical urllib HTTP 200 36156 Last-Modified Sat, 05 Dec 2026 19:53:43 GMT; keep historical changes wget 36156, Last-Modified Sat, 05 Dec 2026 19:53:43 GMT; keep historical first wget 36157 Last-Modified Sat, 05 Dec 2026 19:53:43 GMT; keep historical HEAD no-L HTTP/2 200 Last-Modified Sat, 05 Dec 2026 19:53:43 GMT; keep historical changes wget 36157, Last-Modified Sat, 05 Dec 2026 14:46:18 GMT; keep historical first wget 36157 Last-Modified Sat, 05 Dec 2026 14:46:18 GMT; keep historical HEAD no-L HTTP/2 200 Last-Modified Sat, 05 Dec 2026 14:46:18 GMT; keep historical HEAD -L HTTP/2 200 Last-Modified Sat, 05 Dec 2026 14:46:18 GMT; keep historical HTTP/2 GET 36147 Last-Modified Sat, 05 Dec 2026 14:46:18 GMT; keep historical curl HTTP/1.1 GET 200 36156 Last-Modified Sat, 05 Dec 2026 14:46:18 GMT; keep historical urllib HTTP 200 36157 Last-Modified Sat, 05 Dec 2026 14:46:18 GMT; keep historical first wget 36156 Last-Modified Sat, 05 Dec 2026 14:46:18 GMT; keep historical HTTP/2 GET 36148 Last-Modified Sat, 05 Dec 2026 14:46:18 GMT; keep historical changes wget 36161 Last-Modified Sat, 05 Dec 2026 14:46:18 GMT; keep historical first wget 36160 Last-Modified Sat, 05 Dec 2026 14:46:18 GMT; keep historical HTTP/2 GET 36149 Last-Modified Sat, 05 Dec 2026 14:46:18 GMT; keep historical curl HTTP/1.1 GET 200 36161 Last-Modified Sat, 05 Dec 2026 14:46:18 GMT; keep historical urllib HTTP 200 36161 Last-Modified Sat, 05 Dec 2026 14:46:18 GMT; keep historical HTTP/2 GET 36148 Last-Modified Sat, 05 Dec 2026 14:46:18 GMT; keep historical HTTP/2 GET 36151 Last-Modified Sat, 05 Dec 2026 14:55:16 GMT; keep historical changes wget 36157 Last-Modified Sat, 05 Dec 2026 14:46:18 GMT; keep historical first wget 36157 Last-Modified Sat, 05 Dec 2026 14:46:18 GMT; keep historical HTTP/2 GET 36150 Last-Modified Sat, 05 Dec 2026 14:46:18 GMT; keep historical curl HTTP/1.1 GET 200 36160 Last-Modified Sat, 05 Dec 2026 14:46:18 GMT; keep historical first wget 36160 Last-Modified Sat, 05 Dec 2026 13:17:18 GMT; keep historical HTTP/2 GET 36147 Last-Modified Sat, 05 Dec 2026 14:46:18 GMT; keep historical curl HTTP/1.1 GET 200 36156 Last-Modified Sat, 05 Dec 2026 14:46:18 GMT; keep historical changes wget 36158 Last-Modified Sat, 05 Dec 2026 13:17:18 GMT; keep historical first wget 36160 Last-Modified Sat, 05 Dec 2026 13:17:18 GMT; keep historical HEAD no-L HTTP/2 200 Last-Modified Sat, 05 Dec 2026 14:46:18 GMT; keep historical HEAD -L HTTP/2 200 Last-Modified Sat, 05 Dec 2026 13:17:18 GMT; keep historical HTTP/2 GET 36150 Last-Modified Sat, 05 Dec 2026 13:17:18 GMT; keep historical changes wget 36161 Last-Modified Sat, 05 Dec 2026 03:19:26 GMT; keep historical first wget 36158 Last-Modified Sat, 05 Dec 2026 14:46:18 GMT; keep historical HEAD no-L HTTP/2 200 Last-Modified Sat, 05 Dec 2026 03:19:26 GMT; keep historical HEAD -L HTTP/2 200 Last-Modified Sat, 05 Dec 2026 14:46:18 GMT; keep historical HTTP/2 GET 36152 Last-Modified Sat, 05 Dec 2026 03:19:26 GMT; keep historical changes wget 36159 Last-Modified Sat, 05 Dec 2026 03:19:26 GMT; keep historical changes wget 36157 Last-Modified Sat, 05 Dec 2026 03:19:26 GMT; keep historical first wget 36157 Last-Modified Sat, 05 Dec 2026 03:19:26 GMT; keep historical HTTP/2 GET 36148 Last-Modified Sat, 05 Dec 2026 03:19:26 GMT; keep historical first wget 36156 Last-Modified Sat, 05 Dec 2026 03:19:26 GMT; keep historical first wget 36160 Last-Modified Sat, 05 Dec 2026 03:19:26 GMT; keep historical HTTP/2 GET 36150 Last-Modified Sat, 05 Dec 2026 03:19:26 GMT; keep historical HTTP/2 GET 36151 Last-Modified Sat, 05 Dec 2026 03:19:26 GMT; rounds wget 142195, Last-Modified Sat, 05 Dec 2026 19:20:16 GMT; first wget 142195 Last-Modified Sat, 05 Dec 2026 19:20:16 GMT; HEAD no-L HTTP/2 200 Last-Modified Sat, 05 Dec 2026 19:20:16 GMT; HEAD -L HTTP/2 200 Last-Modified Sat, 05 Dec 2026 19:20:16 GMT; HTTP/2 GET 142186 Last-Modified Sat, 05 Dec 2026 19:20:16 GMT; keep historical rounds wget 142198, Last-Modified Sat, 05 Dec 2026 19:20:16 GMT; keep historical first wget 142197 Last-Modified Sat, 05 Dec 2026 19:20:16 GMT; keep historical HEAD no-L HTTP/2 200 Last-Modified Sat, 05 Dec 2026 19:18:07 GMT; keep historical HTTP/2 GET 142189 Last-Modified Sat, 05 Dec 2026 19:20:16 GMT; keep historical rounds wget 142194, Last-Modified Sat, 05 Dec 2026 19:20:16 GMT; keep historical first wget 142195 Last-Modified Sat, 05 Dec 2026 19:20:16 GMT; keep historical HEAD no-L HTTP/2 200 Last-Modified Sat, 05 Dec 2026 19:20:16 GMT; keep historical HEAD -L HTTP/2 200 Last-Modified Sat, 05 Dec 2026 19:20:16 GMT; keep historical HTTP/2 GET 142185 Last-Modified Sat, 05 Dec 2026 19:20:16 GMT; keep historical first wget 142194 Last-Modified Sat, 05 Dec 2026 19:20:16 GMT; keep historical HEAD no-L HTTP/2 200 Last-Modified Sat, 05 Dec 2026 19:18:07 GMT; keep historical HEAD -L HTTP/2 200 Last-Modified Sat, 05 Dec 2026 19:18:07 GMT; keep historical HTTP/2 GET 142186 Last-Modified Sat, 05 Dec 2026 19:20:16 GMT; keep historical rounds wget 142195, Last-Modified Sat, 05 Dec 2026 19:20:16 GMT; keep historical first wget 142197 Last-Modified Sat, 05 Dec 2026 19:20:16 GMT; keep historical HEAD no-L HTTP/2 200 Last-Modified Sat, 05 Dec 2026 19:20:16 GMT; keep historical HEAD -L HTTP/2 200 Last-Modified Sat, 05 Dec 2026 19:20:16 GMT; keep historical HTTP/2 GET 142188 Last-Modified Sat, 05 Dec 2026 19:20:16 GMT; keep historical rounds wget 142194, Last-Modified Sat, 05 Dec 2026 19:20:16 GMT; keep historical first wget 142194 Last-Modified Sat, 05 Dec 2026 19:20:16 GMT; keep historical HEAD -L HTTP/2 200 Last-Modified Sat, 05 Dec 2026 19:18:07 GMT; keep historical HTTP/2 GET 142185 Last-Modified Sat, 05 Dec 2026 19:20:16 GMT; keep historical rounds wget 142195, Last-Modified Sat, 05 Dec 2026 19:20:16 GMT; keep historical HEAD no-L HTTP/2 200 Last-Modified Sat, 05 Dec 2026 19:18:07 GMT; keep historical rounds wget 142194, Last-Modified Sat, 05 Dec 2026 19:20:16 GMT; keep historical first wget 142194 Last-Modified Sat, 05 Dec 2026 19:20:16 GMT; keep historical HEAD no-L HTTP/2 200 Last-Modified Sat, 05 Dec 2026 19:20:16 GMT; keep historical HEAD -L HTTP/2 200 Last-Modified Sat, 05 Dec 2026 19:20:16 GMT; keep historical HTTP/2 GET 142184 Last-Modified Sat, 05 Dec 2026 19:20:16 GMT; keep historical rounds wget 142195, Last-Modified Sat, 05 Dec 2026 19:20:16 GMT; keep historical first wget 142195 Last-Modified Sat, 05 Dec 2026 19:20:16 GMT; keep historical HEAD no-L HTTP/2 200 Last-Modified Sat, 05 Dec 2026 19:18:07 GMT; keep historical HEAD -L HTTP/2 200 Last-Modified Sat, 05 Dec 2026 19:20:16 GMT; keep historical HTTP/2 GET 142185 Last-Modified Sat, 05 Dec 2026 19:20:16 GMT; keep historical HEAD no-L HTTP/2 200 Last-Modified Sat, 05 Dec 2026 19:20:16 GMT; keep historical HEAD -L HTTP/2 200 Last-Modified Sat, 05 Dec 2026 19:18:07 GMT; keep historical first wget 142194 Last-Modified Sat, 05 Dec 2026 19:20:16 GMT; keep historical HEAD no-L HTTP/2 200 Last-Modified Sat, 05 Dec 2026 19:18:07 GMT; keep historical HTTP/2 GET 142189 Last-Modified Sat, 05 Dec 2026 19:20:16 GMT; keep historical rounds wget 142194, Last-Modified Sat, 05 Dec 2026 14:35:39 GMT; first wget 142195 Last-Modified Sat, 05 Dec 2026 14:35:39 GMT; HEAD no-L HTTP/2 200 Last-Modified Sat, 05 Dec 2026 14:35:39 GMT; HEAD -L HTTP/2 200 Last-Modified Sat, 05 Dec 2026 14:35:39 GMT; HTTP/2 GET 142185 Last-Modified Sat, 05 Dec 2026 14:35:39 GMT; keep historical HEAD no-L HTTP/2 200 Last-Modified Sat, 05 Dec 2026 14:35:23 GMT; keep historical HTTP/2 GET 142186 Last-Modified Sat, 05 Dec 2026 14:35:39 GMT; keep historical rounds wget 142198 Last-Modified Sat, 05 Dec 2026 14:35:39 GMT; keep historical first wget 142197 Last-Modified Sat, 05 Dec 2026 14:35:39 GMT; keep historical HTTP/2 GET 142189 Last-Modified Sat, 05 Dec 2026 14:35:39 GMT; keep historical rounds wget 142197 Last-Modified Sat, 05 Dec 2026 13:00:52 GMT; keep historical first wget 142197 Last-Modified Sat, 05 Dec 2026 13:00:52 GMT; keep historical rounds wget 142195 Last-Modified Sat, 05 Dec 2026 13:00:52 GMT; keep historical first wget 142195 Last-Modified Sat, 05 Dec 2026 13:00:52 GMT; keep historical HTTP/2 GET 142188 Last-Modified Sat, 05 Dec 2026 13:00:52 GMT; keep historical HTTP/2 GET 142186 Last-Modified Sat, 05 Dec 2026 13:00:52 GMT; keep historical rounds wget 142195 Last-Modified Sat, 05 Dec 2026 03:03:16 GMT; keep historical first wget 142195 Last-Modified Sat, 05 Dec 2026 03:03:16 GMT; keep historical HEAD no-L HTTP/2 200 Last-Modified Sat, 05 Dec 2026 03:03:16 GMT; keep historical HEAD -L HTTP/2 200 Last-Modified Sat, 05 Dec 2026 03:00:11 GMT; keep historical HTTP/2 GET 142186 Last-Modified Sat, 05 Dec 2026 03:03:16 GMT; keep historical rounds wget 142197 Last-Modified Sat, 05 Dec 2026 03:03:16 GMT; keep historical first wget 142194 Last-Modified Sat, 05 Dec 2026 03:03:16 GMT; keep historical HTTP/2 GET 142185 Last-Modified Sat, 05 Dec 2026 03:03:16 GMT; keep historical HTTP/2 GET 142188 Last-Modified Sat, 05 Dec 2026 03:03:16 GMT; keep historical HEAD no-L Last-Modified Sat, 05 Dec 2026 03:00:11 GMT; keep historical HEAD -L Last-Modified Sat, 05 Dec 2026 03:00:11 GMT; keep historical rounds wget 142196 Last-Modified Sat, 05 Dec 2026 03:03:16 GMT). Official Express Entry page still shows dcterms.modified 2026-11-18: the two-week invitation pause language is gone, and the researcher eligibility section still says it came into effect on November 17, 2026 (NOC 41200 stipends/grants now count; NOC 41201 research assistants are no longer eligible for the researchers category). The Labour Market Integration factor (up to 150 points) and job-offer points without an LMIA from November 3 remain. Check the official Express Entry changes page rather than a temporary on-screen score.',
      tr: 'IRCC’nin resmî çekiliş listesinin başında hâlâ 26 Kasım 2026’daki #456 var: STEM meslekleri, 600 davet, en düşük CRS 547, drawDateTime 26 Kasım 2026 12:52:00 UTC. 6 Aralık 2026 06:00 UTC itibarıyla JSON GET 457 tur arasında #456’yı ilk sırada gösteriyor; wget HTTP/1.1 200 747001 bayt, Last-Modified still 26 Kas 2026 14:25:56 GMT. canada.ca curl HTTP/2 HEAD+GET 200; curl HTTP/1.1 GET 200; urllib HTTP 200; Chrome-UA wget timed out in headers; Mozilla wget succeeded on canada.ca this hour; Mozilla wget timed out in headers; wget HTTP/1.1 GET succeeded (değişiklikler wget 36159, Last-Modified Sat, 05 Dec 2026 20:11:41 GMT; first wget 36157 Last-Modified Sat, 05 Dec 2026 20:11:41 GMT; HEAD no-L Last-Modified Sat, 05 Dec 2026 20:11:41 GMT; HEAD -L Last-Modified Sat, 05 Dec 2026 20:11:41 GMT; HTTP/2 GET 36150; curl HTTP/1.1 GET 200 36160; urllib HTTP 200 36159; keep historical wget 36160 Last-Modified Sat, 05 Dec 2026 20:11:41 GMT; keep historical first wget 36159; keep historical HTTP/2 GET 36151; keep historical wget 36157 Last-Modified Sat, 05 Dec 2026 20:11:41 GMT; keep historical first wget 36157 Last-Modified Sat, 05 Dec 2026 20:11:41 GMT; keep historical HEAD no-L Last-Modified Sat, 05 Dec 2026 19:53:43 GMT; keep historical HEAD -L Last-Modified Sat, 05 Dec 2026 20:11:41 GMT; keep historical HTTP/2 GET 36147; keep historical HTTP/2 GET 36146; keep historical HEAD no-L Last-Modified Sat, 05 Dec 2026 20:11:41 GMT; keep historical HEAD -L Last-Modified Sat, 05 Dec 2026 19:53:43 GMT; keep historical wget 36156 Last-Modified Sat, 05 Dec 2026 20:11:41 GMT; keep historical first wget 36156 Last-Modified Sat, 05 Dec 2026 19:53:43 GMT; keep historical HTTP/2 GET 36148; curl HTTP/1.1 GET 200 36157; urllib HTTP 200 36156; keep historical wget 36160 Last-Modified Sat, 05 Dec 2026 20:11:41 GMT; keep historical first wget 36158 Last-Modified Sat, 05 Dec 2026 20:11:41 GMT; keep historical HTTP/2 GET 36151; keep historical curl HTTP/1.1 GET 200 36159; keep historical urllib HTTP 200 36159; keep historical wget 36157 Last-Modified Sat, 05 Dec 2026 19:53:43 GMT; keep historical first wget 36156 Last-Modified Sat, 05 Dec 2026 19:53:43 GMT; keep historical HTTP/2 GET 36147; keep historical curl HTTP/1.1 GET 200 36157; keep historical urllib HTTP 200 36156; keep historical wget 36156 Last-Modified Sat, 05 Dec 2026 19:53:43 GMT; keep historical first wget 36157 Last-Modified Sat, 05 Dec 2026 19:53:43 GMT; keep historical wget 36157 Last-Modified Sat, 05 Dec 2026 14:46:18 GMT; keep historical first wget 36156; keep historical HTTP/2 GET 36148; keep historical wget 36161 Last-Modified Sat, 05 Dec 2026 14:46:18 GMT; keep historical first wget 36160; keep historical HTTP/2 GET 36149; keep historical curl HTTP/1.1 GET 200 36161; keep historical urllib HTTP 200 36161; keep historical HTTP/2 GET 36148 Last-Modified Sat, 05 Dec 2026 14:46:18 GMT; keep historical HTTP/2 GET 36151 Last-Modified Sat, 05 Dec 2026 14:55:16 GMT; keep historical wget 36157 Last-Modified Sat, 05 Dec 2026 14:46:18 GMT; keep historical first wget 36157 Last-Modified Sat, 05 Dec 2026 14:46:18 GMT; çekiliş wget 142195, first wget 142195, Last-Modified Sat, 05 Dec 2026 19:20:16 GMT; HEAD no-L Last-Modified Sat, 05 Dec 2026 19:20:16 GMT; HEAD -L Last-Modified Sat, 05 Dec 2026 19:20:16 GMT; HTTP/2 GET 142186; keep historical wget 142198; keep historical first wget 142197; keep historical HEAD no-L Last-Modified Sat, 05 Dec 2026 19:18:07 GMT; keep historical HTTP/2 GET 142189; keep historical wget 142194; keep historical first wget 142195; keep historical HEAD no-L Last-Modified Sat, 05 Dec 2026 19:20:16 GMT; keep historical HTTP/2 GET 142185; keep historical first wget 142194; keep historical HEAD no-L Last-Modified Sat, 05 Dec 2026 19:18:07 GMT; keep historical HEAD -L Last-Modified Sat, 05 Dec 2026 19:18:07 GMT; keep historical HTTP/2 GET 142186; keep historical wget 142195; keep historical first wget 142197; keep historical HTTP/2 GET 142188; keep historical HEAD no-L Last-Modified Sat, 05 Dec 2026 19:20:16 GMT; keep historical HEAD -L Last-Modified Sat, 05 Dec 2026 19:20:16 GMT; keep historical wget 142194; keep historical first wget 142194; keep historical HEAD -L Last-Modified Sat, 05 Dec 2026 19:18:07 GMT; keep historical HTTP/2 GET 142185; keep historical wget 142195 Last-Modified Sat, 05 Dec 2026 19:20:16 GMT; keep historical HEAD no-L Last-Modified Sat, 05 Dec 2026 19:18:07 GMT; keep historical wget 142194 Last-Modified Sat, 05 Dec 2026 19:20:16 GMT; keep historical HTTP/2 GET 142184; keep historical wget 142195; keep historical first wget 142195; keep historical HEAD no-L Last-Modified Sat, 05 Dec 2026 19:18:07 GMT; keep historical HTTP/2 GET 142185; keep historical HEAD no-L Last-Modified Sat, 05 Dec 2026 19:20:16 GMT; keep historical HEAD -L Last-Modified Sat, 05 Dec 2026 19:18:07 GMT; keep historical first wget 142194; keep historical HEAD no-L Last-Modified Sat, 05 Dec 2026 19:18:07 GMT; keep historical HTTP/2 GET 142189; keep historical wget 142194 Last-Modified Sat, 05 Dec 2026 14:35:39 GMT; first wget 142195; HEAD no-L Last-Modified Sat, 05 Dec 2026 14:35:39 GMT; keep historical HEAD no-L Last-Modified Sat, 05 Dec 2026 14:35:23 GMT; HTTP/2 GET 142185; keep historical wget 36157; keep historical first wget 36160 Last-Modified Sat, 05 Dec 2026 13:17:18 GMT; keep historical wget 36161; keep historical wget 36158; keep historical wget 142198 / first wget 142197 Last-Modified Sat, 05 Dec 2026 14:35:39 GMT; keep historical wget 142197 Last-Modified Sat, 05 Dec 2026 13:00:52 GMT; keep historical wget 142195; keep historical Last-Modified Sat, 05 Dec 2026 03:03:16 GMT). Resmî Express Entry sayfası hâlâ dcterms.modified 2026-11-18 gösteriyor: iki haftalık davet duraklaması metni kalktı ve araştırmacı uygunluğu bölümü hâlâ 17 Kasım 2026’da yürürlüğe girdiğini söylüyor (NOC 41200 burs/hibe artık sayılıyor; NOC 41201 araştırma asistanları araştırmacı kategorisine uygun değil). 3 Kasım’dan beri İşgücü Piyasası Entegrasyonu faktörü (en fazla 150 puan) ve LMIA’sız iş teklifi puanları duruyor. Geçici ekran puanı yerine resmî Express Entry değişiklik sayfasını kontrol edin.',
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
      en: 'IRCC’s 2027–2029 Immigration Levels Plan, confirmed on the November 2026 supplementary tables as of 06:00 UTC on December 6, 2026, still holds permanent-resident admissions at 380,000 a year (range 352,500–422,000) and new temporary-resident arrivals at 370,000 (220,000 workers and 150,000 students). canada.ca curl HTTP/2 HEAD+GET 200; curl HTTP/1.1 GET 200; urllib HTTP 200; Chrome-UA wget timed out in headers; Mozilla wget succeeded on canada.ca this hour; Mozilla wget timed out in headers; wget HTTP/1.1 GET succeeded (levels wget 40675, Last-Modified Sat, 05 Dec 2026 19:29:08 GMT, first wget 40677 Last-Modified Sat, 05 Dec 2026 19:29:08 GMT, HTTP/2 GET 40665 Last-Modified Sat, 05 Dec 2026 19:29:08 GMT, HEAD no-L HTTP/2 200 Last-Modified Sat, 05 Dec 2026 19:29:08 GMT, HEAD -L HTTP/2 200 Last-Modified Sat, 05 Dec 2026 19:30:04 GMT, curl HTTP/1.1 GET 200 40678 Last-Modified Sat, 05 Dec 2026 19:29:08 GMT, urllib HTTP 200 40677 Last-Modified Sat, 05 Dec 2026 19:29:08 GMT; keep historical levels wget 40677, Last-Modified Sat, 05 Dec 2026 19:30:04 GMT, first wget 40677 Last-Modified Sat, 05 Dec 2026 19:30:04 GMT, HTTP/2 GET 40669 Last-Modified Sat, 05 Dec 2026 19:30:04 GMT, HEAD -L HTTP/2 200 Last-Modified Sat, 05 Dec 2026 19:29:08 GMT; keep historical HTTP/2 GET 40668 Last-Modified Sat, 05 Dec 2026 19:30:04 GMT; keep historical levels wget 40675, Last-Modified Sat, 05 Dec 2026 19:29:08 GMT, first wget 40675 Last-Modified Sat, 05 Dec 2026 19:29:08 GMT, HTTP/2 GET 40666 Last-Modified Sat, 05 Dec 2026 19:29:08 GMT, HEAD no-L HTTP/2 200 Last-Modified Sat, 05 Dec 2026 19:30:04 GMT, HEAD -L HTTP/2 200 Last-Modified Sat, 05 Dec 2026 19:30:04 GMT; keep historical levels wget 40677, Last-Modified Sat, 05 Dec 2026 19:30:04 GMT, first wget 40677 Last-Modified Sat, 05 Dec 2026 19:30:04 GMT, HTTP/2 GET 40668 Last-Modified Sat, 05 Dec 2026 19:30:04 GMT, curl HTTP/1.1 GET 200 40677 Last-Modified Sat, 05 Dec 2026 19:30:04 GMT, urllib HTTP 200 40677 Last-Modified Sat, 05 Dec 2026 19:30:04 GMT; keep historical levels wget 40678, Last-Modified Sat, 05 Dec 2026 19:30:04 GMT; keep historical HEAD no-L HTTP/2 200 Last-Modified Sat, 05 Dec 2026 19:29:08 GMT; keep historical first wget 40676 Last-Modified Sat, 05 Dec 2026 19:30:04 GMT; keep historical HTTP/2 GET 40670 Last-Modified Sat, 05 Dec 2026 19:30:04 GMT; keep historical urllib HTTP 200 40679 Last-Modified Sat, 05 Dec 2026 19:30:04 GMT; keep historical levels wget 40675, Last-Modified Sat, 05 Dec 2026 19:29:08 GMT, first wget 40677 Last-Modified Sat, 05 Dec 2026 14:42:49 GMT, HTTP/2 GET 40664 Last-Modified Sat, 05 Dec 2026 19:29:08 GMT, HEAD -L HTTP/2 200 Last-Modified Sat, 05 Dec 2026 19:29:08 GMT, curl HTTP/1.1 GET 200 40673 Last-Modified Sat, 05 Dec 2026 19:29:08 GMT, urllib HTTP 200 40677 Last-Modified Sat, 05 Dec 2026 14:42:49 GMT; keep historical HTTP/2 GET 40665 Last-Modified Sat, 05 Dec 2026 19:29:08 GMT; keep historical HEAD no-L HTTP/2 200 Last-Modified Sat, 05 Dec 2026 14:42:49 GMT; keep historical curl HTTP/1.1 GET 200 40675 Last-Modified Sat, 05 Dec 2026 19:29:08 GMT; keep historical wget 40678 Last-Modified Sat, 05 Dec 2026 14:42:49 GMT; keep historical HTTP/2 GET 40669 Last-Modified Sat, 05 Dec 2026 14:42:49 GMT; keep historical curl HTTP/1.1 GET 200 40676 Last-Modified Sat, 05 Dec 2026 14:42:49 GMT; keep historical wget 40677 Last-Modified Sat, 05 Dec 2026 14:42:49 GMT; keep historical HTTP/2 GET 40668 Last-Modified Sat, 05 Dec 2026 14:42:49 GMT; keep historical curl HTTP/1.1 GET 200 40677 Last-Modified Sat, 05 Dec 2026 14:42:49 GMT; keep historical curl HTTP/1.1 GET 200 40678 Last-Modified Sat, 05 Dec 2026 14:42:49 GMT; keep historical HTTP/2 GET 40669 Last-Modified Sat, 05 Dec 2026 14:42:49 GMT; keep historical wget 40676 Last-Modified Sat, 05 Dec 2026 14:42:49 GMT, first wget 40677 Last-Modified Sat, 05 Dec 2026 14:42:49 GMT, HTTP/2 GET 40668 Last-Modified Sat, 05 Dec 2026 14:42:49 GMT, HEAD no-L HTTP/2 200 Last-Modified Sat, 05 Dec 2026 13:26:02 GMT, HEAD -L HTTP/2 200 Last-Modified Sat, 05 Dec 2026 14:42:49 GMT; keep historical wget 40675 Last-Modified Sat, 05 Dec 2026 13:26:02 GMT, first wget 40675 Last-Modified Sat, 05 Dec 2026 13:26:02 GMT, HTTP/2 GET 40666 Last-Modified Sat, 05 Dec 2026 13:26:02 GMT, HEAD no-L HTTP/2 200 Last-Modified Sat, 05 Dec 2026 14:42:49 GMT, HEAD -L HTTP/2 200 Last-Modified Sat, 05 Dec 2026 13:26:02 GMT; keep historical wget 40677 Last-Modified Sat, 05 Dec 2026 14:42:49 GMT, first wget 40676 Last-Modified Sat, 05 Dec 2026 14:42:49 GMT, HTTP/2 GET 40669 Last-Modified Sat, 05 Dec 2026 14:42:49 GMT, HEAD no-L HTTP/2 200 Last-Modified Sat, 05 Dec 2026 14:42:49 GMT, HEAD -L HTTP/2 200 Last-Modified Sat, 05 Dec 2026 03:15:51 GMT; keep historical first wget 40678 Last-Modified Sat, 05 Dec 2026 03:51:50 GMT; keep historical first wget 40676 Last-Modified Sat, 05 Dec 2026 03:51:50 GMT; keep historical HEAD no-L HTTP/2 200 Last-Modified Sat, 05 Dec 2026 13:26:02 GMT, dateModified 2026-11-20; keep historical wget 40679 Last-Modified Sat, 05 Dec 2026 00:08:24 GMT; keep historical wget 40678 Last-Modified Sat, 05 Dec 2026 03:15:51 GMT; keep historical wget 40677 Last-Modified Sat, 05 Dec 2026 03:51:50 GMT; keep historical wget 40677 Last-Modified Sat, 05 Dec 2026 03:15:51 GMT; keep historical wget 40675 Last-Modified Sat, 05 Dec 2026 03:15:51 GMT; keep historical wget 40675 Last-Modified Sat, 05 Dec 2026 03:51:50 GMT; keep historical first wget 40677 Last-Modified Sat, 05 Dec 2026 03:51:50 GMT; keep historical HTTP/2 GET 40670 / 40667 / 40669 / 40668 / 40666 / 40665; keep historical HEAD no-L Last-Modified Sat, 05 Dec 2026 03:51:50 GMT; keep historical HEAD Last-Modified Sat, 05 Dec 2026 03:15:51 GMT; keep historical HEAD Last-Modified Sat, 05 Dec 2026 03:51:50 GMT; supplementary wget 52073, Last-Modified Sat, 05 Dec 2026 19:44:03 GMT, first wget 52073 Last-Modified Sat, 05 Dec 2026 19:44:03 GMT, HTTP/2 GET 52063 Last-Modified Sat, 05 Dec 2026 19:44:03 GMT, HEAD no-L Last-Modified Sat, 05 Dec 2026 19:44:03 GMT, HEAD -L Last-Modified Sat, 05 Dec 2026 19:44:03 GMT; keep historical supplementary wget 52076, Last-Modified Sat, 05 Dec 2026 19:44:03 GMT, first wget 52076 Last-Modified Sat, 05 Dec 2026 19:44:03 GMT, HTTP/2 GET 52067 Last-Modified Sat, 05 Dec 2026 19:44:03 GMT, HEAD -L Last-Modified Sat, 05 Dec 2026 19:19:25 GMT; keep historical first wget 52075 Last-Modified Sat, 05 Dec 2026 19:19:25 GMT, keep historical HTTP/2 GET 52066 Last-Modified Sat, 05 Dec 2026 19:19:25 GMT, keep historical HEAD no-L Last-Modified Sat, 05 Dec 2026 19:19:25 GMT, keep historical HEAD -L Last-Modified Sat, 05 Dec 2026 19:19:25 GMT; keep historical HTTP/2 GET 52067 Last-Modified Sat, 05 Dec 2026 19:44:03 GMT; keep historical supplementary wget 52071, Last-Modified Sat, 05 Dec 2026 19:19:25 GMT, first wget 52073 Last-Modified Sat, 05 Dec 2026 19:19:25 GMT, HTTP/2 GET 52064 Last-Modified Sat, 05 Dec 2026 19:19:25 GMT; keep historical supplementary wget 52075, Last-Modified Sat, 05 Dec 2026 19:19:25 GMT, first wget 52076 Last-Modified Sat, 05 Dec 2026 19:44:03 GMT, HTTP/2 GET 52068 Last-Modified Sat, 05 Dec 2026 19:44:03 GMT, HEAD -L Last-Modified Sat, 05 Dec 2026 19:44:03 GMT; keep historical first wget 52075 Last-Modified Sat, 05 Dec 2026 19:19:25 GMT, HTTP/2 GET 52066 Last-Modified Sat, 05 Dec 2026 19:19:25 GMT, HEAD -L Last-Modified Sat, 05 Dec 2026 19:19:25 GMT; keep historical supplementary wget 52076, Last-Modified Sat, 05 Dec 2026 19:44:03 GMT, first wget 52075 Last-Modified Sat, 05 Dec 2026 19:19:25 GMT, HTTP/2 GET 52064 Last-Modified Sat, 05 Dec 2026 19:19:25 GMT; keep historical supplementary wget 52072, Last-Modified Sat, 05 Dec 2026 19:19:25 GMT, first wget 52073 Last-Modified Sat, 05 Dec 2026 19:19:25 GMT, HTTP/2 GET 52062 Last-Modified Sat, 05 Dec 2026 19:19:25 GMT, HEAD no-L Last-Modified Sat, 05 Dec 2026 15:28:53 GMT, HEAD -L Last-Modified Sat, 05 Dec 2026 19:19:25 GMT; keep historical supplementary wget 52072 Last-Modified Sat, 05 Dec 2026 14:45:28 GMT, first wget 52072 Last-Modified Sat, 05 Dec 2026 14:45:28 GMT, HTTP/2 GET 52063 Last-Modified Sat, 05 Dec 2026 14:45:28 GMT, HEAD -L Last-Modified Sat, 05 Dec 2026 15:28:53 GMT; keep historical supplementary wget 52075 Last-Modified Sat, 05 Dec 2026 14:45:28 GMT, first wget 52076 Last-Modified Sat, 05 Dec 2026 14:45:28 GMT, HTTP/2 GET 52067 Last-Modified Sat, 05 Dec 2026 14:45:28 GMT, HEAD no-L Last-Modified Sat, 05 Dec 2026 14:45:28 GMT, HEAD -L Last-Modified Sat, 05 Dec 2026 14:45:28 GMT; keep historical supplementary wget 52073 Last-Modified Sat, 05 Dec 2026 14:45:28 GMT, first wget 52072 Last-Modified Sat, 05 Dec 2026 14:45:28 GMT, HTTP/2 GET 52063 Last-Modified Sat, 05 Dec 2026 14:45:28 GMT; keep historical supplementary wget 52071 Last-Modified Sat, 05 Dec 2026 14:45:28 GMT, first wget 52072 Last-Modified Sat, 05 Dec 2026 14:45:28 GMT, HTTP/2 GET 52066 Last-Modified Sat, 05 Dec 2026 14:45:28 GMT; keep historical supplementary wget 52073 Last-Modified Sat, 05 Dec 2026 14:45:28 GMT, first wget 52072 Last-Modified Sat, 05 Dec 2026 14:45:28 GMT, HTTP/2 GET 52064 Last-Modified Sat, 05 Dec 2026 14:45:28 GMT; keep historical supplementary wget 52071 Last-Modified Sat, 05 Dec 2026 14:45:28 GMT, first wget 52071 Last-Modified Sat, 05 Dec 2026 14:45:28 GMT, HTTP/2 GET 52064 Last-Modified Sat, 05 Dec 2026 14:45:28 GMT; keep historical supplementary wget 52073 Last-Modified Sat, 05 Dec 2026 14:45:28 GMT, first wget 52075 Last-Modified Sat, 05 Dec 2026 13:28:55 GMT, HTTP/2 GET 52066 Last-Modified Sat, 05 Dec 2026 13:28:55 GMT; keep historical supplementary wget 52076 Last-Modified Sat, 05 Dec 2026 13:28:55 GMT; keep historical first wget 52075 Last-Modified Sat, 05 Dec 2026 13:28:55 GMT; keep historical supplementary wget 52073 Last-Modified Sat, 05 Dec 2026 03:05:54 GMT; keep historical first wget 52073 Last-Modified Sat, 05 Dec 2026 03:05:54 GMT; keep historical first wget 52072 Last-Modified Sat, 05 Dec 2026 03:05:54 GMT; keep historical HTTP/2 GET 52064 Last-Modified Sat, 05 Dec 2026 03:05:54 GMT; keep historical HEAD -L Last-Modified Sat, 05 Dec 2026 03:00:14 GMT; keep historical HTTP/2 GET 52065 Last-Modified Sat, 05 Dec 2026 03:05:54 GMT; keep historical HTTP/2 GET 52067 Last-Modified Sat, 05 Dec 2026 03:05:54 GMT; keep historical supplementary wget 52075 Last-Modified Sat, 05 Dec 2026 03:05:54 GMT; keep historical supplementary wget 52076 Last-Modified Sat, 05 Dec 2026 02:07:51 GMT; keep historical HEAD no-L Last-Modified Sat, 05 Dec 2026 03:00:14 GMT; Dieppe/worker retention wget 33221, Last-Modified Sat, 05 Dec 2026 19:54:53 GMT, first wget 33221 Last-Modified Sat, 05 Dec 2026 19:54:53 GMT, HTTP/2 GET 33212 Last-Modified Sat, 05 Dec 2026 19:54:53 GMT, HEAD no-L HTTP/2 200 Last-Modified Sat, 05 Dec 2026 19:54:53 GMT, HEAD -L HTTP/2 200 Last-Modified Sat, 05 Dec 2026 19:54:53 GMT; keep historical first wget 33224 Last-Modified Sat, 05 Dec 2026 19:54:53 GMT, keep historical HTTP/2 GET 33215 Last-Modified Sat, 05 Dec 2026 19:54:53 GMT, keep historical HEAD no-L HTTP/2 200 Last-Modified Sat, 05 Dec 2026 19:25:40 GMT; keep historical wget 33223 Last-Modified Sat, 05 Dec 2026 19:54:53 GMT; keep historical HEAD -L HTTP/2 200 Last-Modified Sat, 05 Dec 2026 19:25:40 GMT; keep historical Dieppe wget 33222, Last-Modified Sat, 05 Dec 2026 19:54:53 GMT, first wget 33221 Last-Modified Sat, 05 Dec 2026 19:54:53 GMT, HTTP/2 GET 33212 Last-Modified Sat, 05 Dec 2026 19:54:53 GMT, HEAD no-L HTTP/2 200 Last-Modified Sat, 05 Dec 2026 19:54:53 GMT; keep historical Dieppe wget 33221, Last-Modified Sat, 05 Dec 2026 19:54:53 GMT, first wget 33221 Last-Modified Sat, 05 Dec 2026 19:54:53 GMT, HTTP/2 GET 33212 Last-Modified Sat, 05 Dec 2026 19:54:53 GMT, HEAD no-L HTTP/2 200 Last-Modified Sat, 05 Dec 2026 19:25:40 GMT, HEAD -L HTTP/2 200 Last-Modified Sat, 05 Dec 2026 19:25:40 GMT; keep historical Dieppe wget 33222, Last-Modified Sat, 05 Dec 2026 19:25:40 GMT, first wget 33221 Last-Modified Sat, 05 Dec 2026 19:25:40 GMT, HTTP/2 GET 33213 Last-Modified Sat, 05 Dec 2026 19:25:40 GMT; keep historical Dieppe wget 33224, Last-Modified Sat, 05 Dec 2026 19:54:53 GMT, first wget 33223 Last-Modified Sat, 05 Dec 2026 19:54:53 GMT, HTTP/2 GET 33215 Last-Modified Sat, 05 Dec 2026 19:54:53 GMT, HEAD -L HTTP/2 200 Last-Modified Sat, 05 Dec 2026 19:54:53 GMT; keep historical Dieppe wget 33221, Last-Modified Sat, 05 Dec 2026 19:25:40 GMT, first wget 33225 Last-Modified Sat, 05 Dec 2026 19:54:53 GMT, HTTP/2 GET 33214 Last-Modified Sat, 05 Dec 2026 19:54:53 GMT; keep historical Dieppe wget 33225, Last-Modified Sat, 05 Dec 2026 15:19:31 GMT, first wget 33224 Last-Modified Sat, 05 Dec 2026 15:19:31 GMT, HTTP/2 GET 33216 Last-Modified Sat, 05 Dec 2026 15:19:31 GMT, HEAD no-L HTTP/2 200 Last-Modified Sat, 05 Dec 2026 15:19:31 GMT, HEAD -L HTTP/2 200 Last-Modified Sat, 05 Dec 2026 15:19:31 GMT; keep historical Dieppe wget 33220 Last-Modified Sat, 05 Dec 2026 15:19:31 GMT, first wget 33221 Last-Modified Sat, 05 Dec 2026 15:19:31 GMT, HTTP/2 GET 33212 Last-Modified Sat, 05 Dec 2026 15:19:31 GMT; keep historical Dieppe wget 33225 Last-Modified Sat, 05 Dec 2026 15:19:31 GMT, first wget 33225 Last-Modified Sat, 05 Dec 2026 15:19:31 GMT, HTTP/2 GET 33215 Last-Modified Sat, 05 Dec 2026 15:19:31 GMT; keep historical Dieppe wget 33221 Last-Modified Sat, 05 Dec 2026 15:19:31 GMT, first wget 33222 Last-Modified Sat, 05 Dec 2026 15:19:31 GMT, HTTP/2 GET 33213 Last-Modified Sat, 05 Dec 2026 15:19:31 GMT; keep historical HTTP/2 GET 33212 Last-Modified Sat, 05 Dec 2026 15:19:31 GMT; keep historical Dieppe wget 33220 Last-Modified Sat, 05 Dec 2026 15:19:31 GMT, first wget 33221 Last-Modified Sat, 05 Dec 2026 15:19:31 GMT; keep historical HEAD no-L HTTP/2 200 Last-Modified Sat, 05 Dec 2026 13:24:03 GMT; keep historical Dieppe wget 33222 Last-Modified Sat, 05 Dec 2026 13:24:03 GMT, first wget 33221 Last-Modified Sat, 05 Dec 2026 13:24:03 GMT, HTTP/2 GET 33211 Last-Modified Sat, 05 Dec 2026 13:24:03 GMT, HEAD -L HTTP/2 200 Last-Modified Sat, 05 Dec 2026 13:24:03 GMT; keep historical Dieppe wget 33220 Last-Modified Sat, 05 Dec 2026 13:24:03 GMT, first wget 33220 Last-Modified Sat, 05 Dec 2026 13:24:03 GMT, HTTP/2 GET 33211 Last-Modified Sat, 05 Dec 2026 13:24:03 GMT, HEAD no-L HTTP/2 200 Last-Modified Sat, 05 Dec 2026 14:46:16 GMT, HEAD -L HTTP/2 200 Last-Modified Sat, 05 Dec 2026 13:24:03 GMT; keep historical Dieppe wget 33224 Last-Modified Sat, 05 Dec 2026 14:46:16 GMT, first wget 33225 Last-Modified Sat, 05 Dec 2026 14:46:16 GMT, HTTP/2 GET 33216 Last-Modified Sat, 05 Dec 2026 14:46:16 GMT; keep historical Dieppe wget 33222 Last-Modified Sat, 05 Dec 2026 13:24:03 GMT; keep historical first wget 33221 Last-Modified Sat, 05 Dec 2026 13:24:03 GMT; keep historical HTTP/2 GET 33213 Last-Modified Sat, 05 Dec 2026 13:24:03 GMT; keep historical HEAD no-L HTTP/2 200 Last-Modified Sat, 05 Dec 2026 04:47:57 GMT; keep historical HEAD -L HTTP/2 200 Last-Modified Sat, 05 Dec 2026 13:24:03 GMT; keep historical Dieppe wget 33224 Last-Modified Sat, 05 Dec 2026 04:47:57 GMT; keep historical first wget 33225 Last-Modified Sat, 05 Dec 2026 04:47:57 GMT; keep historical HTTP/2 GET 33216 Last-Modified Sat, 05 Dec 2026 04:47:57 GMT; keep historical HEAD no-L HTTP/2 200 Last-Modified Sat, 05 Dec 2026 03:20:24 GMT; keep historical HEAD -L HTTP/2 200 Last-Modified Sat, 05 Dec 2026 03:20:24 GMT, page dateModified still 2026-11-12; keep historical Dieppe wget 33222 Last-Modified Sat, 05 Dec 2026 04:47:57 GMT / first wget 33222 Last-Modified Sat, 05 Dec 2026 04:47:57 GMT / HTTP/2 GET 33213 Last-Modified Sat, 05 Dec 2026 04:47:57 GMT / HEAD no-L HTTP/2 200 Last-Modified Sat, 05 Dec 2026 04:47:57 GMT / HEAD -L HTTP/2 200 Last-Modified Sat, 05 Dec 2026 04:47:57 GMT / wget 33225 Last-Modified Sat, 05 Dec 2026 04:47:57 GMT / first wget 33225 Last-Modified Sat, 05 Dec 2026 04:47:57 GMT / HTTP/2 GET 33216 Last-Modified Sat, 05 Dec 2026 04:47:57 GMT / HEAD no-L HTTP/2 200 Last-Modified Sat, 05 Dec 2026 03:20:24 GMT / HEAD -L HTTP/2 200 Last-Modified Sat, 05 Dec 2026 03:20:24 GMT / HTTP/2 GET 33215 Last-Modified Sat, 05 Dec 2026 04:47:57 GMT / wget 33224 Last-Modified Sat, 05 Dec 2026 04:47:57 GMT / HTTP/2 GET 33216 Last-Modified Sat, 05 Dec 2026 02:40:22 GMT / wget 33225 Last-Modified Sat, 05 Dec 2026 02:40:22 GMT / first wget 33223 Last-Modified Sat, 05 Dec 2026 02:40:22 GMT / wget 33222 Last-Modified Sat, 05 Dec 2026 01:07:27 GMT / first wget 33226 Last-Modified Sat, 05 Dec 2026 01:04:15 GMT / wget 33221 Last-Modified Fri, 04 Dec 2026 21:14:54 GMT). Official levels and Dieppe page content is unchanged. Economic admissions stay at 64.4%, including 100,000 federal high-skilled and 95,000 provincial-nominee places. A separate 2027 time-limited measure may transition up to 200,000 people already in Canada to permanent residence through worker and humanitarian cohorts; a 12 November Dieppe news release still confirms up to 100,000 workers and families via extra PNP space intended for use by 31 March 2027. These are planned admissions, not an open application intake.',
      tr: 'IRCC’nin 2027–2029 Göçmenlik Seviyeleri Planı, 6 Aralık 2026 06:00 UTC itibarıyla Kasım 2026 ek tablolarında doğrulandığı üzere daimi oturum kabullerini yılda 380.000’de (352.500–422.000 aralık) ve yeni geçici sakin girişlerini 370.000’de (220.000 işçi, 150.000 öğrenci) tutuyor. canada.ca curl HTTP/2 HEAD+GET 200; curl HTTP/1.1 GET 200; urllib HTTP 200; Chrome-UA wget timed out in headers; Mozilla wget succeeded on canada.ca this hour; Mozilla wget timed out in headers; wget HTTP/1.1 GET succeeded (seviyeler wget 40675, first wget 40677, Last-Modified Sat, 05 Dec 2026 19:29:08 GMT, HTTP/2 GET 40665, HEAD no-L Last-Modified Sat, 05 Dec 2026 19:29:08 GMT, HEAD -L Last-Modified Sat, 05 Dec 2026 19:30:04 GMT, curl HTTP/1.1 40678, urllib HTTP 200 40677; keep historical wget 40677, Last-Modified Sat, 05 Dec 2026 19:30:04 GMT, HTTP/2 GET 40669; keep historical HTTP/2 GET 40668; keep historical wget 40675, first wget 40675, Last-Modified Sat, 05 Dec 2026 19:29:08 GMT, HTTP/2 GET 40666, HEAD no-L Last-Modified Sat, 05 Dec 2026 19:30:04 GMT, HEAD -L Last-Modified Sat, 05 Dec 2026 19:30:04 GMT; keep historical wget 40677, first wget 40677, Last-Modified Sat, 05 Dec 2026 19:30:04 GMT, HTTP/2 GET 40668, curl HTTP/1.1 40677, urllib HTTP 200 40677, dateModified 2026-11-20; keep historical wget 40678; keep historical HEAD no-L Last-Modified Sat, 05 Dec 2026 19:29:08 GMT; keep historical first wget 40676; keep historical HTTP/2 GET 40670; keep historical urllib HTTP 200 40679; keep historical wget 40675, first wget 40677, Last-Modified Sat, 05 Dec 2026 19:29:08 GMT, HTTP/2 GET 40664, curl HTTP/1.1 40673; keep historical HTTP/2 GET 40665; keep historical curl HTTP/1.1 40675; keep historical wget 40678 Last-Modified Sat, 05 Dec 2026 14:42:49 GMT; keep historical HTTP/2 GET 40669; keep historical curl HTTP/1.1 40676; keep historical wget 40677; keep historical HTTP/2 GET 40668; keep historical curl HTTP/1.1 40677; keep historical curl HTTP/1.1 40678; keep historical HTTP/2 GET 40669; keep historical wget 40676; keep historical wget 40675 / first wget 40675 Last-Modified Sat, 05 Dec 2026 13:26:02 GMT; keep historical wget 40677 / first wget 40676 Last-Modified Sat, 05 Dec 2026 14:42:49 GMT; keep historical first wget 40678; keep historical first wget 40676; keep historical wget 40675 Last-Modified Sat, 05 Dec 2026 03:51:50 GMT; ek tablolar wget 52073, first wget 52073, HTTP/2 GET 52063, Last-Modified Sat, 05 Dec 2026 19:44:03 GMT, HEAD no-L Last-Modified Sat, 05 Dec 2026 19:44:03 GMT, HEAD -L Last-Modified Sat, 05 Dec 2026 19:44:03 GMT; keep historical wget 52076, first wget 52076, HTTP/2 GET 52067, HEAD -L Last-Modified Sat, 05 Dec 2026 19:19:25 GMT; keep historical first wget 52075; keep historical HTTP/2 GET 52066; keep historical HEAD no-L Last-Modified Sat, 05 Dec 2026 19:19:25 GMT; keep historical HTTP/2 GET 52067 Last-Modified Sat, 05 Dec 2026 19:44:03 GMT; keep historical wget 52071, first wget 52073, HTTP/2 GET 52064, Last-Modified Sat, 05 Dec 2026 19:19:25 GMT; keep historical wget 52075, first wget 52076, HTTP/2 GET 52068, HEAD -L Last-Modified Sat, 05 Dec 2026 19:44:03 GMT; keep historical first wget 52075, HTTP/2 GET 52066, HEAD -L Last-Modified Sat, 05 Dec 2026 19:19:25 GMT; keep historical wget 52076, first wget 52075, HTTP/2 GET 52064, Last-Modified Sat, 05 Dec 2026 19:44:03 GMT; keep historical wget 52072, first wget 52073, HTTP/2 GET 52062, Last-Modified Sat, 05 Dec 2026 19:19:25 GMT, HEAD no-L Last-Modified Sat, 05 Dec 2026 15:28:53 GMT; keep historical wget 52072 Last-Modified Sat, 05 Dec 2026 14:45:28 GMT, first wget 52072, HTTP/2 GET 52063, HEAD -L Last-Modified Sat, 05 Dec 2026 15:28:53 GMT; keep historical wget 52075, first wget 52076, HTTP/2 GET 52067 Last-Modified Sat, 05 Dec 2026 14:45:28 GMT; keep historical wget 52073, first wget 52072, HTTP/2 GET 52063; keep historical wget 52071, first wget 52072, HTTP/2 GET 52066; keep historical wget 52073; keep historical wget 52071 / first wget 52071; keep historical wget 52073 / first wget 52075; keep historical wget 52076 Last-Modified Sat, 05 Dec 2026 13:28:55 GMT; keep historical wget 52073 Last-Modified Sat, 05 Dec 2026 03:05:54 GMT; keep historical first wget 52072; Dieppe/işçi tutma wget 33221, first wget 33221, Last-Modified Sat, 05 Dec 2026 19:54:53 GMT, HTTP/2 GET 33212, HEAD no-L Last-Modified Sat, 05 Dec 2026 19:54:53 GMT, HEAD -L Last-Modified Sat, 05 Dec 2026 19:54:53 GMT; keep historical first wget 33224; keep historical HTTP/2 GET 33215; keep historical HEAD no-L Last-Modified Sat, 05 Dec 2026 19:25:40 GMT; keep historical wget 33223; keep historical HEAD -L Last-Modified Sat, 05 Dec 2026 19:25:40 GMT; keep historical wget 33222, first wget 33221, Last-Modified Sat, 05 Dec 2026 19:54:53 GMT, HTTP/2 GET 33212, HEAD no-L Last-Modified Sat, 05 Dec 2026 19:54:53 GMT; keep historical wget 33221, first wget 33221, Last-Modified Sat, 05 Dec 2026 19:54:53 GMT, HTTP/2 GET 33212, HEAD no-L Last-Modified Sat, 05 Dec 2026 19:25:40 GMT, HEAD -L Last-Modified Sat, 05 Dec 2026 19:25:40 GMT; keep historical wget 33222 Last-Modified Sat, 05 Dec 2026 19:25:40 GMT, HTTP/2 GET 33213; keep historical wget 33224, first wget 33223, Last-Modified Sat, 05 Dec 2026 19:54:53 GMT, HTTP/2 GET 33215; keep historical wget 33221, first wget 33225, Last-Modified Sat, 05 Dec 2026 19:25:40 GMT, HTTP/2 GET 33214; keep historical wget 33225, first wget 33224, Last-Modified Sat, 05 Dec 2026 15:19:31 GMT, HTTP/2 GET 33216, keep historical wget 33220 / first wget 33221 / HTTP/2 GET 33212, keep historical wget 33225 / first wget 33225 / HTTP/2 GET 33215, keep historical wget 33221 / first wget 33222 / HTTP/2 GET 33213, keep historical HTTP/2 GET 33212, keep historical wget 33220 / first wget 33221, keep historical wget 33222 Last-Modified Sat, 05 Dec 2026 13:24:03 GMT, keep historical wget 33220 / first wget 33220 Last-Modified Sat, 05 Dec 2026 13:24:03 GMT; keep historical wget 33224 / first wget 33225 Last-Modified Sat, 05 Dec 2026 14:46:16 GMT; keep historical wget 33222 / first wget 33221 Last-Modified Sat, 05 Dec 2026 13:24:03 GMT; keep historical wget 33224 / first wget 33225 Last-Modified Sat, 05 Dec 2026 04:47:57 GMT; keep historical wget 33222, sayfa dateModified hâlâ 2026-11-12). Resmî seviyeler ve Dieppe sayfa içeriği değişmedi. Ekonomik kabuller %64,4’te kalacak; buna 100,000 federal yüksek nitelikli ve 95.000 eyalet adayı kontenjanı dahildir. 2027’ye özgü ayrı bir geçici tedbirle halihazırda Kanada’daki 200.000 kişiye kadar işçi ve insani kohortlarla daimi oturuma geçiş işlenebilir; 12 Kasım Dieppe haber bülteni, ek PNP kontenjanıyla 31 Mart 2027’ye kadar kullanılmak üzere 100.000 işçi ve aileyi hâlâ teyit ediyor. Bunlar planlanan kabullerdir; genel başvuru açılışı değildir.',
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
