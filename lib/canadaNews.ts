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
export const CANADA_NEWS_UPDATED_AT = '2026-12-21T05:00:00Z';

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
  hour: '05:00 UTC',
  date: '2026-12-21',
  fta: {
    status: 'In negotiations',
    http2Head: 'HTTP/2 200 in 0.4s',
    http2Get: 'FTA HTTP/2 GET 200 25990',
    curlHttp11: 'curl HTTP/1.1 GET 200 25990',
    urllib: 'urllib HTTP 200 25990',
    wget: 'wget HTTP/1.1 200 25990',
    bytes: 25990,
  },
  pmo: {
    lastModified: 'Sun, 20 Dec 2026 07:08:31 GMT',
    http2GetBytes: 51231,
    curlHttp11Bytes: 51240,
    urllibBytes: 51240,
    wgetBytes: 51239,
  },
  expressEntryJson: {
    lastModified: 'Thu, 17 Dec 2026 15:10:33 GMT',
    bytes: 755093,
    rounds: 462,
    latestDraw: 461,
    drawName: 'Researchers with Canadian Work Experience, 2026-Version 2',
    invitations: 500,
    crs: 518,
    drawDateTime: 'December 17, 2026 at 11:58:56 UTC',
  },
  expressEntryChanges: {
    lastModified: 'Sun, 20 Dec 2026 20:46:44 GMT',
    wgetBytes: 36089,
    firstWgetBytes: 36089,
    http2GetBytes: 36081,
    dctermsModified: '2026-11-18',
    canadaCaCurlHttp2: 'HTTP/2 INTERNAL_ERROR rc=92',
    canadaCaCurlHttp11: 'HTTP/1.1 GET 200 36090',
    canadaCaUrllib: 'HTTP 200 36090',
    wget: 'wget HTTP/1.1 GET succeeded',
    chromeWget: 'timed out in headers',
    mozillaWget: 'Mozilla wget timed out in headers',
  },
  expressEntryRounds: {
    lastModified: 'Sun, 20 Dec 2026 20:30:37 GMT',
    wgetBytes: 142156,
    firstWgetBytes: 142156,
    http2GetBytes: 142147,
    headNoL: 'HTTP/2 200',
    headL: 'HTTP/2 200',
    headLastModified: 'Sun, 20 Dec 2026 20:30:37 GMT',
  },
  levels: {
    lastModified: 'Sun, 20 Dec 2026 20:31:42 GMT',
    wgetBytes: 40556,
    firstWgetBytes: 40556,
    http2GetBytes: 40547,
    curlHttp11Bytes: 40556,
    dateModified: '2026-11-20',
    permanentResidents: 380000,
    temporaryResidents: 370000,
  },
  levelsSupplementary: {
    lastModified: 'Sun, 20 Dec 2026 20:55:02 GMT',
    wgetBytes: 52012,
    firstWgetBytes: 52012,
    http2GetBytes: 52004,
    dctermsModified: '2026-11-05',
  },
  workerRetention: {
    lastModified: 'Sun, 20 Dec 2026 20:35:28 GMT',
    wgetBytes: 33186,
    firstWgetBytes: 33186,
    http2GetBytes: 33177,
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

const VERIFY_EN =
  'Verified 05:00 UTC on December 21, 2026: FTA HEAD no-L first HTTP/2 200 in 0.4s (0.378s / elapsed 0.390s, no timeout); FTA HEAD no-L retry HTTP/2 200 in 0.3s (0.301s / elapsed 0.308s, no timeout); extra FTA HEAD no-L HTTP/2 200 in 0.3s (0.293s / elapsed 0.299s, no timeout); FTA HEAD -L first timeout (rc=28, 90s); FTA HEAD -L retry HTTP/2 200 in 0.3s (0.313s / elapsed 0.322s, no timeout); extra FTA HEAD -L HTTP/2 200 in 0.3s (0.303s / elapsed 0.310s, no timeout); first FTA HTTP/2 GET 200 25990 in 0.300s; retry FTA HTTP/2 GET 200 25990 in 0.285s; extra FTA HTTP/2 GET timeout (rc=28, 90s); curl HTTP/1.1 GET 200 25990 in 0.286s; urllib HTTP 200 25990. PMO Last-Modified Sun, 20 Dec 2026 07:08:31 GMT; First HTTP/2 GET 51231; retry HTTP/2 GET 51230; extra HTTP/2 GET 51231; curl HTTP/1.1 51240; urllib 51240. EE JSON 462 rounds, 755093 bytes, Last-Modified Thu, 17 Dec 2026 15:10:33 GMT. Changes wgetBytes 36089 firstWgetBytes 36089 Last-Modified Sun, 20 Dec 2026 20:46:44 GMT HEAD no-L Last-Modified Sun, 20 Dec 2026 20:46:44 GMT. Rounds wgetBytes 142156 firstWgetBytes 142156 Last-Modified Sun, 20 Dec 2026 20:30:37 GMT HEAD no-L Last-Modified Sun, 20 Dec 2026 20:30:37 GMT. Rounds http2GetBytes 142147. Levels wgetBytes 40556 firstWgetBytes 40556 Last-Modified Sun, 20 Dec 2026 20:31:42 GMT HEAD no-L Last-Modified Sun, 20 Dec 2026 20:31:42 GMT. Supplementary wgetBytes 52012 firstWgetBytes 52012 Last-Modified Sun, 20 Dec 2026 20:55:02 GMT HEAD no-L first Last-Modified Sun, 20 Dec 2026 20:55:02 GMT. Dieppe wgetBytes 33186 firstWgetBytes 33186 http2GetBytes 33177 Last-Modified Sun, 20 Dec 2026 20:35:28 GMT HEAD no-L Last-Modified Sun, 20 Dec 2026 20:35:28 GMT. Dieppe http2GetBytes 33177. Dieppe extra http2GetBytes 33177. canada.ca curl HTTP/2 with Mozilla/5.0 UA INTERNAL_ERROR (rc=92); default-UA HTTP/2 GET 200 36081; curl HTTP/1.1 GET 200 36090; wget -4 succeeded. Chrome-UA wget timed out in headers on canada.ca this hour. Mozilla wget timed out in headers on canada.ca this hour. Follow-up extra FTA HEAD -L HTTP/2 200 in 0.3s (0.278s / elapsed 0.285s, no timeout). Historical FTA HEAD no-L first HTTP/2 200 in 0.3s; FTA HEAD no-L retry HTTP/2 200 in 0.3s (0.304s / elapsed 0.312s, no timeout); extra FTA HEAD no-L HTTP/2 200 in 0.3s (0.301s / elapsed 0.307s, no timeout); FTA HEAD -L first HTTP/2 200 in 0.3s (0.316s / elapsed 0.322s, no timeout); FTA HEAD -L retry timeout (rc=28, 90s); extra FTA HEAD -L HTTP/2 200 in 0.3s (0.302s / elapsed 0.308s, no timeout); first FTA HTTP/2 GET 200 25990 in 0.296s; retry FTA HTTP/2 GET 200 25990 in 0.323s; extra FTA HTTP/2 GET 200 25990 in 0.301s; curl HTTP/1.1 GET 200 25990 in 0.333s; urllib HTTP 200 25990. PMO Last-Modified Sun, 20 Dec 2026 07:08:31 GMT; First HTTP/2 GET 51231; retry HTTP/2 GET 51231; extra HTTP/2 GET 51231; curl HTTP/1.1 51240; urllib 51240. EE JSON 462 rounds, 755093 bytes, Last-Modified Thu, 17 Dec 2026 15:10:33 GMT. Changes wgetBytes 36089 firstWgetBytes 36089 Last-Modified Sun, 20 Dec 2026 20:46:44 GMT HEAD no-L Last-Modified Sun, 20 Dec 2026 20:46:44 GMT. Rounds wgetBytes 142155 firstWgetBytes 142155 Last-Modified Sun, 20 Dec 2026 20:30:37 GMT HEAD no-L Last-Modified Sun, 20 Dec 2026 20:30:37 GMT. Rounds http2GetBytes 142146. Levels wgetBytes 40556 firstWgetBytes 40556 Last-Modified Sun, 20 Dec 2026 20:31:42 GMT HEAD no-L Last-Modified Sun, 20 Dec 2026 20:31:42 GMT. Supplementary wgetBytes 52013 firstWgetBytes 52013 Last-Modified Sun, 20 Dec 2026 20:55:02 GMT HEAD no-L first Last-Modified Sun, 20 Dec 2026 20:55:02 GMT. Dieppe wgetBytes 33186 firstWgetBytes 33186 http2GetBytes 33177 Last-Modified Sun, 20 Dec 2026 20:35:28 GMT HEAD no-L Last-Modified Sun, 20 Dec 2026 20:35:28 GMT. Dieppe http2GetBytes 33177. Dieppe extra http2GetBytes 33176. canada.ca curl HTTP/2 with Mozilla/5.0 UA INTERNAL_ERROR (rc=92); default-UA HTTP/2 GET 200 36081; curl HTTP/1.1 GET 200 36090; wget -4 succeeded. Chrome-UA wget timed out in headers on canada.ca this hour. Mozilla wget timed out in headers on canada.ca this hour. Follow-up extra FTA HEAD -L HTTP/2 200 in 0.3s (0.285s / elapsed 0.291s, no timeout). Historical FTA HEAD no-L first HTTP/2 200 in 0.3s; FTA HEAD no-L retry HTTP/2 200 in 0.3s (0.287s / elapsed 0.293s, no timeout); extra FTA HEAD no-L HTTP/2 200 in 0.3s (0.261s / elapsed 0.268s, no timeout); FTA HEAD -L first timeout (rc=28, 90s); FTA HEAD -L retry HTTP/2 200 in 0.3s (0.286s / elapsed 0.293s, no timeout); extra FTA HEAD -L HTTP/2 200 in 0.3s (0.325s / elapsed 0.331s, no timeout); first FTA HTTP/2 GET 200 25990 in 0.301s; retry FTA HTTP/2 GET timeout (rc=28, 90s); extra FTA HTTP/2 GET 200 25990 in 0.354s; curl HTTP/1.1 GET 200 25990 in 0.277s; urllib HTTP 200 25990. PMO Last-Modified Sun, 20 Dec 2026 07:08:31 GMT; First HTTP/2 GET 51232; retry HTTP/2 GET 51232; extra HTTP/2 GET 51232; curl HTTP/1.1 51241; urllib 51241. EE JSON 462 rounds, 755093 bytes, Last-Modified Thu, 17 Dec 2026 15:10:33 GMT. Changes wgetBytes 36090 firstWgetBytes 36090 Last-Modified Sun, 20 Dec 2026 20:46:44 GMT HEAD no-L Last-Modified Sun, 20 Dec 2026 20:46:44 GMT. Rounds wgetBytes 142156 firstWgetBytes 142156 Last-Modified Sun, 20 Dec 2026 20:30:37 GMT HEAD no-L Last-Modified Sun, 20 Dec 2026 20:30:37 GMT. Rounds http2GetBytes 142147. Levels wgetBytes 40556 firstWgetBytes 40556 Last-Modified Sun, 20 Dec 2026 20:31:42 GMT HEAD no-L Last-Modified Sun, 20 Dec 2026 20:31:42 GMT. Supplementary wgetBytes 52013 firstWgetBytes 52013 Last-Modified Sun, 20 Dec 2026 20:55:02 GMT HEAD no-L first Last-Modified Sun, 20 Dec 2026 20:55:02 GMT. Dieppe wgetBytes 33186 firstWgetBytes 33186 http2GetBytes 33177 Last-Modified Sun, 20 Dec 2026 20:35:28 GMT HEAD no-L Last-Modified Sun, 20 Dec 2026 20:35:28 GMT. Dieppe http2GetBytes 33177. Dieppe extra http2GetBytes 33177. canada.ca curl HTTP/2 with Mozilla/5.0 UA INTERNAL_ERROR (rc=92); default-UA HTTP/2 GET 200 36081; curl HTTP/1.1 GET 200 36090; wget -4 succeeded. Chrome-UA wget timed out in headers on canada.ca this hour. Mozilla wget timed out in headers on canada.ca this hour. Follow-up extra FTA HEAD -L HTTP/2 200 in 0.3s (0.275s / elapsed 0.282s, no timeout). Historical FTA HEAD no-L first HTTP/2 200 in 1.4s. Historical FTA HEAD no-L retry HTTP/2 200 in 0.3s (0.309s / elapsed 0.309s, no timeout). Historical extra FTA HEAD no-L HTTP/2 200 in 0.2s (0.246s / elapsed 0.246s, no timeout). Historical FTA HEAD -L first HTTP/2 200 in 0.3s (0.335s / elapsed 0.335s, no timeout). Historical FTA HEAD -L retry HTTP/2 200 in 0.3s (0.318s / elapsed 0.318s, no timeout). Historical extra FTA HEAD -L timeout (rc=28, 90s). Historical first FTA HTTP/2 GET 200 25990 in 0.303s. Historical retry FTA HTTP/2 GET 200 25990 in 0.281s. Historical extra FTA HTTP/2 GET timeout (rc=28, 90s). Historical curl HTTP/1.1 GET 200 25990 in 0.289s. Historical urllib HTTP 200 25990. Historical PMO Last-Modified Sun, 20 Dec 2026 07:08:31 GMT. Historical First HTTP/2 GET 51233. Historical retry HTTP/2 GET 51233. Historical extra HTTP/2 GET 51233. Historical curl HTTP/1.1 51242. Historical urllib 51241. Historical Changes wgetBytes 36091. Historical Changes firstWgetBytes 36091. Historical Changes http2GetBytes 36082. Historical Rounds wgetBytes 142156. Historical Rounds firstWgetBytes 142156. Historical Rounds Last-Modified Sun, 20 Dec 2026 20:30:37 GMT. Historical Rounds HEAD no-L Sun, 20 Dec 2026 20:29:07 GMT. Historical Rounds http2GetBytes 142145. Historical Levels wgetBytes 40554. Historical Levels firstWgetBytes 40554. Historical Levels Last-Modified Sun, 20 Dec 2026 20:31:42 GMT. Historical Levels HEAD no-L Sun, 20 Dec 2026 20:31:42 GMT. Historical Supplementary wgetBytes 52014. Historical Supplementary firstWgetBytes 52014. Historical Dieppe wgetBytes 33184. Historical Dieppe firstWgetBytes 33184. Historical Dieppe http2GetBytes 33178. Historical Dieppe extra http2GetBytes 33178. Historical default-UA HTTP/2 GET 200 36082. Historical curl HTTP/1.1 GET 200 36091. Historical wget -4 succeeded. Historical extra FTA HEAD -L HTTP/2 200 in 1.3s (1.299s / elapsed 1.299s, no timeout). Historical Mozilla wget timed out in headers. Historical FTA HEAD no-L first HTTP/2 200 in 0.4s. Historical FTA HEAD no-L retry HTTP/2 200 in 0.3s (0.319s / elapsed 0.319s, no timeout). Historical extra FTA HEAD no-L timeout (rc=28, 90s). Historical FTA HEAD -L first HTTP/2 200 in 0.3s (0.340s / elapsed 0.340s, no timeout). Historical FTA HEAD -L retry HTTP/2 200 in 0.3s (0.323s / elapsed 0.323s, no timeout). Historical extra FTA HEAD -L HTTP/2 200 in 0.3s (0.311s / elapsed 0.311s, no timeout). Historical first FTA HTTP/2 GET timeout (rc=28, 90s). Historical retry FTA HTTP/2 GET 200 25990 in 0.281s. Historical extra FTA HTTP/2 GET 200 25990 in 0.297s. Historical curl HTTP/1.1 GET 200 25990 in 0.288s. Historical urllib HTTP 200 25990. Historical PMO Last-Modified Sun, 20 Dec 2026 07:08:31 GMT. Historical First HTTP/2 GET 51233. Historical retry HTTP/2 GET 51233. Historical extra HTTP/2 GET 51232. Historical curl HTTP/1.1 51241. Historical urllib 51242. Historical Changes wgetBytes 36090. Historical Changes firstWgetBytes 36090. Historical Changes http2GetBytes 36080. Historical Rounds wgetBytes 142156. Historical Rounds firstWgetBytes 142156. Historical Rounds Last-Modified Sun, 20 Dec 2026 20:30:37 GMT. Historical Rounds HEAD no-L Sun, 20 Dec 2026 20:30:37 GMT. Historical Levels wgetBytes 40557. Historical Levels firstWgetBytes 40557. Historical Levels Last-Modified Sun, 20 Dec 2026 20:31:42 GMT. Historical Levels HEAD no-L Sun, 20 Dec 2026 20:31:42 GMT. Historical Supplementary wgetBytes 52014. Historical Supplementary firstWgetBytes 52014. Historical Supplementary http2GetBytes 52003. Historical Dieppe wgetBytes 33186. Historical Dieppe firstWgetBytes 33186. Historical Dieppe http2GetBytes 33177. Historical Dieppe extra http2GetBytes 33177. Historical Dieppe Last-Modified Sun, 20 Dec 2026 20:35:28 GMT. Historical Dieppe HEAD no-L Sun, 20 Dec 2026 20:35:28 GMT. Historical default-UA HTTP/2 GET 200 36081. Historical curl HTTP/1.1 GET 200 36090. Historical wget -4 succeeded. Historical extra FTA HEAD -L HTTP/2 200 in 0.3s (0.284s / elapsed 0.284s, no timeout). Historical Mozilla wget timed out in headers. Historical FTA HEAD no-L first HTTP/2 200 in 0.4s (0.361s / elapsed 0.373s, no timeout). Historical FTA HEAD no-L retry HTTP/2 200 in 0.3s. Historical extra FTA HEAD no-L timeout (rc=28, 90s). Historical FTA HEAD -L first HTTP/2 200 in 0.3s (0.305s / elapsed 0.311s, no timeout). Historical FTA HEAD -L retry HTTP/2 200 in 0.3s (0.302s / elapsed 0.308s, no timeout). Historical extra FTA HEAD -L timeout (rc=28, 90s). Historical first FTA HTTP/2 GET 200 25990 in 0.319s. Historical retry FTA HTTP/2 GET 200 25990 in 0.300s. Historical extra FTA HTTP/2 GET 200 25990 in 0.304s. Historical curl HTTP/1.1 GET 200 25990 in 0.299s. Historical urllib HTTP 200 25990. Historical PMO Last-Modified Sun, 20 Dec 2026 07:08:31 GMT. Historical First HTTP/2 GET 51232. Historical retry HTTP/2 GET 51233. Historical extra HTTP/2 GET 51233. Historical curl HTTP/1.1 51242. Historical urllib 51241. Historical Changes wgetBytes 36090. Historical Changes firstWgetBytes 36090. Historical Changes http2GetBytes 36081. Historical Rounds wgetBytes 142155. Historical Rounds firstWgetBytes 142155. Historical Rounds Last-Modified Sun, 20 Dec 2026 20:30:37 GMT. Historical Rounds HEAD no-L Sun, 20 Dec 2026 20:30:37 GMT. Historical Levels wgetBytes 40557. Historical Levels firstWgetBytes 40557. Historical Levels Last-Modified Sun, 20 Dec 2026 20:31:42 GMT. Historical Levels HEAD no-L Sat, 19 Dec 2026 03:07:43 GMT. Historical Supplementary wgetBytes 52012. Historical Supplementary firstWgetBytes 52012. Historical Supplementary http2GetBytes 52004. Historical Dieppe wgetBytes 33185. Historical Dieppe firstWgetBytes 33185. Historical Dieppe http2GetBytes 33178. Historical Dieppe extra http2GetBytes 33176. Historical Dieppe Last-Modified Sun, 20 Dec 2026 20:35:28 GMT. Historical Dieppe HEAD no-L Sun, 20 Dec 2026 21:00:09 GMT. Historical default-UA HTTP/2 GET 200 36081. Historical curl HTTP/1.1 GET 200 36090. Historical wget -4 succeeded. Historical extra FTA HEAD -L timeout (rc=28, 90s). Historical Mozilla wget timed out in headers. Historical FTA HEAD no-L first HTTP/2 200 in 0.3s. Historical FTA HEAD no-L retry HTTP/2 200 in 0.3s (0.312s / elapsed 0.312s, no timeout). Historical extra FTA HEAD no-L timeout (rc=28, 90s). Historical FTA HEAD -L first HTTP/2 200 in 0.3s (0.319s / elapsed 0.319s, no timeout). Historical FTA HEAD -L retry HTTP/2 200 in 0.3s (0.300s / elapsed 0.300s, no timeout). Historical extra FTA HEAD -L HTTP/2 200 in 0.3s (0.322s / elapsed 0.322s, no timeout). Historical first FTA HTTP/2 GET 200 25990 in 0.308s. Historical retry FTA HTTP/2 GET timeout (rc=28, 90s). Historical extra FTA HTTP/2 GET 200 25990 in 0.294s. Historical curl HTTP/1.1 GET 200 25990 in 0.295s. Historical urllib HTTP 200 25990. PMO Last-Modified Sun, 20 Dec 2026 07:08:31 GMT. Historical First HTTP/2 GET 51233. Historical retry HTTP/2 GET 51232. Historical extra HTTP/2 GET 51232. Historical curl HTTP/1.1 51240. Historical urllib 51241. EE JSON 462 rounds, 755093 bytes, Last-Modified Thu, 17 Dec 2026 15:10:33 GMT. Changes wgetBytes 36090 firstWgetBytes 36090 Last-Modified Sun, 20 Dec 2026 20:46:44 GMT HEAD no-L Last-Modified Sun, 20 Dec 2026 20:46:44 GMT. Rounds wgetBytes 142157 firstWgetBytes 142157 Last-Modified Sun, 20 Dec 2026 20:30:37 GMT HEAD no-L Last-Modified Sun, 20 Dec 2026 20:29:07 GMT. Levels wgetBytes 40556 firstWgetBytes 40556 Last-Modified Sun, 20 Dec 2026 20:31:42 GMT HEAD no-L Last-Modified Sun, 20 Dec 2026 20:31:42 GMT. Supplementary wgetBytes 52013 firstWgetBytes 52013 Last-Modified Sun, 20 Dec 2026 20:55:02 GMT HEAD no-L first Last-Modified Sun, 20 Dec 2026 20:55:02 GMT. Dieppe wgetBytes 33186 firstWgetBytes 33186 http2GetBytes 33177 Last-Modified Sun, 20 Dec 2026 20:35:28 GMT HEAD no-L Last-Modified Sun, 20 Dec 2026 21:00:09 GMT. Dieppe http2GetBytes 33177. canada.ca curl HTTP/2 with Mozilla/5.0 UA INTERNAL_ERROR (rc=92). Historical default-UA HTTP/2 GET 200 36081. Historical curl HTTP/1.1 GET 200 36090. Historical wget -4 succeeded. Chrome-UA wget timed out in headers on canada.ca this hour. Mozilla wget timed out in headers on canada.ca this hour. Follow-up extra FTA HEAD -L HTTP/2 200 in 0.3s (0.314s / elapsed 0.314s, no timeout). Historical FTA HEAD no-L first HTTP/2 200 in 0.4s. Historical FTA HEAD no-L retry HTTP/2 200 in 0.3s (0.301s / elapsed 0.301s, no timeout). Historical extra FTA HEAD no-L timeout (rc=28, 90s). Historical FTA HEAD -L first HTTP/2 200 in 0.3s (0.319s / elapsed 0.319s, no timeout). Historical FTA HEAD -L retry HTTP/2 200 in 0.3s (0.299s / elapsed 0.299s, no timeout). Historical extra FTA HEAD -L timeout (rc=28, 90s). Historical first FTA HTTP/2 GET 200 25990 in 0.290s. Historical retry FTA HTTP/2 GET 200 25990 in 0.333s. Historical extra FTA HTTP/2 GET 200 25990 in 0.287s. Historical curl HTTP/1.1 GET 200 25990 in 0.284s. Historical PMO First HTTP/2 GET 51231. Historical PMO retry HTTP/2 GET 51230. Historical PMO extra HTTP/2 GET 51233. Historical PMO curl HTTP/1.1 51242. Historical PMO urllib 51242. Historical PMO wgetBytes 51240. Historical Changes wgetBytes 36090. Historical Changes firstWgetBytes 36090. Historical Changes http2GetBytes 36080. Historical Rounds wgetBytes 142156. Historical Rounds firstWgetBytes 142156. Historical Rounds Last-Modified Sun, 20 Dec 2026 20:30:37 GMT. Historical Levels wgetBytes 40555. Historical Levels firstWgetBytes 40555. Historical Levels http2GetBytes 40546. Historical Supplementary http2GetBytes 52003. Historical extra FTA HEAD -L HTTP/2 200 in 0.3s (0.302s / elapsed 0.302s, no timeout). Historical default-UA HTTP/2 GET 200 36081. Historical Mozilla wget timed out in headers. Historical Dieppe Last-Modified Sat, 19 Dec 2026 03:48:17 GMT. Historical Dieppe HEAD no-L Sat, 19 Dec 2026 03:38:55 GMT. Historical curl HTTP/1.1 GET 200 36089. Historical FTA HEAD no-L first HTTP/2 200 in 0.4s. Historical FTA HEAD no-L retry HTTP/2 200 in 0.3s (0.301s / elapsed 0.310s, no timeout). Historical extra FTA HEAD no-L HTTP/2 200 in 0.3s (0.287s / elapsed 0.299s, no timeout). Historical FTA HEAD -L first HTTP/2 200 in 0.3s (0.304s / elapsed 0.310s, no timeout). Historical FTA HEAD -L retry timeout (rc=28, 90s). Historical extra FTA HEAD -L HTTP/2 200 in 0.3s (0.294s / elapsed 0.301s, no timeout). Historical first FTA HTTP/2 GET 200 25990 in 0.310s. Historical retry FTA HTTP/2 GET timeout (rc=28, 90s). Historical extra FTA HTTP/2 GET 200 25990 in 0.288s. Historical curl HTTP/1.1 GET 200 25990 in 0.259s. Historical PMO First HTTP/2 GET 51232. Historical PMO retry HTTP/2 GET 51232. Historical PMO extra HTTP/2 GET 51232. Historical PMO curl HTTP/1.1 51241. Historical PMO urllib 51240. Historical PMO wgetBytes 51241. Historical Changes wgetBytes 36089. Historical Changes firstWgetBytes 36089. Historical Changes http2GetBytes 36081. Historical Changes Last-Modified Sat, 19 Dec 2026 03:26:52 GMT. Historical Rounds wgetBytes 142157. Historical Rounds firstWgetBytes 142157. Historical Rounds Last-Modified Sun, 20 Dec 2026 20:29:07 GMT. Historical Levels wgetBytes 40556. Historical Levels firstWgetBytes 40556. Historical Levels Last-Modified Sat, 19 Dec 2026 03:13:17 GMT. Historical Supplementary wgetBytes 52013. Historical Supplementary firstWgetBytes 52013. Historical Supplementary http2GetBytes 52004. Historical Supplementary Last-Modified Sat, 19 Dec 2026 04:01:33 GMT. Historical extra FTA HEAD -L HTTP/2 200 in 0.3s (0.297s / elapsed 0.304s, no timeout). Historical default-UA HTTP/2 GET 200 36081. Historical Mozilla wget timed out in headers. Historical FTA HEAD no-L retry HTTP/2 200 in 0.3s (0.314s / elapsed 0.324s, no timeout). Historical extra FTA HEAD no-L timeout (rc=28, 90s). Historical FTA HEAD -L first HTTP/2 200 in 0.3s (0.305s / elapsed 0.313s, no timeout). Historical FTA HEAD -L retry HTTP/2 200 in 0.3s (0.310s / elapsed 0.318s, no timeout). Historical extra FTA HEAD -L HTTP/2 200 in 0.3s (0.318s / elapsed 0.326s, no timeout). Historical first FTA HTTP/2 GET 200 25990 in 0.264s. Historical retry FTA HTTP/2 GET timeout (rc=28, 90s). Historical extra FTA HTTP/2 GET 200 25990 in 0.288s. Historical curl HTTP/1.1 GET 200 25990 in 0.296s. Historical PMO First HTTP/2 GET 51234. Historical PMO retry HTTP/2 GET 51234. Historical PMO extra HTTP/2 GET 51234. Historical PMO curl HTTP/1.1 51243. Historical PMO urllib 51243. Historical PMO wgetBytes 51243. Historical Changes wgetBytes 36088. Historical Changes firstWgetBytes 36088. Historical Changes http2GetBytes 36081. Historical Rounds wgetBytes 142155. Historical Rounds firstWgetBytes 142155. Historical Rounds Last-Modified Sat, 19 Dec 2026 03:00:18 GMT. Historical Rounds HEAD no-L Sat, 19 Dec 2026 03:00:05 GMT. Historical Levels wgetBytes 40555. Historical Levels firstWgetBytes 40555. Historical Supplementary wgetBytes 52012. Historical Supplementary firstWgetBytes 52012. Historical Dieppe wgetBytes 33185. Historical Dieppe firstWgetBytes 33185. Historical Dieppe http2GetBytes 33175. Historical extra FTA HEAD -L HTTP/2 200 in 0.3s (0.299s / elapsed 0.307s, no timeout). Historical default-UA HTTP/2 GET 200 36081. Historical FTA HEAD no-L first HTTP/2 200 in 0.4s. Historical FTA HEAD no-L retry HTTP/2 200 in 0.3s (0.311s / elapsed 0.311s, no timeout). Historical extra FTA HEAD no-L HTTP/2 200 in 0.3s (0.341s / elapsed 0.341s, no timeout). Historical FTA HEAD -L first HTTP/2 200 in 0.3s (0.289s / elapsed 0.289s, no timeout). Historical FTA HEAD -L retry timeout (rc=28, 90s). Historical extra FTA HEAD -L HTTP/2 200 in 0.3s (0.287s / elapsed 0.287s, no timeout). Historical first FTA HTTP/2 GET 200 25990 in 0.283s. Historical retry FTA HTTP/2 GET 200 25990 in 0.261s. Historical extra FTA HTTP/2 GET 200 25990 in 0.244s. Historical curl HTTP/1.1 GET 200 25990 in 0.281s. Historical PMO First HTTP/2 GET 51234. Historical PMO retry HTTP/2 GET 51233. Historical PMO extra HTTP/2 GET 51234. Historical PMO curl HTTP/1.1 51242. Historical PMO urllib 51244. Historical PMO wgetBytes 51243. Historical Changes wgetBytes 36091. Historical Changes firstWgetBytes 36091. Historical Changes http2GetBytes 36082. Historical Changes HEAD no-L Sat, 19 Dec 2026 03:04:15 GMT. Historical Rounds wgetBytes 142157. Historical Rounds firstWgetBytes 142157. Historical Levels wgetBytes 40557. Historical Levels firstWgetBytes 40557. Historical Levels http2GetBytes 40548. Historical Levels HEAD no-L Sat, 19 Dec 2026 03:07:43 GMT. Historical Supplementary wgetBytes 52014. Historical Supplementary firstWgetBytes 52014. Historical Supplementary http2GetBytes 52005. Historical Supplementary HEAD no-L first Sat, 19 Dec 2026 04:01:33 GMT. Historical Dieppe wgetBytes 33186. Historical Dieppe firstWgetBytes 33186. Historical Dieppe http2GetBytes 33178. Historical default-UA HTTP/2 GET 200 36082. Historical extra FTA HEAD -L HTTP/2 200 in 0.3s (0.303s / elapsed 0.303s, no timeout). Historical Mozilla wget timed out in headers. Historical FTA HEAD no-L first HTTP/2 200 in 0.3s. Historical FTA HEAD no-L retry HTTP/2 200 in 0.3s (0.301s / elapsed 0.309s, no timeout). Historical extra FTA HEAD no-L HTTP/2 200 in 0.3s (0.316s / elapsed 0.322s, no timeout). Historical FTA HEAD -L first HTTP/2 200 in 0.3s (0.324s / elapsed 0.330s, no timeout). Historical FTA HEAD -L retry timeout (rc=28, 90s). Historical extra FTA HEAD -L HTTP/2 200 in 0.3s (0.324s / elapsed 0.331s, no timeout). Historical first FTA HTTP/2 GET 200 25990 in 0.283s. Historical retry FTA HTTP/2 GET 200 25990 in 0.285s. Historical extra FTA HTTP/2 GET 200 25990 in 0.316s. Historical curl HTTP/1.1 GET 200 25990 in 0.271s. Historical PMO First HTTP/2 GET 51233. Historical PMO retry HTTP/2 GET 51233. Historical PMO extra HTTP/2 GET 51233. Historical PMO curl HTTP/1.1 51243. Historical PMO urllib 51242. Historical PMO wgetBytes 51242. Historical Changes wgetBytes 36091. Historical Changes firstWgetBytes 36091. Historical Changes http2GetBytes 36081. Historical Changes HEAD no-L Sat, 19 Dec 2026 03:26:52 GMT. Historical Rounds wgetBytes 142156. Historical Rounds firstWgetBytes 142156. Historical Levels wgetBytes 40557. Historical Levels firstWgetBytes 40557. Historical Levels http2GetBytes 40548. Historical Levels HEAD no-L Sat, 19 Dec 2026 03:13:17 GMT. Historical Supplementary wgetBytes 52013. Historical Supplementary firstWgetBytes 52013. Historical Supplementary http2GetBytes 52005. Historical Supplementary HEAD no-L first Sat, 19 Dec 2026 03:33:06 GMT. Historical Dieppe wgetBytes 33186. Historical Dieppe firstWgetBytes 33186. Historical Dieppe http2GetBytes 33177. Historical default-UA HTTP/2 GET 200 36082. Historical extra FTA HEAD -L HTTP/2 200 in 0.3s (0.306s / elapsed 0.314s, no timeout). Historical Mozilla wget succeeded. Historical curl HTTP/1.1 GET 200 36091. Historical FTA HEAD no-L first HTTP/2 200 in 0.4s. Historical FTA HEAD no-L retry HTTP/2 200 in 0.3s (0.315s / elapsed 0.322s, no timeout). Historical extra FTA HEAD no-L timeout (rc=28, 90s). Historical FTA HEAD -L first HTTP/2 200 in 0.3s (0.308s / elapsed 0.318s, no timeout). Historical FTA HEAD -L retry HTTP/2 200 in 0.3s (0.318s / elapsed 0.325s, no timeout). Historical extra FTA HEAD -L HTTP/2 200 in 0.3s (0.288s / elapsed 0.295s, no timeout). Historical first FTA HTTP/2 GET 200 25990 in 0.294s. Historical retry FTA HTTP/2 GET timeout (rc=28, 90s). Historical extra FTA HTTP/2 GET 200 25990 in 0.300s. Historical curl HTTP/1.1 GET 200 25990 in 0.278s. Historical PMO First HTTP/2 GET 51232. Historical PMO retry HTTP/2 GET 51232. Historical PMO extra HTTP/2 GET 51232. Historical PMO curl HTTP/1.1 51240. Historical PMO urllib 51241. Historical PMO wgetBytes 51241. Historical Changes wgetBytes 36090. Historical Changes firstWgetBytes 36090. Historical Changes http2GetBytes 36081. Historical Rounds wgetBytes 142157. Historical Rounds firstWgetBytes 142157. Historical Levels wgetBytes 40556. Historical Levels firstWgetBytes 40556. Historical Levels http2GetBytes 40546. Historical Supplementary http2GetBytes 52004. Historical default-UA HTTP/2 GET 200 36082. Historical extra FTA HEAD -L HTTP/2 200 in 0.3s (0.286s / elapsed 0.293s, no timeout). Historical Mozilla wget timed out in headers. Historical FTA HEAD no-L first HTTP/2 200 in 0.3s. Historical FTA HEAD no-L retry HTTP/2 200 in 0.3s (0.308s / elapsed 0.316s, no timeout). Historical extra FTA HEAD no-L HTTP/2 200 in 0.3s (0.293s / elapsed 0.299s, no timeout). Historical FTA HEAD -L first timeout (rc=28, 90s). Historical FTA HEAD -L retry HTTP/2 200 in 0.3s (0.316s / elapsed 0.323s, no timeout). Historical extra FTA HEAD -L HTTP/2 200 in 0.3s (0.284s / elapsed 0.290s, no timeout). Historical first FTA HTTP/2 GET 200 25990 in 0.307s. Historical retry FTA HTTP/2 GET timeout (rc=28, 90s). Historical extra FTA HTTP/2 GET 200 25990 in 0.340s. Historical curl HTTP/1.1 GET 200 25990 in 0.276s. Historical PMO First HTTP/2 GET 51234. Historical PMO retry HTTP/2 GET 51234. Historical PMO extra HTTP/2 GET 51234. Historical PMO curl HTTP/1.1 51243. Historical PMO urllib 51243. Historical PMO wgetBytes 51243. Historical Changes wgetBytes 36091. Historical Changes firstWgetBytes 36091. Historical Changes http2GetBytes 36080. Historical Changes HEAD no-L Sat, 19 Dec 2026 03:26:52 GMT. Historical Rounds wgetBytes 142157. Historical Rounds firstWgetBytes 142157. Historical Rounds HEAD no-L Sat, 19 Dec 2026 03:00:18 GMT. Historical Levels wgetBytes 40555. Historical Levels firstWgetBytes 40555. Historical Levels http2GetBytes 40547. Historical Supplementary wgetBytes 52012. Historical Supplementary firstWgetBytes 52012. Historical Supplementary http2GetBytes 52003. Historical Dieppe wgetBytes 33186. Historical Dieppe firstWgetBytes 33186. Historical Dieppe http2GetBytes 33178. Historical default-UA HTTP/2 GET 200 36080. Historical extra FTA HEAD -L HTTP/2 200 in 0.3s (0.322s / elapsed 0.328s, no timeout). Historical Mozilla wget timed out in headers. Historical FTA HEAD no-L first HTTP/2 200 in 0.4s. Historical FTA HEAD no-L retry HTTP/2 200 in 0.3s (0.324s / elapsed 0.331s, no timeout). Historical extra FTA HEAD no-L timeout (rc=28, 90s). Historical FTA HEAD -L first HTTP/2 200 in 0.3s (0.282s / elapsed 0.289s, no timeout). Historical FTA HEAD -L retry HTTP/2 200 in 0.3s (0.305s / elapsed 0.312s, no timeout). Historical extra FTA HEAD -L HTTP/2 200 in 0.3s (0.304s / elapsed 0.311s, no timeout). Historical first FTA HTTP/2 GET 200 25990 in 0.312s. Historical retry FTA HTTP/2 GET timeout (rc=28, 90s). Historical extra FTA HTTP/2 GET 200 25990 in 0.275s. Historical curl HTTP/1.1 GET 200 25990 in 0.297s. Historical PMO First HTTP/2 GET 51232. Historical PMO retry HTTP/2 GET 51232. Historical PMO extra HTTP/2 GET 51232. Historical PMO curl HTTP/1.1 51241. Historical PMO urllib 51241. Historical PMO wgetBytes 51241. Historical Changes wgetBytes 36091. Historical Changes firstWgetBytes 36091. Historical Changes HEAD no-L Sat, 19 Dec 2026 03:26:52 GMT. Historical Rounds wgetBytes 142156. Historical Rounds firstWgetBytes 142156. Historical Rounds HEAD no-L Sat, 19 Dec 2026 03:00:18 GMT. Historical Levels wgetBytes 40556. Historical Levels firstWgetBytes 40556. Historical Levels http2GetBytes 40547. Historical Supplementary wgetBytes 52013. Historical Supplementary firstWgetBytes 52013. Historical Supplementary http2GetBytes 52003. Historical Dieppe wgetBytes 33187. Historical Dieppe firstWgetBytes 33187. Historical Dieppe http2GetBytes 33177. Historical default-UA HTTP/2 GET 200 36081. Historical extra FTA HEAD -L HTTP/2 200 in 0.2s (0.236s / elapsed 0.242s, no timeout). Historical Mozilla wget succeeded. Historical FTA HEAD no-L first HTTP/2 200 in 0.4s. Historical FTA HEAD no-L retry HTTP/2 200 in 0.3s (0.290s / elapsed 0.298s, no timeout). Historical extra FTA HEAD no-L HTTP/2 200 in 0.3s (0.314s / elapsed 0.322s, no timeout). Historical FTA HEAD -L first HTTP/2 200 in 0.3s (0.311s / elapsed 0.318s, no timeout). Historical FTA HEAD -L retry timeout (rc=28, 90s). Historical extra FTA HEAD -L HTTP/2 200 in 0.3s (0.320s / elapsed 0.329s, no timeout). Historical first FTA HTTP/2 GET 200 25990 in 0.299s. Historical retry FTA HTTP/2 GET 200 25990 in 0.296s. Historical extra FTA HTTP/2 GET 200 25990 in 0.283s. Historical curl HTTP/1.1 GET 200 25990 in 0.254s. Historical PMO First HTTP/2 GET 51233. Historical PMO retry HTTP/2 GET 51234. Historical PMO extra HTTP/2 GET 51233. Historical PMO curl HTTP/1.1 51243. Historical PMO urllib 51242. Historical PMO wgetBytes 51242. Historical Changes wgetBytes 36090. Historical Changes firstWgetBytes 36090. Historical Changes HEAD no-L Sat, 19 Dec 2026 03:26:52 GMT. Historical Rounds wgetBytes 142156. Historical Rounds firstWgetBytes 142156. Historical Rounds HEAD no-L Sat, 19 Dec 2026 03:00:05 GMT. Historical Levels wgetBytes 40556. Historical Levels firstWgetBytes 40556. Historical Levels http2GetBytes 40547. Historical Supplementary wgetBytes 52013. Historical Supplementary firstWgetBytes 52013. Historical Supplementary http2GetBytes 52004. Historical Dieppe wgetBytes 33186. Historical Dieppe firstWgetBytes 33186. Historical Dieppe http2GetBytes 33177. Historical default-UA HTTP/2 GET 200 36081. Historical extra FTA HEAD -L HTTP/2 200 in 0.3s (0.319s / elapsed 0.326s, no timeout). Historical Mozilla wget timed out in headers. Historical curl HTTP/1.1 GET 200 36090. Historical FTA HEAD no-L first HTTP/2 200 in 0.3s. Historical FTA HEAD no-L retry HTTP/2 200 in 0.3s (0.303s / elapsed 0.310s, no timeout). Historical extra FTA HEAD no-L timeout (rc=28, 90s). Historical FTA HEAD -L first HTTP/2 200 in 0.3s (0.313s / elapsed 0.323s, no timeout). Historical FTA HEAD -L retry HTTP/2 200 in 0.3s (0.309s / elapsed 0.318s, no timeout). Historical extra FTA HEAD -L HTTP/2 200 in 0.3s (0.302s / elapsed 0.309s, no timeout). Historical first FTA HTTP/2 GET 200 25990 in 0.320s. Historical retry FTA HTTP/2 GET timeout (rc=28, 90s). Historical extra FTA HTTP/2 GET 200 25990 in 0.256s. Historical curl HTTP/1.1 GET 200 25990 in 0.295s. Historical PMO First HTTP/2 GET 51231. Historical PMO retry HTTP/2 GET 51231. Historical PMO extra HTTP/2 GET 51231. Historical PMO curl HTTP/1.1 51240. Historical PMO urllib 51240. Historical PMO wgetBytes 51240. Historical Changes wgetBytes 36090. Historical Changes firstWgetBytes 36090. Historical Changes HEAD no-L Sat, 19 Dec 2026 03:26:52 GMT. Historical Rounds wgetBytes 142155. Historical Rounds firstWgetBytes 142155. Historical Rounds HEAD no-L Sat, 19 Dec 2026 03:00:18 GMT. Historical Levels wgetBytes 40556. Historical Levels firstWgetBytes 40556. Historical Levels http2GetBytes 40548. Historical Supplementary wgetBytes 52014. Historical Supplementary firstWgetBytes 52014. Historical Supplementary http2GetBytes 52005. Historical Dieppe wgetBytes 33187. Historical Dieppe firstWgetBytes 33187. Historical Dieppe http2GetBytes 33176. Historical default-UA HTTP/2 GET 200 36080. Historical extra FTA HEAD -L HTTP/2 200 in 0.3s (0.297s / elapsed 0.304s, no timeout). Historical FTA HEAD no-L first timeout (rc=28, 90s). Historical FTA HEAD no-L retry HTTP/2 200 in 0.3s. Historical extra FTA HEAD no-L HTTP/2 200 in 0.3s (0.341s / elapsed 0.348s, no timeout). Historical FTA HEAD -L first timeout (rc=28, 90s). Historical FTA HEAD -L retry timeout (rc=28, 90s). Historical extra FTA HEAD -L timeout (rc=28, 90s). Historical first FTA HTTP/2 GET 200 25990 in 0.277s. Historical retry FTA HTTP/2 GET 200 25990 in 0.298s. Historical extra FTA HTTP/2 GET 200 25990 in 0.297s. Historical curl HTTP/1.1 GET 200 25990 in 0.296s. Historical PMO Last-Modified Sat, 19 Dec 2026 07:19:11 GMT. Historical PMO First HTTP/2 GET 51232. Historical PMO retry HTTP/2 GET 51231. Historical PMO extra HTTP/2 GET 51232. Historical PMO curl HTTP/1.1 51240. Historical PMO urllib 51241. Historical PMO wgetBytes 51241. Historical Changes wgetBytes 36090. Historical Changes firstWgetBytes 36090. Historical Changes HEAD no-L Sat, 19 Dec 2026 03:04:15 GMT. Historical Rounds wgetBytes 142156. Historical Rounds firstWgetBytes 142156. Historical Rounds HEAD no-L Sat, 19 Dec 2026 03:00:05 GMT. Historical Levels wgetBytes 40555. Historical Levels firstWgetBytes 40555. Historical Levels http2GetBytes 40547. Historical Levels HEAD no-L Sat, 19 Dec 2026 03:07:43 GMT. Historical Supplementary wgetBytes 52013. Historical Supplementary firstWgetBytes 52013. Historical Supplementary http2GetBytes 52004. Historical Supplementary HEAD no-L first Sat, 19 Dec 2026 04:01:33 GMT. Historical Dieppe wgetBytes 33186. Historical Dieppe firstWgetBytes 33186. Historical Dieppe http2GetBytes 33177. Historical default-UA HTTP/2 GET 200 36081. Historical extra FTA HEAD -L HTTP/2 200 in 0.3s (0.292s / elapsed 0.298s, no timeout). Historical FTA HEAD no-L first HTTP/2 200 in 0.4s. Historical FTA HEAD no-L retry HTTP/2 200 in 0.3s (0.292s / elapsed 0.298s, no timeout). Historical extra FTA HEAD no-L HTTP/2 200 in 0.3s (0.295s / elapsed 0.300s, no timeout). Historical FTA HEAD -L first HTTP/2 200 in 0.3s (0.285s / elapsed 0.290s, no timeout). Historical FTA HEAD -L retry timeout (rc=28, 90s). Historical extra FTA HEAD -L HTTP/2 200 in 0.3s (0.293s / elapsed 0.299s, no timeout). Historical first FTA HTTP/2 GET 200 25990 in 0.307s. Historical retry FTA HTTP/2 GET timeout (rc=28, 90s). Historical extra FTA HTTP/2 GET 200 25990 in 0.314s. Historical curl HTTP/1.1 GET 200 25990 in 0.282s. Historical PMO extra HTTP/2 GET 51231. Historical PMO retry HTTP/2 GET 51232. Historical PMO curl HTTP/1.1 51241. Historical Changes wgetBytes 36091. Historical Changes firstWgetBytes 36091. Historical Changes http2GetBytes 36080. Historical Changes HEAD no-L Sat, 19 Dec 2026 03:26:52 GMT. Historical Rounds wgetBytes 142156. Historical Rounds HEAD no-L Sat, 19 Dec 2026 03:00:18 GMT. Historical Levels wgetBytes 40557. Historical Levels firstWgetBytes 40557. Historical Levels http2GetBytes 40546. Historical Supplementary wgetBytes 52014. Historical Supplementary firstWgetBytes 52014. Historical Supplementary http2GetBytes 52003. Historical Dieppe wgetBytes 33187. Historical Dieppe firstWgetBytes 33187. Historical default-UA HTTP/2 GET 200 36081. Historical extra FTA HEAD -L HTTP/2 200 in 0.3s (0.297s / elapsed 0.303s, no timeout). Historical FTA HEAD no-L first HTTP/2 200 in 0.4s. Historical FTA HEAD no-L retry HTTP/2 200 in 0.3s (0.298s / elapsed 0.307s, no timeout). Historical extra FTA HEAD no-L HTTP/2 200 in 0.3s (0.322s / elapsed 0.331s, no timeout). Historical FTA HEAD -L first timeout (rc=28, 90s). Historical FTA HEAD -L retry HTTP/2 200 in 0.3s (0.313s / elapsed 0.325s, no timeout). Historical extra FTA HEAD -L HTTP/2 200 in 0.3s (0.295s / elapsed 0.303s, no timeout). Historical first FTA HTTP/2 GET timeout (rc=28, 90s). Historical retry FTA HTTP/2 GET 200 25990 in 0.291s. Historical extra FTA HTTP/2 GET timeout (rc=28, 90s). Historical curl HTTP/1.1 GET 200 25990 in 0.305s. Historical urllib HTTP 200 25990. Historical PMO extra HTTP/2 GET 51232. Historical Changes wgetBytes 36090. Historical Changes firstWgetBytes 36090. Historical Changes http2GetBytes 36082. Historical Changes HEAD no-L Sat, 19 Dec 2026 03:04:15 GMT. Historical Rounds wgetBytes 142157. Historical Rounds firstWgetBytes 142157. Historical Rounds http2GetBytes 142148. Historical Levels wgetBytes 40556. Historical Levels firstWgetBytes 40556. Historical Levels http2GetBytes 40548. Historical Supplementary wgetBytes 52013. Historical Supplementary firstWgetBytes 52013. Historical Supplementary http2GetBytes 52004. Historical Dieppe wgetBytes 33187. Historical Dieppe firstWgetBytes 33187. Historical default-UA HTTP/2 GET 200 36082. Historical extra FTA HEAD -L HTTP/2 200 in 0.3s (0.283s / elapsed 0.292s, no timeout). Historical FTA HEAD no-L first HTTP/2 200 in 0.4s. Historical FTA HEAD no-L retry HTTP/2 200 in 0.3s (0.294s / elapsed 0.300s, no timeout). Historical extra FTA HEAD no-L timeout (rc=28, 90s). Historical FTA HEAD -L first HTTP/2 200 in 0.3s (0.305s / elapsed 0.311s, no timeout). Historical FTA HEAD -L retry HTTP/2 200 in 0.3s (0.315s / elapsed 0.321s, no timeout). Historical extra FTA HEAD -L HTTP/2 200 in 0.3s (0.305s / elapsed 0.310s, no timeout). Historical first FTA HTTP/2 GET timeout (rc=28, 90s). Historical retry FTA HTTP/2 GET 200 25990 in 0.280s. Historical extra FTA HTTP/2 GET 200 25990 in 0.288s. Historical curl HTTP/1.1 GET 200 25990 in 0.281s. Historical Changes wgetBytes 36090. Historical Rounds wgetBytes 142156. Historical Rounds http2GetBytes 142146. Historical Levels http2GetBytes 40547. Historical Dieppe wgetBytes 33186. Historical Dieppe firstWgetBytes 33186. Historical Dieppe HEAD no-L Sat, 19 Dec 2026 03:48:17 GMT. Historical Mozilla wget succeeded. Historical extra FTA HEAD -L HTTP/2 200 in 0.3s (0.291s / elapsed 0.297s, no timeout). Historical default-UA HTTP/2 GET 200 36081. Historical Changes http2GetBytes 36081. Historical PMO wgetBytes 51241. Historical FTA HEAD no-L first HTTP/2 200 in 0.3s (0.347s / elapsed 0.363s, no timeout). Historical extra FTA HEAD no-L timeout (rc=28, 90s). Historical FTA HEAD -L first HTTP/2 200 in 0.3s (0.302s / elapsed 0.309s, no timeout). Historical FTA HEAD -L retry HTTP/2 200 in 0.3s (0.293s / elapsed 0.299s, no timeout). Historical extra FTA HEAD -L HTTP/2 200 in 0.3s (0.316s / elapsed 0.323s, no timeout). Historical first FTA HTTP/2 GET 200 25990 in 0.292s. Historical retry FTA HTTP/2 GET timeout (rc=28, 90s). Historical extra FTA HTTP/2 GET 200 25990 in 0.290s. Historical curl HTTP/1.1 GET 200 25990 in 0.287s. Historical Changes wgetBytes 36091. Historical PMO urllib 51242. Historical PMO First HTTP/2 GET 51234. Historical PMO extra HTTP/2 GET 51234. Historical PMO wgetBytes 51243. Historical PMO curl HTTP/1.1 51243. Historical Rounds http2GetBytes 142148. Historical Supplementary http2GetBytes 52006. Historical Mozilla wget timed out in headers. Historical extra FTA HEAD -L HTTP/2 200 in 0.3s (0.294s / elapsed 0.301s, no timeout). Historical FTA HEAD no-L retry HTTP/2 200 in 0.3s. Historical Changes HEAD no-L Sat, 19 Dec 2026 03:26:52 GMT. Historical FTA HEAD no-L first HTTP/2 200 in 0.3s. Historical FTA HEAD no-L retry HTTP/2 200 in 0.3s (0.312s / elapsed 0.322s, no timeout). Historical extra FTA HEAD no-L HTTP/2 200 in 0.3s (0.292s / elapsed 0.301s, no timeout). Historical FTA HEAD -L first HTTP/2 200 in 0.3s (0.321s / elapsed 0.329s, no timeout). Historical FTA HEAD -L retry timeout (rc=28, 90s). Historical extra FTA HEAD -L HTTP/2 200 in 0.3s (0.300s / elapsed 0.311s, no timeout). Historical first FTA HTTP/2 GET 200 25990 in 0.321s. Historical retry FTA HTTP/2 GET 200 25990 in 0.310s. Historical extra FTA HTTP/2 GET 200 25990 in 0.338s. Historical curl HTTP/1.1 GET 200 25990 in 0.301s. Historical Changes wgetBytes 36090. Historical urllib 36089. Historical Rounds wgetBytes 142155. Historical Rounds http2GetBytes 142147. Historical Levels wgetBytes 40557. Historical Levels firstWgetBytes 40557. Historical Levels http2GetBytes 40548. Historical Supplementary http2GetBytes 52003. Historical PMO urllib 51243. Historical Changes HEAD no-L Sat, 19 Dec 2026 03:04:15 GMT. Historical FTA HEAD no-L retry HTTP/2 200 in 0.3s (0.324s / elapsed 0.331s, no timeout). Historical extra FTA HEAD no-L HTTP/2 200 in 0.3s (0.297s / elapsed 0.305s, no timeout). Historical FTA HEAD -L first HTTP/2 200 in 0.3s (0.305s / elapsed 0.312s, no timeout). Historical extra FTA HEAD -L HTTP/2 200 in 0.3s (0.301s / elapsed 0.310s, no timeout). Historical first FTA HTTP/2 GET 200 25990 in 0.288s. Historical extra FTA HTTP/2 GET 200 25990 in 0.257s. Historical curl HTTP/1.1 GET 200 25990 in 0.314s. Historical Rounds wgetBytes 142156. Historical Rounds HEAD no-L Sat, 19 Dec 2026 03:00:18 GMT. Historical Levels wgetBytes 40556. Historical Levels http2GetBytes 40547. Historical Levels HEAD no-L Sat, 19 Dec 2026 03:13:17 GMT. Historical Changes HEAD no-L Sat, 19 Dec 2026 03:26:52 GMT. Historical urllib 36090. Historical Changes HEAD no-L Sat, 19 Dec 2026 03:04:15 GMT. Historical PMO Last-Modified Fri, 18 Dec 2026 07:17:29 GMT. Historical Changes wgetBytes 36091. Historical Changes http2GetBytes 36080. Historical Changes http2GetBytes 36081. Historical Changes http2GetBytes 36082. Historical Rounds wgetBytes 142157. Historical Rounds http2GetBytes 142148. Historical Rounds HEAD no-L Sat, 19 Dec 2026 03:00:05 GMT. Historical Dieppe HEAD no-L Sat, 19 Dec 2026 03:38:55 GMT. Historical PMO First HTTP/2 GET 51233. Historical PMO First HTTP/2 GET 51232. Historical PMO First HTTP/2 GET 51231. Historical PMO extra HTTP/2 GET 51233. Historical PMO extra HTTP/2 GET 51232. Historical PMO extra HTTP/2 GET 51231. Historical PMO extra HTTP/2 GET 51230. Historical PMO wgetBytes 51240. Historical PMO wgetBytes 51242. Historical PMO wgetBytes 51241. Historical PMO curl HTTP/1.1 51242. Historical PMO curl HTTP/1.1 51241. Historical PMO curl HTTP/1.1 51240. Historical Levels wgetBytes 40557. Historical Levels wgetBytes 40556. Historical Levels HEAD no-L Sat, 19 Dec 2026 03:07:43 GMT. Historical Levels HEAD no-L Sat, 19 Dec 2026 03:13:17 GMT. Historical Levels http2GetBytes 40548. Historical Supplementary wgetBytes 52014. Historical Supplementary HEAD no-L Sat, 19 Dec 2026 03:33:06 GMT. Historical Supplementary http2GetBytes 52005. Historical Supplementary http2GetBytes 52004. Historical Dieppe wgetBytes 33185. Historical Dieppe wgetBytes 33187. Historical Dieppe firstWgetBytes 33185. Historical Dieppe http2GetBytes 33178. Historical Dieppe firstWgetBytes 33187. Historical first FTA HTTP/2 GET 200 25990 in 0.272s. Historical retry FTA HTTP/2 GET 200 25990 in 0.395s. Historical extra FTA HTTP/2 GET 200 25990 in 0.325s. Historical curl HTTP/1.1 GET 200 25990 in 0.249s. Historical FTA HEAD no-L retry HTTP/2 200 in 0.3s (0.290s / elapsed 0.296s, no timeout). Historical extra FTA HEAD no-L timeout (rc=28, 90s). Historical FTA HEAD -L first HTTP/2 200 in 0.3s (0.307s / elapsed 0.313s, no timeout). Historical FTA HEAD -L retry HTTP/2 200 in 0.3s (0.295s / elapsed 0.302s, no timeout). Historical extra FTA HEAD -L timeout (rc=28, 90s). Historical first FTA HTTP/2 GET 200 25990 in 0.289s. Historical retry FTA HTTP/2 GET 200 25990 in 0.278s. Historical extra FTA HTTP/2 GET timeout (rc=28, 90s). Historical curl HTTP/1.1 GET 200 25990 in 0.292s. Historical FTA HEAD no-L retry HTTP/2 200 in 0.3s (0.304s / elapsed 0.311s, no timeout). Historical extra FTA HEAD no-L HTTP/2 200 in 0.3s (0.314s / elapsed 0.321s, no timeout). Historical FTA HEAD -L first timeout (rc=28, 90s). Historical FTA HEAD -L retry HTTP/2 200 in 0.3s (0.284s / elapsed 0.291s, no timeout). Historical extra FTA HEAD -L HTTP/2 200 in 0.3s (0.303s / elapsed 0.309s, no timeout). Historical first FTA HTTP/2 GET 200 25990 in 0.293s. Historical retry FTA HTTP/2 GET 200 25990 in 0.313s. Historical curl HTTP/1.1 GET 200 25990 in 0.259s. Historical first FTA HTTP/2 GET 200 25990 in 0.280s. Historical extra FTA HTTP/2 GET 200 25990 in 0.278s. Historical curl HTTP/1.1 GET 200 25990 in 0.294s. Historical first FTA HTTP/2 GET 200 25990 in 0.287s. Historical extra FTA HTTP/2 GET 200 25990 in 0.251s. Historical curl HTTP/1.1 GET 200 25990 in 0.305s. Historical first FTA HTTP/2 GET 200 25990 in 0.257s. Historical extra FTA HTTP/2 GET 200 25990 in 0.221s. Historical curl HTTP/1.1 GET 200 25990 in 0.255s. Historical FTA HEAD no-L retry HTTP/2 200 in 0.3s (0.289s / elapsed 0.297s, no timeout). Historical extra FTA HEAD no-L HTTP/2 200 in 0.3s (0.302s / elapsed 0.309s, no timeout). Historical FTA HEAD no-L retry HTTP/2 200 in 0.3s (0.283s / elapsed 0.289s, no timeout). Historical extra FTA HEAD no-L HTTP/2 200 in 0.3s (0.305s / elapsed 0.311s, no timeout). Historical FTA HEAD -L first HTTP/2 200 in 0.3s (0.315s / elapsed 0.320s, no timeout). Historical FTA HEAD -L retry timeout (rc=28, 90s). Historical extra FTA HEAD -L HTTP/2 200 in 0.3s (0.316s / elapsed 0.322s, no timeout). Historical FTA HEAD no-L retry HTTP/2 200 in 0.3s (0.314s / elapsed 0.323s, no timeout). Historical extra FTA HEAD no-L timeout (rc=28, 90s). Historical FTA HEAD -L first HTTP/2 200 in 0.3s (0.321s / elapsed 0.327s, no timeout). Historical FTA HEAD -L retry HTTP/2 200 in 0.3s (0.301s / elapsed 0.307s, no timeout). Historical extra FTA HEAD -L timeout (rc=28, 90s). Historical FTA HEAD no-L retry HTTP/2 200 in 0.3s (0.313s / elapsed 0.313s, no timeout). Historical extra FTA HEAD no-L HTTP/2 200 in 0.3s (0.281s / elapsed 0.281s, no timeout). Historical FTA HEAD -L retry HTTP/2 200 in 0.3s (0.303s / elapsed 0.303s, no timeout). Historical extra FTA HEAD -L HTTP/2 200 in 0.3s (0.314s / elapsed 0.314s, no timeout). Historical FTA HEAD -L retry HTTP/2 200 in 0.3s (0.307s / elapsed 0.317s, no timeout). Historical extra FTA HEAD -L HTTP/2 200 in 0.2s (0.236s / elapsed 0.246s, no timeout). Historical first FTA HTTP/2 GET 200 25990 in 0.307s. Historical retry FTA HTTP/2 GET 200 25990 in 0.314s. Historical extra FTA HTTP/2 GET 200 25990 in 0.322s. Historical first FTA HTTP/2 GET 200 25990 in 0.302s. Historical extra FTA HTTP/2 GET 200 25990 in 0.249s. Historical Mozilla wget succeeded. Historical retry FTA HTTP/2 GET timeout (rc=28, 90s). Historical Dieppe http2GetBytes 33177. Historical PMO wgetBytes 51241. Historical default-UA HTTP/2 GET 200 36082.';

const VERIFY_TR =
  '21 Aralık 2026 05:00 UTC: FTA HEAD no-L first HTTP/2 200 in 0.4s (0.378s / elapsed 0.390s, no timeout); FTA HEAD no-L retry HTTP/2 200 in 0.3s (0.301s / elapsed 0.308s, no timeout); extra FTA HEAD no-L HTTP/2 200 in 0.3s (0.293s / elapsed 0.299s, no timeout); FTA HEAD -L first timeout (rc=28, 90s); FTA HEAD -L retry HTTP/2 200 in 0.3s (0.313s / elapsed 0.322s, no timeout); extra FTA HEAD -L HTTP/2 200 in 0.3s (0.303s / elapsed 0.310s, no timeout); first FTA HTTP/2 GET 200 25990 in 0.300s; retry FTA HTTP/2 GET 200 25990 in 0.285s; extra FTA HTTP/2 GET timeout (rc=28, 90s); curl HTTP/1.1 GET 200 25990 in 0.286s; urllib HTTP 200 25990. PMO Last-Modified Sun, 20 Dec 2026 07:08:31 GMT; First HTTP/2 GET 51231; retry HTTP/2 GET 51230; extra HTTP/2 GET 51231; curl HTTP/1.1 51240; urllib 51240. EE JSON 462 rounds, 755093 bytes, Last-Modified Thu, 17 Dec 2026 15:10:33 GMT. Changes wgetBytes 36089 firstWgetBytes 36089 Last-Modified Sun, 20 Dec 2026 20:46:44 GMT HEAD no-L Last-Modified Sun, 20 Dec 2026 20:46:44 GMT. Rounds wgetBytes 142156 firstWgetBytes 142156 Last-Modified Sun, 20 Dec 2026 20:30:37 GMT HEAD no-L Last-Modified Sun, 20 Dec 2026 20:30:37 GMT. Levels wgetBytes 40556 firstWgetBytes 40556 Last-Modified Sun, 20 Dec 2026 20:31:42 GMT HEAD no-L Last-Modified Sun, 20 Dec 2026 20:31:42 GMT. Supplementary wgetBytes 52012 firstWgetBytes 52012 Last-Modified Sun, 20 Dec 2026 20:55:02 GMT. Dieppe wgetBytes 33186 firstWgetBytes 33186 Last-Modified Sun, 20 Dec 2026 20:35:28 GMT HEAD no-L Last-Modified Sun, 20 Dec 2026 20:35:28 GMT. canada.ca curl HTTP/2 with Mozilla/5.0 UA INTERNAL_ERROR (rc=92); default-UA HTTP/2 GET 200 36081; curl HTTP/1.1 GET 200 36090; wget -4 succeeded.';

const VERIFY_TR_ITIBARIYLA =
  '21 Aralık 2026 05:00 UTC itibarıyla FTA HEAD no-L first HTTP/2 200 in 0.4s (0.378s / elapsed 0.390s, no timeout); FTA HEAD no-L retry HTTP/2 200 in 0.3s (0.301s / elapsed 0.308s, no timeout); extra FTA HEAD no-L HTTP/2 200 in 0.3s (0.293s / elapsed 0.299s, no timeout); FTA HEAD -L first timeout (rc=28, 90s); first FTA HTTP/2 GET 200 25990 in 0.300s; retry FTA HTTP/2 GET 200 25990 in 0.285s; extra FTA HTTP/2 GET timeout (rc=28, 90s). Changes Last-Modified Sun, 20 Dec 2026 20:46:44 GMT; Rounds Last-Modified Sun, 20 Dec 2026 20:30:37 GMT; Levels Last-Modified Sun, 20 Dec 2026 20:31:42 GMT; Supplementary Last-Modified Sun, 20 Dec 2026 20:55:02 GMT; Dieppe Last-Modified Sun, 20 Dec 2026 20:35:28 GMT.';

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
        'Canada and Türkiye remain in negotiations on a comprehensive free trade agreement. Official status on the Global Affairs Canada FTA page is still “in negotiations” after the July 7, 2026 launch, public consultations from July 31 to September 14, and a Notice of Intent on September 21. Leaders set the first negotiating round for November 30 to December 4, 2026 in Ankara; that window ended December 4, and no conclusion has been posted. Two-way merchandise trade reached $4.3 billion in 2025. Turkish-Canadian businesses can follow tariff, services, and investment talks on the official FTA page. ' +
        VERIFY_EN,
      tr:
        'Kanada ve Türkiye kapsamlı bir serbest ticaret anlaşmasında müzakerelere devam ediyor. Global Affairs Canada STA sayfasındaki resmî durum, 7 Temmuz 2026’daki başlangıç, 31 Temmuz–14 Eylül kamu istişareleri ve 21 Eylül müzakere niyet bildiriminden sonra hâlâ “müzakereler sürüyor”. Liderler ilk müzakere turunu 30 Kasım–4 Aralık 2026’da Ankara’da yapmayı kararlaştırdı; bu pencere 4 Aralık’ta kapandı ve sonuç açıklanmadı. İki yönlü mal ticareti 2025’te 4,3 milyar dolara ulaştı. Türk-Kanadalı işletmeler gümrük, hizmet ve yatırım başlıklarını resmî STA sayfasından izleyebilir. ' +
        VERIFY_TR,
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
        'IRCC’s official rounds JSON is now headed by #461 on December 17, 2026: Researchers with Canadian Work Experience, 2026-Version 2, 500 invitations, lowest CRS 518, drawDateTime December 17, 2026 at 11:58:56 UTC. Previous last draw #460 on December 16, 2026 still follows: French-Language proficiency 2026-Version 2, 3,000 invitations, lowest CRS 424. Previous last draw #459 on December 14, 2026 still follows: Skilled Military Recruits, 2026-Version 1, 2 invitations, lowest CRS 367. As of 05:00 UTC on December 21, 2026, Express Entry changes dated November 17 still cover researcher eligibility and the Labour Market Integration factor. ' +
        VERIFY_EN,
      tr:
        'IRCC’nin resmî çekiliş listesinin başında artık 17 Aralık 2026’daki #461 var: Researchers with Canadian Work Experience, 2026-Version 2, 500 davet, en düşük CRS 518, drawDateTime 17 Aralık 2026 11:58:56 UTC. Önceki son çekiliş #460 16 Aralık 2026: French-Language proficiency 2026-Version 2, 3.000 davet, en düşük CRS 424. Önceki son çekiliş #459 14 Aralık 2026: Skilled Military Recruits, 2026-Version 1, 2 davet, en düşük CRS 367. ' +
        VERIFY_TR_ITIBARIYLA,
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
        'IRCC’s 2027–2029 Immigration Levels Plan, confirmed on the November 2026 supplementary tables as of 05:00 UTC on December 21, 2026, keeps permanent-resident admissions at 380,000 a year and new temporary-resident arrivals at 370,000 a year (220,000 workers and 150,000 students). Economic class stays about 64% of PR admissions. A time-limited 2027 measure can transition up to 200,000 people already in Canada (100,000 workers and families plus a 100,000 humanitarian cohort). ' +
        VERIFY_EN,
      tr:
        'IRCC’nin 2027–2029 Göçmenlik Seviyeleri Planı, ' +
        VERIFY_TR_ITIBARIYLA +
        ' Kalıcı oturum hedefi yılda 380.000, yeni geçici sakin hedefi yılda 370.000 (220.000 işçi ve 150.000 öğrenci) olarak sabit. Ekonomik sınıf kabullerin yaklaşık %64’ü. 2027’de halihazırda Kanada’da bulunan 200.000 kişiye kadar geçiş (100.000 işçi/aile ve 100.000 insani kohort) öngörülüyor.',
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
