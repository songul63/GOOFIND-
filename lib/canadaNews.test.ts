import assert from 'node:assert/strict';
import {
  CANADA_NEWS_FETCH_SNAPSHOT,
  CANADA_NEWS_SOURCES,
  CANADA_NEWS_UPDATED_AT,
  combineBannerItems,
  getDefaultCanadaNews,
  toNewsBannerItem,
} from './canadaNews.ts';

const en = getDefaultCanadaNews('en');
const tr = getDefaultCanadaNews('tr');
const enText = en.map((item) => item.content).join('\n');
const trText = tr.map((item) => item.content).join('\n');

assert.equal(en.length, 3, 'English fallbacks should include three headlines');
assert.equal(tr.length, 3, 'Turkish fallbacks should include three headlines');

assert.equal(CANADA_NEWS_UPDATED_AT, '2026-12-05T19:00:00Z');
assert.notEqual(CANADA_NEWS_UPDATED_AT, '2026-12-05T18:00:00Z');
assert.notEqual(CANADA_NEWS_UPDATED_AT, '2026-12-05T20:00:00Z');
assert.ok(CANADA_NEWS_UPDATED_AT.startsWith('2026-12-05'));
assert.notEqual(CANADA_NEWS_UPDATED_AT, '2026-12-05T00:00:00Z');
assert.notEqual(CANADA_NEWS_UPDATED_AT, '2026-12-05T01:00:00Z');
assert.notEqual(CANADA_NEWS_UPDATED_AT, '2026-12-05T02:00:00Z');
assert.notEqual(CANADA_NEWS_UPDATED_AT, '2026-12-05T03:00:00Z');
assert.notEqual(CANADA_NEWS_UPDATED_AT, '2026-12-05T04:00:00Z');
assert.notEqual(CANADA_NEWS_UPDATED_AT, '2026-12-05T05:00:00Z');
assert.notEqual(CANADA_NEWS_UPDATED_AT, '2026-12-05T06:00:00Z');
assert.notEqual(CANADA_NEWS_UPDATED_AT, '2026-12-05T07:00:00Z');
assert.notEqual(CANADA_NEWS_UPDATED_AT, '2026-12-05T08:00:00Z');
assert.notEqual(CANADA_NEWS_UPDATED_AT, '2026-12-05T09:00:00Z');
assert.notEqual(CANADA_NEWS_UPDATED_AT, '2026-12-05T10:00:00Z');
assert.notEqual(CANADA_NEWS_UPDATED_AT, '2026-12-05T11:00:00Z');
assert.notEqual(CANADA_NEWS_UPDATED_AT, '2026-12-05T12:00:00Z');
assert.notEqual(CANADA_NEWS_UPDATED_AT, '2026-12-05T13:00:00Z');
assert.notEqual(CANADA_NEWS_UPDATED_AT, '2026-12-05T14:00:00Z');
assert.notEqual(CANADA_NEWS_UPDATED_AT, '2026-12-05T15:00:00Z');
assert.notEqual(CANADA_NEWS_UPDATED_AT, '2026-12-05T16:00:00Z');
assert.notEqual(CANADA_NEWS_UPDATED_AT, '2026-12-05T17:00:00Z');

assert.notEqual(CANADA_NEWS_UPDATED_AT, '2026-12-04T12:00:00Z');

assert.equal(CANADA_NEWS_FETCH_SNAPSHOT.hour, '19:00 UTC');
assert.equal(CANADA_NEWS_FETCH_SNAPSHOT.date, '2026-12-05');
assert.equal(CANADA_NEWS_FETCH_SNAPSHOT.fta.status, 'In negotiations');
assert.equal(CANADA_NEWS_FETCH_SNAPSHOT.fta.bytes, 25990);
assert.equal(CANADA_NEWS_FETCH_SNAPSHOT.fta.http2Head, 'HTTP/2 200 in 0.3s');
assert.equal(CANADA_NEWS_FETCH_SNAPSHOT.pmo.lastModified, 'Sat, 05 Dec 2026 07:10:45 GMT');
assert.equal(CANADA_NEWS_FETCH_SNAPSHOT.expressEntryJson.latestDraw, 456);
assert.equal(CANADA_NEWS_FETCH_SNAPSHOT.expressEntryJson.rounds, 457);
assert.equal(CANADA_NEWS_FETCH_SNAPSHOT.expressEntryJson.invitations, 600);
assert.equal(CANADA_NEWS_FETCH_SNAPSHOT.expressEntryJson.crs, 547);
assert.equal(CANADA_NEWS_FETCH_SNAPSHOT.expressEntryJson.bytes, 747001);
assert.equal(CANADA_NEWS_FETCH_SNAPSHOT.expressEntryJson.lastModified, 'Thu, 26 Nov 2026 14:25:56 GMT');
assert.equal(CANADA_NEWS_FETCH_SNAPSHOT.expressEntryChanges.wgetBytes, 36157);
assert.equal(CANADA_NEWS_FETCH_SNAPSHOT.expressEntryChanges.firstWgetBytes, 36157);
assert.equal(CANADA_NEWS_FETCH_SNAPSHOT.expressEntryChanges.lastModified, 'Sat, 05 Dec 2026 14:46:18 GMT');
assert.equal(CANADA_NEWS_FETCH_SNAPSHOT.expressEntryChanges.http2GetBytes, 36148);
assert.equal(CANADA_NEWS_FETCH_SNAPSHOT.expressEntryChanges.canadaCaCurlHttp2, 'HEAD+GET 200');
assert.equal(CANADA_NEWS_FETCH_SNAPSHOT.expressEntryRounds.wgetBytes, 142194);
assert.equal(CANADA_NEWS_FETCH_SNAPSHOT.expressEntryRounds.firstWgetBytes, 142195);
assert.equal(CANADA_NEWS_FETCH_SNAPSHOT.expressEntryRounds.lastModified, 'Sat, 05 Dec 2026 14:35:39 GMT');
assert.equal(CANADA_NEWS_FETCH_SNAPSHOT.levels.wgetBytes, 40677);
assert.equal(CANADA_NEWS_FETCH_SNAPSHOT.levels.firstWgetBytes, 40677);
assert.equal(CANADA_NEWS_FETCH_SNAPSHOT.levels.lastModified, 'Sat, 05 Dec 2026 14:42:49 GMT');
assert.equal(CANADA_NEWS_FETCH_SNAPSHOT.levels.permanentResidents, 380000);
assert.equal(CANADA_NEWS_FETCH_SNAPSHOT.levels.temporaryResidents, 370000);
assert.equal(CANADA_NEWS_FETCH_SNAPSHOT.levelsSupplementary.wgetBytes, 52073);
assert.equal(CANADA_NEWS_FETCH_SNAPSHOT.levelsSupplementary.firstWgetBytes, 52072);
assert.equal(CANADA_NEWS_FETCH_SNAPSHOT.levelsSupplementary.http2GetBytes, 52063);
assert.equal(CANADA_NEWS_FETCH_SNAPSHOT.workerRetention.wgetBytes, 33221);
assert.equal(CANADA_NEWS_FETCH_SNAPSHOT.workerRetention.firstWgetBytes, 33222);
assert.equal(CANADA_NEWS_FETCH_SNAPSHOT.workerRetention.http2GetBytes, 33213);
assert.equal(CANADA_NEWS_FETCH_SNAPSHOT.workerRetention.lastModified, 'Sat, 05 Dec 2026 15:19:31 GMT');
assert.equal(CANADA_NEWS_FETCH_SNAPSHOT.workerRetention.dateModified, '2026-11-12');

assert.ok(en.some((item) => item.content.includes('19:00 UTC')));
assert.ok(tr.some((item) => item.content.includes('19:00 UTC')));
assert.ok(!en.some((item) => item.content.includes('00:00 UTC')));
assert.ok(!tr.some((item) => item.content.includes('00:00 UTC')));
assert.ok(!en.some((item) => item.content.includes('01:00 UTC')));
assert.ok(!tr.some((item) => item.content.includes('01:00 UTC')));
assert.ok(!en.some((item) => item.content.includes('02:00 UTC')));
assert.ok(!tr.some((item) => item.content.includes('02:00 UTC')));
assert.ok(!en.some((item) => item.content.includes('03:00 UTC')));
assert.ok(!en.some((item) => item.content.includes('04:00 UTC')));
assert.ok(!en.some((item) => item.content.includes('05:00 UTC')));
assert.ok(!en.some((item) => item.content.includes('06:00 UTC')));
assert.ok(!en.some((item) => item.content.includes('07:00 UTC')));
assert.ok(!en.some((item) => item.content.includes('08:00 UTC')));
assert.ok(!en.some((item) => item.content.includes('09:00 UTC')));
assert.ok(!en.some((item) => item.content.includes('10:00 UTC')));
assert.ok(!en.some((item) => item.content.includes('11:00 UTC')));
assert.ok(!en.some((item) => item.content.includes('12:00 UTC')));
assert.ok(!en.some((item) => item.content.includes('13:00 UTC')));
assert.ok(!en.some((item) => item.content.includes('14:00 UTC')));
assert.ok(!en.some((item) => item.content.includes('15:00 UTC')));
assert.ok(!en.some((item) => item.content.includes('16:00 UTC')));
assert.ok(!en.some((item) => item.content.includes('17:00 UTC')));
assert.ok(!en.some((item) => item.content.includes('18:00 UTC')));
assert.ok(!en.some((item) => item.content.includes('23:00 UTC')));
assert.ok(!en.some((item) => item.content.includes('22:00 UTC')));
assert.ok(!en.some((item) => item.content.includes('21:00 UTC')));
assert.ok(!en.some((item) => item.content.includes('20:00 UTC')));

const officialHost = /(canada\.ca|international\.gc\.ca)$/i;
for (const item of [...en, ...tr]) {
  assert.ok(item.title.trim().length > 8, `title too short: ${item.title}`);
  assert.ok(item.desc.trim().length > 0 && item.desc.length <= 100, `desc out of range: ${item.desc}`);
  assert.ok(item.content.includes('2026'), `content should stay current: ${item.title}`);
  assert.ok(item.link.startsWith('https://'), `link should be https: ${item.link}`);
  const host = new URL(item.link).hostname.replace(/^www\./, '');
  assert.match(host, officialHost, `link should be an official Canada host: ${item.link}`);
  assert.ok(item.url.startsWith('https://'), `image url missing for ${item.title}`);
}

assert.notEqual(en[0].title, tr[0].title, 'English and Turkish titles should differ');
assert.match(en.map((item) => item.title).join(' '), /FTA|Express Entry|380,000/);
assert.match(tr.map((item) => item.title).join(' '), /STA|Express Entry|380\.000/);

assert.ok(en.some((item) => item.content.includes('#456') && item.content.includes('547')));
assert.ok(tr.some((item) => item.content.includes('#456') && item.content.includes('547')));
assert.ok(en.some((item) => item.title.includes('#456')));
assert.ok(!en.some((item) => item.title.includes('#455')));
assert.ok(!en.some((item) => /paused after/i.test(item.title)));
assert.ok(!en.some((item) => item.content.includes('remain paused')));
assert.ok(en.some((item) => item.content.includes('370,000')));
assert.ok(en.some((item) => item.content.includes('100,000') && item.content.includes('95,000')));
assert.ok(en.some((item) => item.content.includes('November 30') && item.content.includes('December 4')));
assert.ok(tr.some((item) => item.content.includes('30 Kasım') && item.content.includes('4 Aralık')));
assert.ok(en.some((item) => item.content.includes('in negotiations')));
assert.ok(en.some((item) => item.content.includes('25990')));
assert.ok(en.some((item) => item.content.includes('747001')));
assert.ok(en.some((item) => item.content.includes('457 rounds')));
assert.ok(en.some((item) => item.content.includes('14:55:16 GMT')));
assert.ok(en.some((item) => item.content.includes('14:35:23 GMT')));
assert.ok(en.some((item) => item.content.includes('15:19:31 GMT')));
assert.ok(en.some((item) => item.content.includes('36151')));
assert.ok(en.some((item) => item.content.includes('36148')));
assert.ok(en.some((item) => item.content.includes('142185')));
assert.ok(en.some((item) => item.content.includes('142194')));
assert.ok(en.some((item) => item.content.includes('40669')));
assert.ok(en.some((item) => item.content.includes('40678')));
assert.ok(en.some((item) => item.content.includes('52066')));
assert.ok(en.some((item) => item.content.includes('52063')));
assert.ok(en.some((item) => item.content.includes('33212')));
assert.ok(en.some((item) => item.content.includes('33213')));
assert.ok(enText.includes('FTA curl HTTP/2 HEAD without -L HTTP/2 200 in 0.3s this hour (no timeout)'));
assert.ok(enText.includes('FTA curl HTTP/2 HEAD without -L HTTP/2 200 in 0.5s this hour (no timeout)'));
assert.ok(en.some((item) => item.content.includes('36161')));
assert.ok(en.some((item) => item.content.includes('36160')));
assert.ok(en.some((item) => item.content.includes('36159')));
assert.ok(en.some((item) => item.content.includes('36158')));
assert.ok(en.some((item) => item.content.includes('36157')));
assert.ok(en.some((item) => item.content.includes('36150')));
assert.ok(en.some((item) => item.content.includes('36147')));
assert.ok(en.some((item) => item.content.includes('142198')));
assert.ok(en.some((item) => item.content.includes('142197')));
assert.ok(en.some((item) => item.content.includes('142195')));
assert.ok(en.some((item) => item.content.includes('142186')));
assert.ok(en.some((item) => item.content.includes('40675')));
assert.ok(en.some((item) => item.content.includes('40677')));
assert.ok(en.some((item) => item.content.includes('40676')));
assert.ok(en.some((item) => item.content.includes('40666')));
assert.ok(en.some((item) => item.content.includes('52073')));
assert.ok(en.some((item) => item.content.includes('52072')));
assert.ok(en.some((item) => item.content.includes('52071')));
assert.ok(en.some((item) => item.content.includes('52064')));
assert.ok(en.some((item) => item.content.includes('33222')));
assert.ok(en.some((item) => item.content.includes('33224')));
assert.ok(en.some((item) => item.content.includes('33225')));
assert.ok(en.some((item) => item.content.includes('33221')));
assert.ok(en.some((item) => item.content.includes('33220')));
assert.ok(en.some((item) => item.content.includes('33211')));
assert.ok(en.some((item) => item.content.includes('07:10:45 GMT')));
assert.ok(en.some((item) => item.content.includes('07:11:40 GMT')));
assert.ok(en.some((item) => item.content.includes('03:19:26 GMT')));
assert.ok(en.some((item) => item.content.includes('03:03:16 GMT')));
assert.ok(en.some((item) => item.content.includes('13:00:52 GMT')));
assert.ok(en.some((item) => item.content.includes('03:15:51 GMT')));
assert.ok(en.some((item) => item.content.includes('03:51:50 GMT')));
assert.ok(en.some((item) => item.content.includes('03:05:54 GMT')));
assert.ok(en.some((item) => item.content.includes('04:47:57 GMT')));
assert.ok(en.some((item) => item.content.includes('14:25:56 GMT')));
assert.ok(en.some((item) => item.content.includes('14:35:39 GMT')));
assert.ok(en.some((item) => item.content.includes('14:42:49 GMT')));
assert.ok(en.some((item) => item.content.includes('14:45:28 GMT')));
assert.ok(en.some((item) => item.content.includes('14:46:16 GMT')));
assert.ok(en.some((item) => item.content.includes('14:46:18 GMT')));
assert.ok(en.some((item) => item.content.includes('13:17:18 GMT')));
assert.ok(en.some((item) => item.content.includes('13:26:02 GMT')));
assert.ok(en.some((item) => item.content.includes('13:24:03 GMT')));
assert.ok(en.some((item) => item.content.includes('2026-11-12')));
assert.ok(enText.includes('curl HTTP/2 HEAD+GET 200'));
assert.ok(enText.includes('curl HTTP/1.1 GET 200'));
assert.ok(enText.includes('urllib HTTP 200'));
assert.ok(enText.includes('Chrome-UA wget timed out in headers'));
assert.ok(enText.includes('Mozilla wget timed out in headers'));
assert.ok(enText.includes('Mozilla wget succeeded on canada.ca this hour'));
assert.ok(enText.includes('wget HTTP/1.1 GET succeeded'));
assert.ok(enText.includes('Mozilla wget succeeded'));
assert.ok(enText.includes('Chrome-UA wget succeeded'));
assert.ok(enText.includes('FTA curl HTTP/2 HEAD without -L HTTP/2 200 in 0.3s this hour (no timeout)'));
assert.ok(enText.includes('FTA curl HTTP/2 HEAD without -L HTTP/2 200 in 0.4s this hour (no timeout)'));
assert.ok(enText.includes('FTA HTTP/2 GET 200 25990 this hour (no timeout)'));
assert.ok(enText.includes('first FTA HTTP/2 GET timeout (rc=28, 90s) then retry 200 25990'));
assert.ok(enText.includes('first FTA HTTP/2 GET timeout (rc=28, 90s) then retry timeout (rc=28, 90s)'));
assert.ok(enText.includes('first FTA curl HTTP/2 HEAD -L timeout (rc=28, 90s) then retry HTTP/2 200'));
assert.ok(!enText.includes('INTERNAL_ERROR'));
assert.ok(!enText.includes('curl HTTP/2 HEAD+GET returned INTERNAL_ERROR'));
assert.ok(!enText.includes('curl HTTP/1.1 GET timed out'));
assert.ok(!enText.includes('urllib timed out'));
assert.ok(!enText.includes('wget HTTP/1.1 GET 200'));
assert.ok(!enText.includes('18:06:04 GMT'));
assert.ok(!enText.includes('16:04:50 GMT'));
assert.ok(!enText.includes('16:04:52 GMT'));
assert.ok(!enText.includes('13:04:31 GMT'));
assert.ok(!enText.includes('15:48:41 GMT'));
assert.ok(!enText.includes('00:00 UTC'));
assert.ok(!enText.includes('01:00 UTC'));
assert.ok(!enText.includes('02:00 UTC'));
assert.ok(!enText.includes('03:00 UTC'));
assert.ok(!enText.includes('04:00 UTC'));
assert.ok(!enText.includes('05:00 UTC'));
assert.ok(!enText.includes('06:00 UTC'));
assert.ok(!enText.includes('07:00 UTC'));
assert.ok(!enText.includes('08:00 UTC'));
assert.ok(!enText.includes('09:00 UTC'));
assert.ok(!enText.includes('10:00 UTC'));
assert.ok(!enText.includes('11:00 UTC'));
assert.ok(!enText.includes('12:00 UTC'));
assert.ok(!enText.includes('13:00 UTC'));
assert.ok(!enText.includes('14:00 UTC'));
assert.ok(!enText.includes('15:00 UTC'));
assert.ok(!enText.includes('16:00 UTC'));
assert.ok(!enText.includes('17:00 UTC'));
assert.ok(!enText.includes('18:00 UTC'));
assert.ok(!enText.includes('20:00 UTC'));
assert.ok(!enText.includes('36155'));
assert.ok(!enText.includes('40674'));
assert.ok(!enText.includes('142190'));
assert.ok(!enText.includes('142193'));
assert.ok(!enText.includes('13:05:31 GMT'));
assert.ok(!enText.includes('01:02:03 GMT'));
assert.ok(!enText.includes('23:05:26 GMT'));
assert.ok(!enText.includes('52078'));
assert.ok(!enText.includes('50764'));
assert.ok(!enText.includes('50755'));
assert.ok(!enText.includes('50765'));
assert.ok(!enText.includes('50763'));
assert.ok(!enText.includes('50756'));
assert.ok(!trText.includes('00:00 UTC'));
assert.ok(!trText.includes('01:00 UTC'));
assert.ok(!trText.includes('02:00 UTC'));
assert.ok(!trText.includes('03:00 UTC'));
assert.ok(!trText.includes('04:00 UTC'));
assert.ok(!trText.includes('05:00 UTC'));
assert.ok(!trText.includes('06:00 UTC'));
assert.ok(!trText.includes('07:00 UTC'));
assert.ok(!trText.includes('08:00 UTC'));
assert.ok(!trText.includes('09:00 UTC'));
assert.ok(!trText.includes('10:00 UTC'));
assert.ok(!trText.includes('11:00 UTC'));
assert.ok(!trText.includes('12:00 UTC'));
assert.ok(!trText.includes('13:00 UTC'));
assert.ok(!trText.includes('14:00 UTC'));
assert.ok(!trText.includes('15:00 UTC'));
assert.ok(!trText.includes('16:00 UTC'));
assert.ok(!trText.includes('17:00 UTC'));
assert.ok(!trText.includes('18:00 UTC'));
assert.ok(!trText.includes('20:00 UTC'));
assert.ok(!trText.includes('23:00 UTC'));
assert.ok(!trText.includes('22:00 UTC'));
assert.ok(!trText.includes('21:00 UTC'));
assert.ok(!trText.includes('20:00 UTC'));

assert.equal(
  CANADA_NEWS_SOURCES.fta,
  'https://www.international.gc.ca/trade-commerce/trade-agreements-accords-commerciaux/agr-acc/turkiye/fta-ale/info.aspx?lang=eng',
);
assert.ok(CANADA_NEWS_SOURCES.expressEntryJson.includes('ee_rounds_123_en.json'));

const mapped = toNewsBannerItem(en[0]);
assert.equal(mapped.type, 'news');
assert.equal(mapped.mediaType, 'image');
assert.equal(mapped.title, en[0].title);

const ads = [{ id: 'ad-1', title: 'Sponsor', type: 'image' }];
const withNews = combineBannerItems(ads, en, true);
assert.equal(withNews.length, 4);
assert.equal(withNews[0].type, 'news');
assert.equal(withNews[3].type, 'ad');

const adsOnly = combineBannerItems(ads, en, false);
assert.equal(adsOnly.length, 1);
assert.equal(adsOnly[0].type, 'ad');

const duplicateTitle = combineBannerItems(
  [{ id: 'n1', title: en[0].title, type: 'news' }],
  en,
  true,
);
assert.equal(duplicateTitle.filter((item) => item.title === en[0].title).length, 1);

console.log('canadaNews tests passed for', CANADA_NEWS_UPDATED_AT);
