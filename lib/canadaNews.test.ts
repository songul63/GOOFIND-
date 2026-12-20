import assert from 'node:assert/strict';
import {
  CANADA_NEWS_FETCH_SNAPSHOT,
  CANADA_NEWS_SOURCES,
  CANADA_NEWS_UPDATED_AT,
  combineBannerItems,
  getDefaultCanadaNews,
  newsImageForCategory,
  toNewsBannerItem,
} from './canadaNews.ts';

const en = getDefaultCanadaNews('en');
const tr = getDefaultCanadaNews('tr');
const enText = en.map((item) => item.content).join('\n');
const trText = tr.map((item) => item.content).join('\n');

assert.equal(en.length, 3, 'English fallbacks should include three headlines');
assert.equal(tr.length, 3, 'Turkish fallbacks should include three headlines');

assert.equal(CANADA_NEWS_UPDATED_AT, '2026-12-20T22:00:00Z');
assert.notEqual(CANADA_NEWS_UPDATED_AT, '2026-12-20T21:00:00Z');
assert.notEqual(CANADA_NEWS_UPDATED_AT, '2026-12-20T20:00:00Z');
assert.notEqual(CANADA_NEWS_UPDATED_AT, '2026-12-20T19:00:00Z');
assert.notEqual(CANADA_NEWS_UPDATED_AT, '2026-12-20T18:00:00Z');
assert.notEqual(CANADA_NEWS_UPDATED_AT, '2026-12-20T17:00:00Z');
assert.notEqual(CANADA_NEWS_UPDATED_AT, '2026-12-20T16:00:00Z');
assert.notEqual(CANADA_NEWS_UPDATED_AT, '2026-12-20T15:00:00Z');
assert.notEqual(CANADA_NEWS_UPDATED_AT, '2026-12-20T14:00:00Z');
assert.notEqual(CANADA_NEWS_UPDATED_AT, '2026-12-20T13:00:00Z');
assert.notEqual(CANADA_NEWS_UPDATED_AT, '2026-12-20T12:00:00Z');
assert.notEqual(CANADA_NEWS_UPDATED_AT, '2026-12-20T11:00:00Z');
assert.notEqual(CANADA_NEWS_UPDATED_AT, '2026-12-20T10:00:00Z');
assert.notEqual(CANADA_NEWS_UPDATED_AT, '2026-12-20T09:00:00Z');
assert.notEqual(CANADA_NEWS_UPDATED_AT, '2026-12-20T08:00:00Z');
assert.notEqual(CANADA_NEWS_UPDATED_AT, '2026-12-20T07:00:00Z');
assert.notEqual(CANADA_NEWS_UPDATED_AT, '2026-12-20T06:00:00Z');
assert.notEqual(CANADA_NEWS_UPDATED_AT, '2026-12-20T05:00:00Z');
assert.notEqual(CANADA_NEWS_UPDATED_AT, '2026-12-20T04:00:00Z');
assert.notEqual(CANADA_NEWS_UPDATED_AT, '2026-12-20T03:00:00Z');
assert.notEqual(CANADA_NEWS_UPDATED_AT, '2026-12-20T02:00:00Z');
assert.notEqual(CANADA_NEWS_UPDATED_AT, '2026-12-20T01:00:00Z');
assert.notEqual(CANADA_NEWS_UPDATED_AT, '2026-12-20T00:00:00Z');
assert.ok(CANADA_NEWS_UPDATED_AT.startsWith('2026-12-20'));
assert.notEqual(CANADA_NEWS_UPDATED_AT, '2026-12-19T23:00:00Z');
assert.notEqual(CANADA_NEWS_UPDATED_AT, '2026-12-19T22:00:00Z');
assert.notEqual(CANADA_NEWS_UPDATED_AT, '2026-12-19T21:00:00Z');
assert.notEqual(CANADA_NEWS_UPDATED_AT, '2026-12-19T20:00:00Z');
assert.notEqual(CANADA_NEWS_UPDATED_AT, '2026-12-19T19:00:00Z');
assert.notEqual(CANADA_NEWS_UPDATED_AT, '2026-12-19T18:00:00Z');
assert.notEqual(CANADA_NEWS_UPDATED_AT, '2026-12-19T17:00:00Z');
assert.notEqual(CANADA_NEWS_UPDATED_AT, '2026-12-19T16:00:00Z');
assert.notEqual(CANADA_NEWS_UPDATED_AT, '2026-12-19T15:00:00Z');
assert.notEqual(CANADA_NEWS_UPDATED_AT, '2026-12-19T14:00:00Z');
assert.notEqual(CANADA_NEWS_UPDATED_AT, '2026-12-19T13:00:00Z');
assert.notEqual(CANADA_NEWS_UPDATED_AT, '2026-12-19T12:00:00Z');
assert.notEqual(CANADA_NEWS_UPDATED_AT, '2026-12-19T11:00:00Z');
assert.notEqual(CANADA_NEWS_UPDATED_AT, '2026-12-19T10:00:00Z');
assert.notEqual(CANADA_NEWS_UPDATED_AT, '2026-12-19T09:00:00Z');
assert.notEqual(CANADA_NEWS_UPDATED_AT, '2026-12-19T08:00:00Z');
assert.notEqual(CANADA_NEWS_UPDATED_AT, '2026-12-19T07:00:00Z');
assert.notEqual(CANADA_NEWS_UPDATED_AT, '2026-12-19T06:00:00Z');
assert.notEqual(CANADA_NEWS_UPDATED_AT, '2026-12-19T05:00:00Z');
assert.notEqual(CANADA_NEWS_UPDATED_AT, '2026-12-19T04:00:00Z');
assert.notEqual(CANADA_NEWS_UPDATED_AT, '2026-12-19T03:00:00Z');
assert.notEqual(CANADA_NEWS_UPDATED_AT, '2026-12-19T02:00:00Z');
assert.notEqual(CANADA_NEWS_UPDATED_AT, '2026-12-19T01:00:00Z');
assert.notEqual(CANADA_NEWS_UPDATED_AT, '2026-12-19T00:00:00Z');
assert.notEqual(CANADA_NEWS_UPDATED_AT, '2026-12-16T16:00:00Z');
assert.equal(CANADA_NEWS_FETCH_SNAPSHOT.hour, '22:00 UTC');
assert.equal(CANADA_NEWS_FETCH_SNAPSHOT.date, '2026-12-20');
assert.notEqual(CANADA_NEWS_FETCH_SNAPSHOT.hour, '21:00 UTC');
assert.notEqual(CANADA_NEWS_FETCH_SNAPSHOT.hour, '20:00 UTC');
assert.notEqual(CANADA_NEWS_FETCH_SNAPSHOT.hour, '19:00 UTC');
assert.notEqual(CANADA_NEWS_FETCH_SNAPSHOT.hour, '18:00 UTC');
assert.notEqual(CANADA_NEWS_FETCH_SNAPSHOT.hour, '17:00 UTC');
assert.notEqual(CANADA_NEWS_FETCH_SNAPSHOT.hour, '16:00 UTC');
assert.notEqual(CANADA_NEWS_FETCH_SNAPSHOT.hour, '15:00 UTC');
assert.notEqual(CANADA_NEWS_FETCH_SNAPSHOT.hour, '14:00 UTC');
assert.notEqual(CANADA_NEWS_FETCH_SNAPSHOT.hour, '13:00 UTC');
assert.notEqual(CANADA_NEWS_FETCH_SNAPSHOT.hour, '06:00 UTC');
assert.notEqual(CANADA_NEWS_FETCH_SNAPSHOT.hour, '12:00 UTC');
assert.notEqual(CANADA_NEWS_FETCH_SNAPSHOT.hour, '05:00 UTC');
assert.notEqual(CANADA_NEWS_FETCH_SNAPSHOT.hour, '04:00 UTC');
assert.notEqual(CANADA_NEWS_FETCH_SNAPSHOT.hour, '03:00 UTC');

assert.equal(CANADA_NEWS_FETCH_SNAPSHOT.fta.status, 'In negotiations');
assert.equal(CANADA_NEWS_FETCH_SNAPSHOT.fta.http2Head, 'HTTP/2 200 in 0.4s');
assert.equal(CANADA_NEWS_FETCH_SNAPSHOT.fta.http2Get, 'FTA HTTP/2 GET 200 25990');
assert.equal(CANADA_NEWS_FETCH_SNAPSHOT.fta.bytes, 25990);
assert.equal(CANADA_NEWS_FETCH_SNAPSHOT.pmo.lastModified, 'Sun, 20 Dec 2026 07:08:31 GMT');
assert.equal(CANADA_NEWS_FETCH_SNAPSHOT.pmo.http2GetBytes, 51231);
assert.equal(CANADA_NEWS_FETCH_SNAPSHOT.pmo.curlHttp11Bytes, 51242);
assert.equal(CANADA_NEWS_FETCH_SNAPSHOT.expressEntryJson.latestDraw, 461);
assert.equal(CANADA_NEWS_FETCH_SNAPSHOT.expressEntryJson.rounds, 462);
assert.equal(CANADA_NEWS_FETCH_SNAPSHOT.expressEntryJson.bytes, 755093);
assert.equal(CANADA_NEWS_FETCH_SNAPSHOT.expressEntryJson.invitations, 500);
assert.equal(CANADA_NEWS_FETCH_SNAPSHOT.expressEntryJson.crs, 518);
assert.equal(
  CANADA_NEWS_FETCH_SNAPSHOT.expressEntryJson.drawName,
  'Researchers with Canadian Work Experience, 2026-Version 2',
);
assert.equal(CANADA_NEWS_FETCH_SNAPSHOT.expressEntryRounds.lastModified, 'Sun, 20 Dec 2026 20:30:37 GMT');
assert.equal(CANADA_NEWS_FETCH_SNAPSHOT.expressEntryRounds.wgetBytes, 142156);
assert.equal(CANADA_NEWS_FETCH_SNAPSHOT.expressEntryRounds.firstWgetBytes, 142156);
assert.equal(CANADA_NEWS_FETCH_SNAPSHOT.expressEntryRounds.headNoL, 'HTTP/2 200');
assert.equal(CANADA_NEWS_FETCH_SNAPSHOT.expressEntryRounds.headLastModified, 'Sun, 20 Dec 2026 20:30:37 GMT');
assert.equal(CANADA_NEWS_FETCH_SNAPSHOT.expressEntryChanges.lastModified, 'Sun, 20 Dec 2026 20:46:44 GMT');
assert.equal(CANADA_NEWS_FETCH_SNAPSHOT.expressEntryChanges.http2GetBytes, 36080);
assert.equal(CANADA_NEWS_FETCH_SNAPSHOT.expressEntryChanges.wgetBytes, 36090);
assert.equal(CANADA_NEWS_FETCH_SNAPSHOT.expressEntryChanges.firstWgetBytes, 36090);
assert.equal(CANADA_NEWS_FETCH_SNAPSHOT.expressEntryChanges.mozillaWget, 'Mozilla wget timed out in headers');
assert.equal(CANADA_NEWS_FETCH_SNAPSHOT.levels.permanentResidents, 380000);
assert.equal(CANADA_NEWS_FETCH_SNAPSHOT.levels.temporaryResidents, 370000);
assert.equal(CANADA_NEWS_FETCH_SNAPSHOT.levels.wgetBytes, 40555);
assert.equal(CANADA_NEWS_FETCH_SNAPSHOT.levels.firstWgetBytes, 40555);
assert.equal(CANADA_NEWS_FETCH_SNAPSHOT.levels.lastModified, 'Sun, 20 Dec 2026 20:31:42 GMT');
assert.equal(CANADA_NEWS_FETCH_SNAPSHOT.levelsSupplementary.lastModified, 'Sun, 20 Dec 2026 20:55:02 GMT');
assert.equal(CANADA_NEWS_FETCH_SNAPSHOT.levelsSupplementary.wgetBytes, 52013);
assert.equal(CANADA_NEWS_FETCH_SNAPSHOT.workerRetention.lastModified, 'Sat, 19 Dec 2026 03:48:17 GMT');
assert.equal(CANADA_NEWS_FETCH_SNAPSHOT.workerRetention.wgetBytes, 33186);
assert.equal(CANADA_NEWS_FETCH_SNAPSHOT.workerRetention.headNoL, 'HTTP/2 200');

assert.equal(en[0].title, 'Canada–Türkiye FTA round 1 held in Ankara');
assert.equal(tr[0].title, 'Kanada–Türkiye STA 1. turu Ankara’da yapıldı');
assert.equal(en[1].title, 'Express Entry last draw now #461');
assert.equal(tr[1].title, 'Express Entry son çekiliş artık #461');
assert.equal(en[2].title, '2027–2029 plan: 380,000 PR a year');
assert.equal(tr[2].title, '2027–2029 planı: yılda 380.000 daimi oturum');

assert.equal(en[0].link, CANADA_NEWS_SOURCES.fta);
assert.equal(en[1].link, CANADA_NEWS_SOURCES.expressEntryChanges);
assert.equal(en[2].link, CANADA_NEWS_SOURCES.levelsPlan);

assert.ok(en[0].content.includes('in negotiations'));
assert.ok(en[0].content.includes('$4.3 billion'));
assert.ok(en[1].content.includes('#461'));
assert.ok(en[1].content.includes('As of 22:00 UTC'));
assert.ok(en[2].content.includes('as of 22:00 UTC on December 20, 2026'));
assert.ok(en[2].content.includes('380,000'));
assert.ok(en[2].content.includes('370,000'));

assert.ok(tr[0].content.includes('20 Aralık 2026 22:00 UTC'));
assert.ok(!tr[0].content.includes('20 Aralık 2026 22:00 UTC itibarıyla'));
assert.ok(tr[1].content.includes('20 Aralık 2026 22:00 UTC itibarıyla'));
assert.ok(tr[2].content.includes('20 Aralık 2026 22:00 UTC itibarıyla'));

assert.ok(enText.includes('22:00 UTC'));
assert.ok(trText.includes('22:00 UTC'));
assert.ok(!enText.includes('21:00 UTC'));
assert.ok(!enText.includes('20:00 UTC'));
assert.ok(!enText.includes('19:00 UTC'));
assert.ok(!trText.includes('21:00 UTC'));
assert.ok(!trText.includes('20:00 UTC'));
assert.ok(!trText.includes('19:00 UTC'));
assert.ok(!enText.includes('18:00 UTC'));
assert.ok(!enText.includes('17:00 UTC'));
assert.ok(!enText.includes('16:00 UTC'));
assert.ok(!trText.includes('18:00 UTC'));
assert.ok(!trText.includes('17:00 UTC'));
assert.ok(!trText.includes('16:00 UTC'));
assert.ok(!enText.includes('15:00 UTC'));
assert.ok(!trText.includes('15:00 UTC'));
assert.ok(!enText.includes('14:00 UTC'));
assert.ok(!trText.includes('14:00 UTC'));
assert.ok(!enText.includes('13:00 UTC'));
assert.ok(!trText.includes('13:00 UTC'));
assert.ok(!enText.includes('06:00 UTC'));
assert.ok(!trText.includes('06:00 UTC'));
assert.ok(!enText.includes('12:00 UTC'));
assert.ok(!trText.includes('12:00 UTC'));
assert.ok(!enText.includes('05:00 UTC'));
assert.ok(!trText.includes('05:00 UTC'));
assert.ok(enText.includes('Sat, 19 Dec 2026 03:00:18 GMT'));
assert.ok(enText.includes('Sat, 19 Dec 2026 04:01:33 GMT'));
assert.ok(enText.includes('Sat, 19 Dec 2026 03:48:17 GMT'));
assert.ok(enText.includes('Sat, 19 Dec 2026 03:26:52 GMT'));
assert.ok(enText.includes('Sat, 19 Dec 2026 03:04:15 GMT'));
assert.ok(enText.includes('Sat, 19 Dec 2026 03:13:17 GMT'));
assert.ok(enText.includes('Sat, 19 Dec 2026 07:19:11 GMT'));
assert.ok(enText.includes('Sun, 20 Dec 2026 20:29:07 GMT'));
assert.ok(enText.includes('Sun, 20 Dec 2026 07:08:31 GMT'));
assert.ok(enText.includes('Sat, 19 Dec 2026 03:07:43 GMT'));
assert.ok(enText.includes('Sat, 19 Dec 2026 03:00:05 GMT'));
assert.ok(enText.includes('Sat, 19 Dec 2026 03:38:55 GMT'));
assert.ok(enText.includes('Sat, 19 Dec 2026 03:33:06 GMT'));
assert.ok(enText.includes('first FTA HTTP/2 GET 200 25990 in 0.290s'));
assert.ok(enText.includes('first FTA HTTP/2 GET 200 25990 in 0.310s'));
assert.ok(enText.includes('first FTA HTTP/2 GET 200 25990 in 0.264s'));
assert.ok(enText.includes('retry FTA HTTP/2 GET 200 25990 in 0.333s'));
assert.ok(enText.includes('retry FTA HTTP/2 GET timeout (rc=28, 90s)'));
assert.ok(enText.includes('extra FTA HTTP/2 GET 200 25990 in 0.287s'));
assert.ok(enText.includes('extra FTA HTTP/2 GET 200 25990 in 0.288s'));
assert.ok(enText.includes('curl HTTP/1.1 GET 200 25990 in 0.284s'));
assert.ok(enText.includes('curl HTTP/1.1 GET 200 25990 in 0.259s'));
assert.ok(enText.includes('curl HTTP/1.1 GET 200 25990 in 0.296s'));
assert.ok(enText.includes('first FTA HTTP/2 GET 200 25990 in 0.283s'));
assert.ok(enText.includes('retry FTA HTTP/2 GET 200 25990 in 0.261s'));
assert.ok(enText.includes('extra FTA HTTP/2 GET 200 25990 in 0.244s'));
assert.ok(enText.includes('curl HTTP/1.1 GET 200 25990 in 0.281s'));
assert.ok(enText.includes('retry FTA HTTP/2 GET 200 25990 in 0.285s'));
assert.ok(enText.includes('extra FTA HTTP/2 GET 200 25990 in 0.316s'));
assert.ok(enText.includes('curl HTTP/1.1 GET 200 25990 in 0.271s'));
assert.ok(enText.includes('first FTA HTTP/2 GET 200 25990 in 0.294s'));
assert.ok(enText.includes('extra FTA HTTP/2 GET 200 25990 in 0.300s'));
assert.ok(enText.includes('curl HTTP/1.1 GET 200 25990 in 0.278s'));
assert.ok(enText.includes('first FTA HTTP/2 GET 200 25990 in 0.307s'));
assert.ok(enText.includes('extra FTA HTTP/2 GET 200 25990 in 0.340s'));
assert.ok(enText.includes('curl HTTP/1.1 GET 200 25990 in 0.276s'));
assert.ok(enText.includes('first FTA HTTP/2 GET 200 25990 in 0.312s'));
assert.ok(enText.includes('retry FTA HTTP/2 GET timeout (rc=28, 90s)'));
assert.ok(enText.includes('extra FTA HTTP/2 GET 200 25990 in 0.275s'));
assert.ok(enText.includes('first FTA HTTP/2 GET 200 25990 in 0.299s'));
assert.ok(enText.includes('retry FTA HTTP/2 GET 200 25990 in 0.296s'));
assert.ok(enText.includes('extra FTA HTTP/2 GET 200 25990 in 0.283s'));
assert.ok(enText.includes('first FTA HTTP/2 GET 200 25990 in 0.320s'));
assert.ok(enText.includes('retry FTA HTTP/2 GET timeout (rc=28, 90s)'));
assert.ok(enText.includes('extra FTA HTTP/2 GET 200 25990 in 0.256s'));
assert.ok(enText.includes('first FTA HTTP/2 GET 200 25990 in 0.277s'));
assert.ok(enText.includes('retry FTA HTTP/2 GET 200 25990 in 0.298s'));
assert.ok(enText.includes('extra FTA HTTP/2 GET 200 25990 in 0.297s'));
assert.ok(enText.includes('first FTA HTTP/2 GET 200 25990 in 0.307s'));
assert.ok(enText.includes('extra FTA HTTP/2 GET 200 25990 in 0.314s'));
assert.ok(enText.includes('first FTA HTTP/2 GET timeout (rc=28, 90s)'));
assert.ok(enText.includes('retry FTA HTTP/2 GET 200 25990 in 0.291s'));
assert.ok(enText.includes('extra FTA HTTP/2 GET timeout (rc=28, 90s)'));
assert.ok(enText.includes('(0.379s / elapsed 0.379s'));
assert.ok(!enText.includes('(0.373s / elapsed 0.386s'));
assert.ok(!enText.includes('(0.352s / elapsed 0.368s'));
assert.ok(!enText.includes('(0.356s / elapsed 0.356s'));
assert.ok(!enText.includes('(0.336s / elapsed 0.347s'));
assert.ok(!enText.includes('(0.360s / elapsed 0.374s'));
assert.ok(!enText.includes('(0.336s / elapsed 0.343s'));
assert.ok(!enText.includes('(0.367s / elapsed 0.391s'));
assert.ok(!enText.includes('(0.372s / elapsed 0.381s'));
assert.ok(enText.includes('Dieppe http2GetBytes 33175'));
assert.ok(enText.includes('Dieppe http2GetBytes 33177'));
assert.ok(enText.includes('Dieppe http2GetBytes 33178'));
assert.ok(enText.includes('Dieppe wgetBytes 33187'));
assert.ok(enText.includes('Dieppe wgetBytes 33186'));
assert.ok(enText.includes('Dieppe wgetBytes 33185'));
assert.ok(enText.includes('Changes wgetBytes 36090'));
assert.ok(enText.includes('Changes wgetBytes 36089'));
assert.ok(enText.includes('Changes wgetBytes 36088'));
assert.ok(enText.includes('Levels wgetBytes 40557'));
assert.ok(enText.includes('Levels wgetBytes 40556'));
assert.ok(enText.includes('Levels wgetBytes 40555'));
assert.ok(enText.includes('Supplementary wgetBytes 52012'));
assert.ok(enText.includes('Supplementary wgetBytes 52014'));
assert.ok(enText.includes('Supplementary wgetBytes 52013'));
assert.ok(enText.includes('Rounds wgetBytes 142157'));
assert.ok(enText.includes('Rounds wgetBytes 142155'));
assert.ok(enText.includes('Rounds wgetBytes 142156'));
assert.ok(enText.includes('First HTTP/2 GET 51234'));
assert.ok(enText.includes('First HTTP/2 GET 51233'));
assert.ok(enText.includes('First HTTP/2 GET 51231'));
assert.ok(enText.includes('First HTTP/2 GET 51232'));
assert.ok(!enText.includes('40674'));
assert.ok(!enText.includes('142193'));

assert.equal(newsImageForCategory('Immigration'), newsImageForCategory('Göçmenlik'));
assert.ok(newsImageForCategory('Trade').includes('unsplash'));

const mapped = toNewsBannerItem(en[0]);
assert.equal(mapped.type, 'news');
assert.equal(mapped.title, en[0].title);
assert.equal(mapped.link, en[0].link);

const ads = [
  { id: 'ad-1', title: 'Sponsor grocery', type: 'image' },
  { id: 'ad-2', title: en[0].title, type: 'news' },
];
const withNews = combineBannerItems(ads, en, true);
assert.equal(withNews[0].type, 'news');
assert.equal(withNews[0].title, en[1].title, 'duplicate FTA title should be skipped');
assert.ok(withNews.some((item) => item.id === 'ad-1'));

const adsOnly = combineBannerItems(ads, en, false);
assert.equal(adsOnly.length, 2);
assert.equal(adsOnly[0].type, 'ad');
assert.equal(adsOnly[1].type, 'news');

console.log('canadaNews 22:00 UTC snapshot ok');
