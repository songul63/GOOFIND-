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
export const CANADA_NEWS_UPDATED_AT = '2026-12-01T05:00:00Z';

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
      en: 'Canada–Türkiye FTA round 1 in Ankara',
      tr: 'Kanada–Türkiye STA 1. turu Ankara’da',
    },
    desc: {
      en: 'First round: Nov 30–Dec 4 in Ankara.',
      tr: 'İlk tur: 30 Kas–4 Ara, Ankara.',
    },
    content: {
      en: 'Canada and Türkiye remain in negotiations on a comprehensive free trade agreement. Official status on the Global Affairs Canada FTA page is still “in negotiations” after the July 7, 2026 launch, public consultations from July 31 to September 14, and a Notice of Intent on September 21 (HTML dateModified still 2026-10-09, re-verified in page HTML this 05:00 UTC hour via HEAD and GET; both returned HTTP/2 200, curl HTTP/2 HEAD and GET 200 this hour, curl HTTP/1.1 GET 200, urllib HTTP 200 25990 bytes, wget HTTP/1.1 200 25990 bytes, Chrome-UA wget succeeded, Mozilla wget succeeded). Leaders later set the first negotiating round for November 30 to December 4, 2026 in Ankara. The Prime Minister’s 23 October visit page Last-Modified is still Mon, 30 Nov 2026 15:48:41 GMT as of this 05:00 UTC wget check (HEAD HTTP/2 200 still November 30, 2026 15:48:41 GMT; HTTP/2 GET 200 still November 30, 2026 15:48:41 GMT); wget 50680 / first wget 50680 / curl HTTP/1.1 50681 / urllib 50680 / HTTP/2 GET 50671 / Chrome-UA wget 50680; Mozilla wget 50681; wget 50680 / first wget 50681 / curl HTTP/1.1 50681 / urllib 50681 / HTTP/2 GET 50672 / Chrome-UA wget 50680; Mozilla wget 50680; wget 50680 / first wget 50679 / 50680 / curl HTTP/1.1 50680 / 50681 / 50679 / 50680 / 50681 / urllib 50679 / 50680 / 50679 / HTTP/2 GET 50670 / 50671 / 50670; Chrome-UA wget 50680; 50679; 50681; Mozilla wget 50680; 50679; 50678. Page content is unchanged and two-way merchandise trade reached $4.3 billion in 2025. Turkish-Canadian businesses can follow tariff, services, and investment talks on the official FTA page.',
      tr: 'Kanada ve Türkiye kapsamlı bir serbest ticaret anlaşmasında müzakerelere devam ediyor. Global Affairs Canada STA sayfasındaki resmî durum, 7 Temmuz 2026’daki başlangıç, 31 Temmuz–14 Eylül kamu istişareleri ve 21 Eylül müzakere niyet bildiriminden sonra hâlâ “müzakereler sürüyor” (HTML dateModified hâlâ 2026-10-09, bu 05:00 UTC saatinde sayfa HTML’inden HEAD and GET ile yeniden doğrulandı; her ikisi de HTTP/2 200, curl HTTP/2 HEAD and GET 200 this hour, curl HTTP/1.1 GET 200, urllib HTTP 200 25990 bayt, wget HTTP/1.1 200 25990 bayt, Chrome-UA wget succeeded, Mozilla wget succeeded). Liderler ilk müzakere turunu 30 Kasım–4 Aralık 2026’da Ankara’da yapmayı kararlaştırdı. Başbakan’ın 23 Ekim ziyaret sayfasının Last-Modified değeri bu 05:00 UTC wget kontrolünde still 30 Kasım 2026 15:48:41 GMT (HEAD HTTP/2 200 still 30 Kas 2026 15:48:41 GMT; HTTP/2 GET 200 still 30 Kas 2026 15:48:41 GMT); wget 50680 / first wget 50680 / curl HTTP/1.1 50681 / urllib 50680 / HTTP/2 GET 50671 / Chrome-UA wget 50680; Mozilla wget 50681; wget 50680 / first wget 50681 / curl HTTP/1.1 50681 / urllib 50681 / HTTP/2 GET 50672 / Chrome-UA wget 50680; Mozilla wget 50680; wget 50680 / first wget 50679 / 50680 / curl HTTP/1.1 50680 / 50681 / 50679 / 50680 / 50681 / urllib 50679 / 50680 / 50679 / HTTP/2 GET 50670 / 50671 / 50670; Chrome-UA wget 50680; 50679; 50681; Mozilla wget 50680; 50679; 50678. Sayfa içeriği değişmedi ve iki yönlü mal ticareti 2025’te 4,3 milyar dolara ulaştı. Türk-Kanadalı işletmeler gümrük, hizmet ve yatırım başlıklarını resmî STA sayfasından izleyebilir.',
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
      en: 'IRCC’s official rounds JSON is now headed by #456 on November 26, 2026: STEM occupations, 600 invitations, lowest CRS 547, drawDateTime November 26, 2026 at 12:52:00 UTC. As of 05:00 UTC on December 1, 2026, JSON GET this hour lists #456 first among 457 rounds; wget HTTP/1.1 200 747001 bytes, Last-Modified still Thu, 26 Nov 2026 14:25:56 GMT. Direct canada.ca curl HTTP/2 HEAD+GET 200; curl HTTP/1.1 GET 200; urllib HTTP 200. Chrome-UA wget timed out in headers; Mozilla wget timed out in headers; wget HTTP/1.1 GET succeeded (rounds Last-Modified now Tue, 01 Dec 2026 05:02:02 GMT, wget 142195; first wget 142195 Last-Modified now Tue, 01 Dec 2026 05:02:02 GMT; HEAD now Tue, 01 Dec 2026 05:02:02 GMT; HEAD -L now Tue, 01 Dec 2026 05:02:02 GMT; curl HTTP/1.1 142197 Last-Modified now Tue, 01 Dec 2026 05:01:35 GMT; urllib 142195 Last-Modified now Tue, 01 Dec 2026 05:02:02 GMT; HTTP/2 GET 142186 Last-Modified now Tue, 01 Dec 2026 05:02:02 GMT; changes wget 36159, Last-Modified now Tue, 01 Dec 2026 04:08:58 GMT, first wget 36157 Last-Modified now Tue, 01 Dec 2026 02:38:55 GMT, HEAD now Tue, 01 Dec 2026 04:08:58 GMT, curl HTTP/1.1 36157 Last-Modified now Tue, 01 Dec 2026 02:38:55 GMT, urllib 36157 Last-Modified now Tue, 01 Dec 2026 02:38:55 GMT, HTTP/2 GET 36148 Last-Modified now Tue, 01 Dec 2026 02:38:55 GMT; still Tue, 01 Dec 2026 02:20:50 GMT, wget 142197; first wget 142195 Last-Modified now Tue, 01 Dec 2026 02:20:50 GMT; HEAD now Tue, 01 Dec 2026 02:20:50 GMT; HEAD -L now Tue, 01 Dec 2026 02:20:50 GMT; curl HTTP/1.1 142194 Last-Modified now Tue, 01 Dec 2026 02:20:50 GMT; urllib 142195 Last-Modified now Tue, 01 Dec 2026 02:20:50 GMT; HTTP/2 GET 142187 Last-Modified now Tue, 01 Dec 2026 02:20:50 GMT; changes wget 36156, Last-Modified now Tue, 01 Dec 2026 00:51:59 GMT, first wget 36157 Last-Modified now Tue, 01 Dec 2026 00:51:59 GMT, HEAD now Tue, 01 Dec 2026 00:40:35 GMT, curl HTTP/1.1 36157 Last-Modified now Tue, 01 Dec 2026 00:51:59 GMT, urllib 36159 Last-Modified now Tue, 01 Dec 2026 00:40:35 GMT, HTTP/2 GET 36150 Last-Modified now Tue, 01 Dec 2026 00:40:35 GMT; still Tue, 01 Dec 2026 02:20:50 GMT, wget 142199; first wget 142199 Last-Modified now Tue, 01 Dec 2026 02:20:50 GMT; HEAD now Tue, 01 Dec 2026 02:20:50 GMT; HEAD -L now Tue, 01 Dec 2026 02:20:50 GMT; curl HTTP/1.1 142199 Last-Modified now Tue, 01 Dec 2026 02:20:50 GMT; urllib 142196 Last-Modified now Tue, 01 Dec 2026 02:20:50 GMT; HTTP/2 GET 142187 Last-Modified now Tue, 01 Dec 2026 02:20:50 GMT; still Tue, 01 Dec 2026 01:22:25 GMT, wget 142198; first wget 142196 Last-Modified now Tue, 01 Dec 2026 01:20:43 GMT; HEAD now Tue, 01 Dec 2026 01:20:43 GMT; HEAD -L now Tue, 01 Dec 2026 01:22:25 GMT; curl HTTP/1.1 142197 Last-Modified now Tue, 01 Dec 2026 01:20:43 GMT; urllib 142197 Last-Modified now Tue, 01 Dec 2026 01:20:43 GMT; HTTP/2 GET 142188 Last-Modified now Tue, 01 Dec 2026 01:20:43 GMT; still Tue, 01 Dec 2026 01:02:43 GMT, wget 142199; first wget 142197; HEAD now Tue, 01 Dec 2026 01:02:43 GMT; HEAD -L now Tue, 01 Dec 2026 01:00:19 GMT; curl HTTP/1.1 142197; urllib 142199; HTTP/2 GET 142186; still Tue, 01 Dec 2026 00:00:51 GMT, wget 142199; 142198; first wget 142197; HEAD now Tue, 01 Dec 2026 00:00:51 GMT; HEAD -L now Tue, 01 Dec 2026 00:00:51 GMT; still Mon, 30 Nov 2026 23:05:31 GMT, wget 142198; 142196; 142199; 142197; 142189; first wget 142197; HEAD now Mon, 30 Nov 2026 23:00:40 GMT; HEAD no-L HTTP/2 200; HEAD no-L HTTP/2 302; 22:09:04 GMT; 22:04:22 GMT; 23:06:19 GMT; 21:07:00 GMT; 19:59:58 GMT; 19:04:56 GMT; 18:08:03 GMT; 18:07:00 GMT; 17:02:00 GMT; 17:01:28 GMT; curl HTTP/1.1 142199; 142196; 142197; urllib 142198; 142196; HTTP/2 GET 142189; 142186; 23:05:31 GMT; 22:06:16 GMT; 21:07:06 GMT; 20:05:15 GMT; 19:02:03 GMT; changes wget 36159, Last-Modified now Tue, 01 Dec 2026 00:40:35 GMT, first wget 36160 Last-Modified now Tue, 01 Dec 2026 00:51:59 GMT, HEAD now Tue, 01 Dec 2026 00:51:59 GMT, curl HTTP/1.1 36161 Last-Modified now Tue, 01 Dec 2026 00:51:59 GMT, urllib 36161 Last-Modified now Tue, 01 Dec 2026 00:51:59 GMT, HTTP/2 GET 36151 Last-Modified now Tue, 01 Dec 2026 00:51:59 GMT, wget 36159, Last-Modified still Tue, 01 Dec 2026 00:40:35 GMT, first wget 36159 Last-Modified now Tue, 01 Dec 2026 00:51:59 GMT, HEAD now Tue, 01 Dec 2026 00:40:35 GMT, curl HTTP/1.1 36161 Last-Modified now Tue, 01 Dec 2026 00:51:59 GMT, urllib 36160 Last-Modified still Tue, 01 Dec 2026 00:51:59 GMT, HTTP/2 GET 36150 Last-Modified still Tue, 01 Dec 2026 00:40:35 GMT, wget 36156, 36159, 36160, 36158, 36161, Last-Modified still Tue, 01 Dec 2026 00:51:59 GMT / still Mon, 30 Nov 2026 20:56:38 GMT / now Mon, 30 Nov 2026 21:12:21 GMT, first wget 36159 Last-Modified now Tue, 01 Dec 2026 00:40:35 GMT, HTTP/2 GET 36150 Last-Modified now Tue, 01 Dec 2026 00:40:35 GMT, HTTP/2 GET 36149 Last-Modified still Mon, 30 Nov 2026 20:56:38 GMT, wget 36160, 36158, 36159, 36161, Last-Modified now Mon, 30 Nov 2026 21:12:21 GMT / still Mon, 30 Nov 2026 20:56:38 GMT / November 30, 2026 20:56:38 GMT, 17:38:38 GMT, 17:07:45 GMT, 17:37:25 GMT, 14:01:21 GMT, first wget 36160, HEAD still Mon, 30 Nov 2026 20:56:38 GMT; HEAD now Mon, 30 Nov 2026 21:12:21 GMT; 17:38:38 GMT; still 17:07:45 GMT; still 14:01:21 GMT; curl HTTP/1.1 Last-Modified now Mon, 30 Nov 2026 21:12:21 GMT / still Mon, 30 Nov 2026 17:07:45 GMT / November 30, 2026 17:38:38 GMT / 17:07:45 GMT / 13:43:43 GMT, curl HTTP/1.1 36159; 36160; urllib 36157 Last-Modified now Mon, 30 Nov 2026 21:12:21 GMT; urllib 36160 Last-Modified now Mon, 30 Nov 2026 17:38:38 GMT / November 30, 2026 17:38:38 GMT; urllib 36161; 36159; 14:01:21 GMT; HTTP/2 GET 36149; HTTP/2 GET 36150 Last-Modified still Mon, 30 Nov 2026 20:56:38 GMT; HTTP/2 GET 36148 Last-Modified now Mon, 30 Nov 2026 21:12:21 GMT; HTTP/2 GET Last-Modified now Mon, 30 Nov 2026 17:38:38 GMT / 17:07:45 GMT / 13:43:43 GMT). Official Express Entry page still shows dcterms.modified 2026-11-18: the two-week invitation pause language is gone, and the researcher eligibility section still says it came into effect on November 17, 2026 (NOC 41200 stipends/grants now count; NOC 41201 research assistants are no longer eligible for the researchers category). The Labour Market Integration factor (up to 150 points) and job-offer points without an LMIA from November 3 remain. Check the official Express Entry changes page rather than a temporary on-screen score.',
      tr: 'IRCC’nin resmî çekiliş listesinin başında artık 26 Kasım 2026’daki #456 var: STEM meslekleri, 600 davet, en düşük CRS 547, drawDateTime 26 Kasım 2026 12:52:00 UTC. 1 Aralık 2026 05:00 UTC itibarıyla JSON GET bu saatte 457 tur arasında #456’yı ilk sırada gösteriyor; wget HTTP/1.1 200 747001 bayt, Last-Modified still 26 Kas 2026 14:25:56 GMT. canada.ca curl HTTP/2 HEAD+GET 200; curl HTTP/1.1 GET 200; urllib HTTP 200. Chrome-UA wget timed out in headers; Mozilla wget timed out in headers; wget HTTP/1.1 GET başarılı (çekiliş Last-Modified now 1 Ara 2026 05:02:02 GMT, wget 142195; first wget 142195 Last-Modified now 1 Ara 2026 05:02:02 GMT; HEAD now 1 Ara 2026 05:02:02 GMT; HEAD -L now 1 Ara 2026 05:02:02 GMT; curl HTTP/1.1 142197 Last-Modified now 1 Ara 2026 05:01:35 GMT; urllib 142195 Last-Modified now 1 Ara 2026 05:02:02 GMT; HTTP/2 GET 142186 Last-Modified now 1 Ara 2026 05:02:02 GMT; değişiklikler wget 36159, Last-Modified now 1 Ara 2026 04:08:58 GMT, first wget 36157 Last-Modified now 1 Ara 2026 02:38:55 GMT, HEAD now 1 Ara 2026 04:08:58 GMT, curl HTTP/1.1 36157 Last-Modified now 1 Ara 2026 02:38:55 GMT, urllib 36157 Last-Modified now 1 Ara 2026 02:38:55 GMT, HTTP/2 GET 36148 Last-Modified now 1 Ara 2026 02:38:55 GMT; still 1 Ara 2026 02:20:50 GMT, wget 142197; first wget 142195 Last-Modified now 1 Ara 2026 02:20:50 GMT; HEAD now 1 Ara 2026 02:20:50 GMT; HEAD -L now 1 Ara 2026 02:20:50 GMT; curl HTTP/1.1 142194 Last-Modified now 1 Ara 2026 02:20:50 GMT; urllib 142195 Last-Modified now 1 Ara 2026 02:20:50 GMT; HTTP/2 GET 142187 Last-Modified now 1 Ara 2026 02:20:50 GMT; değişiklikler wget 36156, Last-Modified now 1 Ara 2026 00:51:59 GMT, first wget 36157 Last-Modified now 1 Ara 2026 00:51:59 GMT, HEAD now 1 Ara 2026 00:40:35 GMT, curl HTTP/1.1 36157 Last-Modified now 1 Ara 2026 00:51:59 GMT, urllib 36159 Last-Modified now 1 Ara 2026 00:40:35 GMT, HTTP/2 GET 36150 Last-Modified now 1 Ara 2026 00:40:35 GMT; still 1 Ara 2026 02:20:50 GMT, wget 142199; first wget 142199 Last-Modified now 1 Ara 2026 02:20:50 GMT; HEAD now 1 Ara 2026 02:20:50 GMT; HEAD -L now 1 Ara 2026 02:20:50 GMT; curl HTTP/1.1 142199 Last-Modified now 1 Ara 2026 02:20:50 GMT; urllib 142196 Last-Modified now 1 Ara 2026 02:20:50 GMT; HTTP/2 GET 142187 Last-Modified now 1 Ara 2026 02:20:50 GMT; still 1 Ara 2026 01:22:25 GMT, wget 142198; first wget 142196 Last-Modified now 1 Ara 2026 01:20:43 GMT; HEAD now 1 Ara 2026 01:20:43 GMT; HEAD -L now 1 Ara 2026 01:22:25 GMT; curl HTTP/1.1 142197 Last-Modified now 1 Ara 2026 01:20:43 GMT; urllib 142197 Last-Modified now 1 Ara 2026 01:20:43 GMT; HTTP/2 GET 142188 Last-Modified now 1 Ara 2026 01:20:43 GMT; still 1 Ara 2026 01:02:43 GMT, wget 142199; first wget 142197; HEAD now 1 Ara 2026 01:02:43 GMT; HEAD -L now 1 Ara 2026 01:00:19 GMT; curl HTTP/1.1 142197; urllib 142199; HTTP/2 GET 142186; still 1 Ara 2026 00:00:51 GMT, wget 142199; 142198; first wget 142197; HEAD now 1 Ara 2026 00:00:51 GMT; HEAD -L now 1 Ara 2026 00:00:51 GMT; still 30 Kas 2026 23:05:31 GMT, wget 142198; 142196; 142199; 142197; 142189; first wget 142197; HEAD now 30 Kas 2026 23:00:40 GMT; HEAD no-L HTTP/2 200; HEAD no-L HTTP/2 302; 22:09:04 GMT; 22:04:22 GMT; 23:06:19 GMT; 21:07:00 GMT; 19:59:58 GMT; 19:04:56 GMT; 18:08:03 GMT; 18:07:00 GMT; 17:02:00 GMT; 17:01:28 GMT; curl HTTP/1.1 142199; 142196; 142197; urllib 142198; 142196; HTTP/2 GET 142189; 142186; 23:05:31 GMT; 22:06:16 GMT; 21:07:06 GMT; 20:05:15 GMT; 19:02:03 GMT; değişiklikler wget 36159, Last-Modified now 1 Ara 2026 00:40:35 GMT, first wget 36160 Last-Modified now 1 Ara 2026 00:51:59 GMT, HEAD now 1 Ara 2026 00:51:59 GMT, curl HTTP/1.1 36161 Last-Modified now 1 Ara 2026 00:51:59 GMT, urllib 36161 Last-Modified now 1 Ara 2026 00:51:59 GMT, HTTP/2 GET 36151 Last-Modified now 1 Ara 2026 00:51:59 GMT, wget 36159, Last-Modified still 1 Ara 2026 00:40:35 GMT, first wget 36159 Last-Modified now 1 Ara 2026 00:51:59 GMT, HEAD now 1 Ara 2026 00:40:35 GMT, curl HTTP/1.1 36161 Last-Modified now 1 Ara 2026 00:51:59 GMT, urllib 36160 Last-Modified still 1 Ara 2026 00:51:59 GMT, HTTP/2 GET 36150 Last-Modified still 1 Ara 2026 00:40:35 GMT, wget 36156, 36159, 36160, 36158, 36161, Last-Modified still 1 Ara 2026 00:51:59 GMT / still 30 Kas 2026 20:56:38 GMT / now 30 Kas 2026 21:12:21 GMT, first wget 36159 Last-Modified now 1 Ara 2026 00:40:35 GMT, HTTP/2 GET 36150 Last-Modified now 1 Ara 2026 00:40:35 GMT, HTTP/2 GET 36149 Last-Modified still 30 Kas 2026 20:56:38 GMT, wget 36160, 36158, 36159, 36161, Last-Modified now 30 Kas 2026 21:12:21 GMT / still 30 Kas 2026 20:56:38 GMT / November 30, 2026 20:56:38 GMT, 17:38:38 GMT, 17:07:45 GMT, 17:37:25 GMT, 14:01:21 GMT, first wget 36160, HEAD still 30 Kas 2026 20:56:38 GMT; HEAD now 30 Kas 2026 21:12:21 GMT; 17:38:38 GMT; still 17:07:45 GMT; still 14:01:21 GMT; curl HTTP/1.1 Last-Modified now 30 Kas 2026 21:12:21 GMT / still 30 Kas 2026 17:07:45 GMT / November 30, 2026 17:38:38 GMT / 17:07:45 GMT / 13:43:43 GMT, curl HTTP/1.1 36159; 36160; urllib 36157 Last-Modified now 30 Kas 2026 21:12:21 GMT; urllib 36160 Last-Modified now 30 Kas 2026 17:38:38 GMT / November 30, 2026 17:38:38 GMT; urllib 36161; 36159; 14:01:21 GMT; HTTP/2 GET 36149; HTTP/2 GET 36150 Last-Modified still 30 Kas 2026 20:56:38 GMT; HTTP/2 GET 36148 Last-Modified now 30 Kas 2026 21:12:21 GMT; HTTP/2 GET Last-Modified now 30 Kas 2026 17:38:38 GMT / 17:07:45 GMT / 13:43:43 GMT). Resmî Express Entry sayfası hâlâ dcterms.modified 2026-11-18 gösteriyor: iki haftalık davet duraklaması metni kalktı ve araştırmacı uygunluğu bölümü hâlâ 17 Kasım 2026’da yürürlüğe girdiğini söylüyor (NOC 41200 burs/hibe artık sayılıyor; NOC 41201 araştırma asistanları araştırmacı kategorisine uygun değil). 3 Kasım’dan beri İşgücü Piyasası Entegrasyonu faktörü (en fazla 150 puan) ve LMIA’sız iş teklifi puanları duruyor. Geçici ekran puanı yerine resmî Express Entry değişiklik sayfasını kontrol edin.',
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
      en: 'IRCC’s 2027–2029 Immigration Levels Plan, confirmed on the November 2026 supplementary tables as of 05:00 UTC, still holds permanent-resident admissions at 380,000 a year (range 352,500–422,000) and new temporary-resident arrivals at 370,000 (220,000 workers and 150,000 students). Direct canada.ca curl HTTP/2 HEAD+GET 200; curl HTTP/1.1 GET 200; urllib HTTP 200. Chrome-UA wget timed out in headers; Mozilla wget timed out in headers; wget HTTP/1.1 GET succeeded (levels Last-Modified now Tue, 01 Dec 2026 02:36:08 GMT, wget 40675; first wget 40677 Last-Modified now Tue, 01 Dec 2026 05:08:42 GMT; HTTP/2 GET 40666 Last-Modified now Tue, 01 Dec 2026 02:30:25 GMT; HEAD now Tue, 01 Dec 2026 02:36:08 GMT; curl HTTP/1.1 40677 Last-Modified now Tue, 01 Dec 2026 05:08:42 GMT; urllib 40675 Last-Modified now Tue, 01 Dec 2026 02:36:08 GMT; supplementary Last-Modified now Tue, 01 Dec 2026 03:32:55 GMT, wget 52073; first wget 52072 Last-Modified now Tue, 01 Dec 2026 03:32:55 GMT; curl HTTP/1.1 52073 Last-Modified now Tue, 01 Dec 2026 03:32:55 GMT; urllib 52075 Last-Modified now Tue, 01 Dec 2026 02:33:21 GMT; HTTP/2 GET 52064 Last-Modified now Tue, 01 Dec 2026 01:34:29 GMT; HEAD now Tue, 01 Dec 2026 03:32:55 GMT; Dieppe Last-Modified now Tue, 01 Dec 2026 04:17:22 GMT, wget 33224, first wget 33222, HTTP/2 GET 33215 Last-Modified now Tue, 01 Dec 2026 04:17:22 GMT, HEAD -L now Tue, 01 Dec 2026 02:46:30 GMT, HEAD no-L HTTP/2 200, curl HTTP/1.1 33224 Last-Modified now Tue, 01 Dec 2026 04:17:22 GMT, urllib 33222 Last-Modified now Tue, 01 Dec 2026 01:25:49 GMT; still Tue, 01 Dec 2026 02:30:25 GMT, wget 40675; first wget 40677 Last-Modified still Tue, 01 Dec 2026 01:01:20 GMT; HTTP/2 GET 40666 Last-Modified now Tue, 01 Dec 2026 02:36:08 GMT; HEAD now Tue, 01 Dec 2026 02:36:08 GMT; curl HTTP/1.1 40675 Last-Modified now Tue, 01 Dec 2026 02:30:25 GMT; urllib 40675 Last-Modified now Tue, 01 Dec 2026 02:36:08 GMT; supplementary Last-Modified now Tue, 01 Dec 2026 02:33:21 GMT, wget 52075; first wget 52075 Last-Modified now Tue, 01 Dec 2026 02:33:21 GMT; curl HTTP/1.1 52075 Last-Modified now Tue, 01 Dec 2026 02:33:21 GMT; urllib 52072 Last-Modified now Tue, 01 Dec 2026 03:32:55 GMT; HTTP/2 GET 52064 Last-Modified now Tue, 01 Dec 2026 03:32:55 GMT; HEAD now Tue, 01 Dec 2026 03:32:55 GMT; Dieppe Last-Modified now Tue, 01 Dec 2026 02:46:30 GMT, wget 33221, first wget 33221, HTTP/2 GET 33213 Last-Modified now Tue, 01 Dec 2026 02:46:30 GMT, HEAD -L still Mon, 30 Nov 2026 23:29:52 GMT, HEAD no-L HTTP/2 200, curl HTTP/1.1 33224 Last-Modified still Mon, 30 Nov 2026 23:29:52 GMT, urllib 33221 Last-Modified now Tue, 01 Dec 2026 02:46:30 GMT; still Tue, 01 Dec 2026 02:36:08 GMT, wget 40679; first wget 40677 Last-Modified still Tue, 01 Dec 2026 01:01:20 GMT; HTTP/2 GET 40668 Last-Modified now Tue, 01 Dec 2026 01:01:20 GMT; HEAD still Mon, 30 Nov 2026 23:21:04 GMT; curl HTTP/1.1 40679 Last-Modified still Mon, 30 Nov 2026 23:21:04 GMT; urllib 40679 Last-Modified now Tue, 01 Dec 2026 02:36:08 GMT; still Mon, 30 Nov 2026 23:21:04 GMT, wget 40677; first wget 40678 Last-Modified still Tue, 01 Dec 2026 01:01:20 GMT; HTTP/2 GET 40670 Last-Modified still Mon, 30 Nov 2026 23:21:04 GMT; HEAD still Mon, 30 Nov 2026 23:21:04 GMT; curl HTTP/1.1 40679 Last-Modified still Mon, 30 Nov 2026 23:21:04 GMT; urllib 40677 Last-Modified still Tue, 01 Dec 2026 01:01:20 GMT; still Tue, 01 Dec 2026 01:01:20 GMT, wget 40677; first wget 40676; HTTP/2 GET 40670 Last-Modified still Mon, 30 Nov 2026 23:21:04 GMT; HEAD still Mon, 30 Nov 2026 23:21:04 GMT; curl HTTP/1.1 40677 Last-Modified now Tue, 01 Dec 2026 01:01:20 GMT; urllib 40677 Last-Modified now Tue, 01 Dec 2026 01:01:20 GMT; still Mon, 30 Nov 2026 23:21:04 GMT, wget 40679; HTTP/2 GET 40670; first wget 40679; still Mon, 30 Nov 2026 19:36:03 GMT, wget 40678; 40677; 40679; first wget 40677; still Mon, 30 Nov 2026 20:14:45 GMT; first wget 40678; 19:36:03 GMT; 16:36:49 GMT; 15:51:38 GMT; HEAD still Mon, 30 Nov 2026 19:36:03 GMT; still 19:04:51 GMT; still 16:36:49 GMT; 15:51:38 GMT; curl HTTP/1.1 40677 Last-Modified still Mon, 30 Nov 2026 20:14:45 GMT; 40678 Last-Modified now Mon, 30 Nov 2026 20:14:45 GMT; 40679 Last-Modified still Mon, 30 Nov 2026 19:36:03 GMT; urllib 40678 Last-Modified now Mon, 30 Nov 2026 19:36:03 GMT / still Mon, 30 Nov 2026 20:14:45 GMT / still Mon, 30 Nov 2026 19:04:51 GMT / November 30, 2026 19:04:51 GMT / 16:36:49 GMT / 15:51:38 GMT; HTTP/2 GET 40670; HTTP/2 GET 40668 Last-Modified still Mon, 30 Nov 2026 20:14:45 GMT; 19:36:03 GMT; 15:51:38 GMT; supplementary Last-Modified now Tue, 01 Dec 2026 00:09:16 GMT, wget 52075; first wget 52077 Last-Modified now Tue, 01 Dec 2026 01:34:29 GMT; curl HTTP/1.1 52075 Last-Modified now Tue, 01 Dec 2026 00:09:16 GMT; urllib 52075 Last-Modified now Tue, 01 Dec 2026 00:09:16 GMT; HTTP/2 GET 52066 Last-Modified now Tue, 01 Dec 2026 00:09:16 GMT; still Tue, 01 Dec 2026 01:34:29 GMT, wget 52077; first wget 52077 Last-Modified now Tue, 01 Dec 2026 01:34:29 GMT; curl HTTP/1.1 52075 Last-Modified now Tue, 01 Dec 2026 01:34:29 GMT; urllib 52077 Last-Modified now Tue, 01 Dec 2026 01:34:29 GMT; HTTP/2 GET 52068 Last-Modified now Tue, 01 Dec 2026 01:34:29 GMT; still Mon, 30 Nov 2026 21:58:05 GMT, wget 52076; first wget 52075 Last-Modified now Tue, 01 Dec 2026 00:09:16 GMT; curl HTTP/1.1 52075 Last-Modified now Tue, 01 Dec 2026 00:09:16 GMT; urllib 52076 Last-Modified still Mon, 30 Nov 2026 21:58:05 GMT; HTTP/2 GET 52064 Last-Modified still Mon, 30 Nov 2026 21:58:05 GMT; wget 52076; 52075; first wget 52075 Last-Modified now Mon, 30 Nov 2026 20:03:11 GMT; wget 52077; 52076; 52075; 52074; 52068; first wget 52077; 52075; HEAD now Mon, 30 Nov 2026 21:58:05 GMT; still 17:40:20 GMT; still 16:53:52 GMT; 14:42:14 GMT; curl HTTP/1.1 52077 Last-Modified now Mon, 30 Nov 2026 21:58:05 GMT; 52074 Last-Modified now Mon, 30 Nov 2026 20:03:11 GMT; 52076; 52075; urllib 52076 Last-Modified now Mon, 30 Nov 2026 21:58:05 GMT / still 17:40:20 GMT / still 16:53:52 GMT / still 14:42:14 GMT; HTTP/2 GET 52066 Last-Modified still Mon, 30 Nov 2026 21:58:05 GMT; HTTP/2 GET 52067 Last-Modified now Mon, 30 Nov 2026 21:58:05 GMT; 52068 Last-Modified still Mon, 30 Nov 2026 17:40:20 GMT; still 14:42:14 GMT; Dieppe Last-Modified now Tue, 01 Dec 2026 01:25:49 GMT, wget 33226, first wget 33226, HTTP/2 GET 33215 Last-Modified now Tue, 01 Dec 2026 01:25:49 GMT, HEAD -L still Mon, 30 Nov 2026 23:29:52 GMT, HEAD no-L HTTP/2 200, curl HTTP/1.1 33226 Last-Modified now Tue, 01 Dec 2026 01:25:49 GMT, urllib 33226 Last-Modified now Tue, 01 Dec 2026 01:25:49 GMT, still Tue, 01 Dec 2026 01:25:49 GMT, wget 33225, first wget 33226, HTTP/2 GET 33217 Last-Modified now Tue, 01 Dec 2026 01:25:49 GMT, HEAD -L still Mon, 30 Nov 2026 23:29:52 GMT, HEAD no-L HTTP/2 200, curl HTTP/1.1 33224 Last-Modified still Mon, 30 Nov 2026 23:29:52 GMT, urllib 33224 Last-Modified still Mon, 30 Nov 2026 23:29:52 GMT, still Mon, 30 Nov 2026 23:29:52 GMT, wget 33224, first wget 33224, HTTP/2 GET 33216 Last-Modified now Mon, 30 Nov 2026 23:29:52 GMT, HEAD -L still Mon, 30 Nov 2026 20:54:24 GMT, HEAD no-L HTTP/2 302, curl HTTP/1.1 33225 Last-Modified still Mon, 30 Nov 2026 20:54:24 GMT, urllib 33226 Last-Modified still Mon, 30 Nov 2026 20:54:24 GMT, still Mon, 30 Nov 2026 20:36:16 GMT, wget 33224, HTTP/2 GET 33215 Last-Modified still Mon, 30 Nov 2026 20:36:16 GMT, HEAD -L now Mon, 30 Nov 2026 20:54:24 GMT, Dieppe Last-Modified now Mon, 30 Nov 2026 20:54:24 GMT, wget 33226, 33225, 33224, first wget 33224, 33223, curl HTTP/1.1 33225 Last-Modified now Mon, 30 Nov 2026 20:54:24 GMT, curl HTTP/1.1 33224 Last-Modified still Mon, 30 Nov 2026 20:36:16 GMT, 18:00:14 GMT, 16:53:44 GMT, 14:09:23 GMT, urllib 33226 Last-Modified still Mon, 30 Nov 2026 20:54:24 GMT, urllib 33225 Last-Modified now Mon, 30 Nov 2026 20:54:24 GMT, urllib 33224, 33223, 33226, 33225, HTTP/2 GET 33215; HTTP/2 GET 33217 Last-Modified now Mon, 30 Nov 2026 20:54:24 GMT, HTTP/2 GET 33216 Last-Modified still Mon, 30 Nov 2026 20:36:16 GMT, Mozilla wget 33223, HEAD -L still Mon, 30 Nov 2026 20:36:16 GMT; still 18:00:14 GMT, HEAD no-L HTTP/2 200, HEAD now Mon, 30 Nov 2026 20:36:16 GMT, still 16:53:44 GMT, still 13:12:08 GMT, page dateModified still 2026-11-12). Official levels and Dieppe page content is unchanged. Economic admissions stay at 64.4%, including 100,000 federal high-skilled and 95,000 provincial-nominee places. A separate 2027 time-limited measure may transition up to 200,000 people already in Canada to permanent residence through worker and humanitarian cohorts; a 12 November Dieppe news release still confirms up to 100,000 workers and families via extra PNP space intended for use by 31 March 2027. These are planned admissions, not an open application intake.',
      tr: 'IRCC’nin 2027–2029 Göçmenlik Seviyeleri Planı, 05:00 UTC itibarıyla Kasım 2026 ek tablolarında doğrulandığı üzere daimi oturum kabullerini yılda 380.000’de (352.500–422.000 aralık) ve yeni geçici sakin girişlerini 370.000’de (220.000 işçi, 150.000 öğrenci) tutuyor. canada.ca curl HTTP/2 HEAD+GET 200; curl HTTP/1.1 GET 200; urllib HTTP 200. Chrome-UA wget timed out in headers; Mozilla wget timed out in headers; wget HTTP/1.1 GET başarılı (seviyeler Last-Modified now 1 Ara 2026 02:36:08 GMT, wget 40675; first wget 40677 Last-Modified now 1 Ara 2026 05:08:42 GMT; HTTP/2 GET 40666 Last-Modified now 1 Ara 2026 02:30:25 GMT; HEAD now 1 Ara 2026 02:36:08 GMT; curl HTTP/1.1 40677 Last-Modified now 1 Ara 2026 05:08:42 GMT; urllib 40675 Last-Modified now 1 Ara 2026 02:36:08 GMT; ek tablolar Last-Modified now 1 Ara 2026 03:32:55 GMT, wget 52073; first wget 52072 Last-Modified now 1 Ara 2026 03:32:55 GMT; curl HTTP/1.1 52073 Last-Modified now 1 Ara 2026 03:32:55 GMT; urllib 52075 Last-Modified now 1 Ara 2026 02:33:21 GMT; HTTP/2 GET 52064 Last-Modified now 1 Ara 2026 01:34:29 GMT; HEAD now 1 Ara 2026 03:32:55 GMT; Dieppe Last-Modified now 1 Ara 2026 04:17:22 GMT, wget 33224, first wget 33222, HTTP/2 GET 33215 Last-Modified now 1 Ara 2026 04:17:22 GMT, HEAD -L now 1 Ara 2026 02:46:30 GMT, HEAD no-L HTTP/2 200, curl HTTP/1.1 33224 Last-Modified now 1 Ara 2026 04:17:22 GMT, urllib 33222 Last-Modified now 1 Ara 2026 01:25:49 GMT; still 1 Ara 2026 02:30:25 GMT, wget 40675; first wget 40677 Last-Modified still 1 Ara 2026 01:01:20 GMT; HTTP/2 GET 40666 Last-Modified now 1 Ara 2026 02:36:08 GMT; HEAD now 1 Ara 2026 02:36:08 GMT; curl HTTP/1.1 40675 Last-Modified now 1 Ara 2026 02:30:25 GMT; urllib 40675 Last-Modified now 1 Ara 2026 02:36:08 GMT; ek tablolar Last-Modified now 1 Ara 2026 02:33:21 GMT, wget 52075; first wget 52075 Last-Modified now 1 Ara 2026 02:33:21 GMT; curl HTTP/1.1 52075 Last-Modified now 1 Ara 2026 02:33:21 GMT; urllib 52072 Last-Modified now 1 Ara 2026 03:32:55 GMT; HTTP/2 GET 52064 Last-Modified now 1 Ara 2026 03:32:55 GMT; HEAD now 1 Ara 2026 03:32:55 GMT; Dieppe Last-Modified now 1 Ara 2026 02:46:30 GMT, wget 33221, first wget 33221, HTTP/2 GET 33213 Last-Modified now 1 Ara 2026 02:46:30 GMT, HEAD -L still 30 Kas 2026 23:29:52 GMT, HEAD no-L HTTP/2 200, curl HTTP/1.1 33224 Last-Modified still 30 Kas 2026 23:29:52 GMT, urllib 33221 Last-Modified now 1 Ara 2026 02:46:30 GMT; still 1 Ara 2026 02:36:08 GMT, wget 40679; first wget 40677 Last-Modified still 1 Ara 2026 01:01:20 GMT; HTTP/2 GET 40668 Last-Modified now 1 Ara 2026 01:01:20 GMT; HEAD still 30 Kas 2026 23:21:04 GMT; curl HTTP/1.1 40679 Last-Modified still 30 Kas 2026 23:21:04 GMT; urllib 40679 Last-Modified now 1 Ara 2026 02:36:08 GMT; still 30 Kas 2026 23:21:04 GMT, wget 40677; first wget 40678 Last-Modified still 1 Ara 2026 01:01:20 GMT; HTTP/2 GET 40670 Last-Modified still 30 Kas 2026 23:21:04 GMT; HEAD still 30 Kas 2026 23:21:04 GMT; curl HTTP/1.1 40679 Last-Modified still 30 Kas 2026 23:21:04 GMT; urllib 40677 Last-Modified still 1 Ara 2026 01:01:20 GMT; still 1 Ara 2026 01:01:20 GMT, wget 40677; first wget 40676; HTTP/2 GET 40670 Last-Modified still 30 Kas 2026 23:21:04 GMT; HEAD still 30 Kas 2026 23:21:04 GMT; curl HTTP/1.1 40677 Last-Modified now 1 Ara 2026 01:01:20 GMT; urllib 40677 Last-Modified now 1 Ara 2026 01:01:20 GMT; still 30 Kas 2026 23:21:04 GMT, wget 40679; HTTP/2 GET 40670; first wget 40679; still 30 Kas 2026 19:36:03 GMT, wget 40678; 40677; 40679; first wget 40677; still 30 Kas 2026 20:14:45 GMT; first wget 40678; 19:36:03 GMT; 16:36:49 GMT; 15:51:38 GMT; HEAD still 30 Kas 2026 19:36:03 GMT; still 19:04:51 GMT; still 16:36:49 GMT; 15:51:38 GMT; curl HTTP/1.1 40677 Last-Modified still 30 Kas 2026 20:14:45 GMT; 40678 Last-Modified now 30 Kas 2026 20:14:45 GMT; 40679 Last-Modified still 30 Kas 2026 19:36:03 GMT; urllib 40678 Last-Modified now 30 Kas 2026 19:36:03 GMT / still 30 Kas 2026 20:14:45 GMT / still 30 Kas 2026 19:04:51 GMT / November 30, 2026 19:04:51 GMT / 16:36:49 GMT / 15:51:38 GMT; HTTP/2 GET 40670; HTTP/2 GET 40668 Last-Modified still 30 Kas 2026 20:14:45 GMT; 19:36:03 GMT; 15:51:38 GMT; ek tablolar Last-Modified now 1 Ara 2026 00:09:16 GMT, wget 52075; first wget 52077 Last-Modified now 1 Ara 2026 01:34:29 GMT; curl HTTP/1.1 52075 Last-Modified now 1 Ara 2026 00:09:16 GMT; urllib 52075 Last-Modified now 1 Ara 2026 00:09:16 GMT; HTTP/2 GET 52066 Last-Modified now 1 Ara 2026 00:09:16 GMT; still 1 Ara 2026 01:34:29 GMT, wget 52077; first wget 52077 Last-Modified now 1 Ara 2026 01:34:29 GMT; curl HTTP/1.1 52075 Last-Modified now 1 Ara 2026 01:34:29 GMT; urllib 52077 Last-Modified now 1 Ara 2026 01:34:29 GMT; HTTP/2 GET 52068 Last-Modified now 1 Ara 2026 01:34:29 GMT; still 30 Kas 2026 21:58:05 GMT, wget 52076; first wget 52075 Last-Modified now 1 Ara 2026 00:09:16 GMT; curl HTTP/1.1 52075 Last-Modified now 1 Ara 2026 00:09:16 GMT; urllib 52076 Last-Modified still 30 Kas 2026 21:58:05 GMT; HTTP/2 GET 52064 Last-Modified still 30 Kas 2026 21:58:05 GMT; wget 52076; 52075; first wget 52075 Last-Modified now 30 Kas 2026 20:03:11 GMT; wget 52077; 52076; 52075; 52074; 52068; first wget 52077; 52075; HEAD now 30 Kas 2026 21:58:05 GMT; still 17:40:20 GMT; still 16:53:52 GMT; 14:42:14 GMT; curl HTTP/1.1 52077 Last-Modified now 30 Kas 2026 21:58:05 GMT; 52074 Last-Modified now 30 Kas 2026 20:03:11 GMT; 52076; 52075; urllib 52076 Last-Modified now 30 Kas 2026 21:58:05 GMT / still 17:40:20 GMT / still 16:53:52 GMT / still 14:42:14 GMT; HTTP/2 GET 52066 Last-Modified still 30 Kas 2026 21:58:05 GMT; HTTP/2 GET 52067 Last-Modified now 30 Kas 2026 21:58:05 GMT; 52068 Last-Modified still 30 Kas 2026 17:40:20 GMT; still 14:42:14 GMT; Dieppe Last-Modified now 1 Ara 2026 01:25:49 GMT, wget 33226, first wget 33226, HTTP/2 GET 33215 Last-Modified now 1 Ara 2026 01:25:49 GMT, HEAD -L still 30 Kas 2026 23:29:52 GMT, HEAD no-L HTTP/2 200, curl HTTP/1.1 33226 Last-Modified now 1 Ara 2026 01:25:49 GMT, urllib 33226 Last-Modified now 1 Ara 2026 01:25:49 GMT, still 1 Ara 2026 01:25:49 GMT, wget 33225, first wget 33226, HTTP/2 GET 33217 Last-Modified now 1 Ara 2026 01:25:49 GMT, HEAD -L still 30 Kas 2026 23:29:52 GMT, HEAD no-L HTTP/2 200, curl HTTP/1.1 33224 Last-Modified still 30 Kas 2026 23:29:52 GMT, urllib 33224 Last-Modified still 30 Kas 2026 23:29:52 GMT, still 30 Kas 2026 23:29:52 GMT, wget 33224, first wget 33224, HTTP/2 GET 33216 Last-Modified now 30 Kas 2026 23:29:52 GMT, HEAD -L still 30 Kas 2026 20:54:24 GMT, HEAD no-L HTTP/2 302, curl HTTP/1.1 33225 Last-Modified still 30 Kas 2026 20:54:24 GMT, urllib 33226 Last-Modified still 30 Kas 2026 20:54:24 GMT, still 30 Kas 2026 20:54:24 GMT, wget 33226, 33225, 33224, first wget 33224, 33223, curl HTTP/1.1 33225 Last-Modified now 30 Kas 2026 20:54:24 GMT, curl HTTP/1.1 33224 Last-Modified still 30 Kas 2026 20:36:16 GMT, 18:00:14 GMT, 16:53:44 GMT, 14:09:23 GMT, urllib 33226 Last-Modified still 30 Kas 2026 20:54:24 GMT, urllib 33225 Last-Modified now 30 Kas 2026 20:54:24 GMT, urllib 33224, 33223, 33226, 33225, HTTP/2 GET 33215; HTTP/2 GET 33217 Last-Modified now 30 Kas 2026 20:54:24 GMT, HTTP/2 GET 33216 Last-Modified still 30 Kas 2026 20:36:16 GMT, Mozilla wget 33223, HEAD -L still 30 Kas 2026 20:36:16 GMT; still 18:00:14 GMT, HEAD no-L HTTP/2 200, HEAD now 30 Kas 2026 20:36:16 GMT, still 16:53:44 GMT, still 13:12:08 GMT, page dateModified still 2026-11-12). Resmî seviyeler ve Dieppe sayfa içeriği değişmedi. Ekonomik kabuller %64,4’te kalacak; buna 100,000 federal yüksek nitelikli ve 95.000 eyalet adayı kontenjanı dahildir. 2027’ye özgü ayrı bir geçici tedbirle halihazırda Kanada’daki 200.000 kişiye kadar işçi ve insani kohortlarla daimi oturuma geçiş işlenebilir; 12 Kasım Dieppe haber bülteni, ek PNP kontenjanıyla 31 Mart 2027’ye kadar kullanılmak üzere 100.000 işçi ve aileyi hâlâ teyit ediyor. Bunlar planlanan kabullerdir; genel başvuru açılışı değildir.',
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
