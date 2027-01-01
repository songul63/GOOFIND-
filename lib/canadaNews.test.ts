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

assert.equal(CANADA_NEWS_UPDATED_AT, '2027-01-01T21:00:00Z');
assert.equal(CANADA_NEWS_FETCH_SNAPSHOT.hour, '21:00 UTC');
assert.equal(CANADA_NEWS_FETCH_SNAPSHOT.date, '2027-01-01');
assert.equal(CANADA_NEWS_FETCH_SNAPSHOT.fetchedAt, CANADA_NEWS_UPDATED_AT);
assert.equal(CANADA_NEWS_FETCH_SNAPSHOT.method, 'urllib');
assert.ok(CANADA_NEWS_UPDATED_AT.startsWith('2027-01-01'));
assert.notEqual(CANADA_NEWS_UPDATED_AT, '2027-01-01T20:00:00Z');
assert.notEqual(CANADA_NEWS_UPDATED_AT, '2027-01-01T19:00:00Z');
assert.notEqual(CANADA_NEWS_UPDATED_AT, '2027-01-01T18:00:00Z');
assert.notEqual(CANADA_NEWS_FETCH_SNAPSHOT.hour, '20:00 UTC');
assert.notEqual(CANADA_NEWS_FETCH_SNAPSHOT.hour, '19:00 UTC');
assert.notEqual(CANADA_NEWS_FETCH_SNAPSHOT.hour, '18:00 UTC');
assert.notEqual(CANADA_NEWS_FETCH_SNAPSHOT.date, '2026-12-31');

assert.equal(CANADA_NEWS_FETCH_SNAPSHOT.fta.status, 'In negotiations');
assert.equal(CANADA_NEWS_FETCH_SNAPSHOT.fta.httpStatus, 200);
assert.equal(CANADA_NEWS_FETCH_SNAPSHOT.fta.bytes, 25990);
assert.equal(CANADA_NEWS_FETCH_SNAPSHOT.ftaConsult.twoWayTradeCadBillion, 4.3);
assert.equal(CANADA_NEWS_FETCH_SNAPSHOT.pmo.lastModified, 'Fri, 01 Jan 2027 07:23:49 GMT');
assert.equal(CANADA_NEWS_FETCH_SNAPSHOT.pmo.bytes, 51242);
assert.match(CANADA_NEWS_FETCH_SNAPSHOT.pmo.round1, /Ankara/);

assert.equal(CANADA_NEWS_FETCH_SNAPSHOT.expressEntryJson.latestDraw, 461);
assert.equal(CANADA_NEWS_FETCH_SNAPSHOT.expressEntryJson.invitations, 500);
assert.equal(CANADA_NEWS_FETCH_SNAPSHOT.expressEntryJson.crs, 518);
assert.equal(CANADA_NEWS_FETCH_SNAPSHOT.expressEntryJson.rounds, 462);
assert.equal(CANADA_NEWS_FETCH_SNAPSHOT.expressEntryJson.bytes, 755093);
assert.equal(
  CANADA_NEWS_FETCH_SNAPSHOT.expressEntryJson.drawName,
  'Researchers with Canadian Work Experience, 2026-Version 2',
);
assert.equal(
  CANADA_NEWS_FETCH_SNAPSHOT.expressEntryJson.drawDateTime,
  'December 17, 2026 at 11:58:56 UTC',
);
assert.equal(CANADA_NEWS_FETCH_SNAPSHOT.expressEntryJson.previousDraw, 460);
assert.equal(CANADA_NEWS_FETCH_SNAPSHOT.expressEntryChanges.lastModified, 'Fri, 01 Jan 2027 15:26:42 GMT');
assert.equal(CANADA_NEWS_FETCH_SNAPSHOT.expressEntryChanges.bytes, 36092);
assert.equal(CANADA_NEWS_FETCH_SNAPSHOT.expressEntryRounds.lastModified, 'Fri, 01 Jan 2027 15:01:17 GMT');
assert.equal(CANADA_NEWS_FETCH_SNAPSHOT.expressEntryRounds.bytes, 142158);

assert.equal(CANADA_NEWS_FETCH_SNAPSHOT.levels.permanentResidents, 380000);
assert.equal(CANADA_NEWS_FETCH_SNAPSHOT.levels.temporaryResidents, 370000);
assert.equal(CANADA_NEWS_FETCH_SNAPSHOT.levels.lastModified, 'Fri, 01 Jan 2027 15:42:23 GMT');
assert.equal(CANADA_NEWS_FETCH_SNAPSHOT.levels.bytes, 40557);
assert.equal(CANADA_NEWS_FETCH_SNAPSHOT.levelsSupplementary.lastModified, 'Fri, 01 Jan 2027 15:16:40 GMT');
assert.equal(CANADA_NEWS_FETCH_SNAPSHOT.levelsSupplementary.bytes, 52015);
assert.equal(CANADA_NEWS_FETCH_SNAPSHOT.workerRetention.lastModified, 'Fri, 01 Jan 2027 15:13:56 GMT');
assert.equal(CANADA_NEWS_FETCH_SNAPSHOT.workerRetention.bytes, 33188);

assert.equal(en[0].title, 'Canada–Türkiye FTA round 1 held in Ankara');
assert.equal(tr[0].title, 'Kanada–Türkiye STA 1. turu Ankara’da yapıldı');
assert.equal(en[1].title, 'Express Entry last draw now #461');
assert.equal(tr[1].title, 'Express Entry son çekiliş artık #461');
assert.equal(en[2].title, '2027–2029 plan: 380,000 PR a year');
assert.equal(tr[2].title, '2027–2029 planı: yılda 380.000 daimi oturum');

assert.ok(enText.includes('in negotiations'));
assert.ok(enText.includes('$4.3 billion'));
assert.ok(enText.includes('#461'));
assert.ok(enText.includes('500 invitations'));
assert.ok(enText.includes('CRS 518'));
assert.ok(enText.includes('380,000'));
assert.ok(enText.includes('370,000'));
assert.ok(enText.includes('21:00 UTC'));
assert.ok(enText.includes('January 1, 2027'));
assert.ok(!enText.includes('20:00 UTC'));
assert.ok(!enText.includes('19:00 UTC'));
assert.ok(!enText.includes('18:00 UTC'));
assert.ok(!enText.includes('December 31, 2026,'));
assert.ok(!enText.includes('HTTP/2'));
assert.ok(!enText.includes('wget'));
assert.ok(!enText.includes('urllib'));
assert.ok(!enText.includes('curl HTTP'));
assert.ok(enText.length < 4000, 'Homepage copy must stay news, not fetch logs');
assert.ok(trText.length < 4000, 'Turkish homepage copy must stay news, not fetch logs');

assert.ok(trText.includes('müzakereler sürüyor'));
assert.ok(trText.includes('4,3 milyar'));
assert.ok(trText.includes('#461'));
assert.ok(trText.includes('380.000'));
assert.ok(trText.includes('370.000'));
assert.ok(trText.includes('1 Ocak 2027 21:00 UTC'));
assert.ok(!trText.includes('20:00 UTC'));
assert.ok(!trText.includes('19:00 UTC'));
assert.ok(!trText.includes('18:00 UTC'));
assert.ok(!trText.includes('31 Aralık 2026'));
assert.ok(!trText.includes('HTTP/2'));

assert.ok(tr[0].content.includes('1 Ocak 2027 21:00 UTC'));
assert.ok(!tr[0].content.includes('itibarıyla'));
assert.ok(tr[1].content.includes('1 Ocak 2027 21:00 UTC itibarıyla'));
assert.ok(tr[2].content.includes('1 Ocak 2027 21:00 UTC itibarıyla'));
assert.ok(en[1].content.includes('As of 21:00 UTC on January 1, 2027'));
assert.ok(en[2].content.includes('as of 21:00 UTC on January 1, 2027'));

assert.equal(en[0].link, CANADA_NEWS_SOURCES.fta);
assert.equal(en[1].link, CANADA_NEWS_SOURCES.expressEntryChanges);
assert.equal(en[2].link, CANADA_NEWS_SOURCES.levelsPlan);
assert.ok(en[0].url.startsWith('https://images.unsplash.com/'));
assert.equal(en[0].category, 'Trade');
assert.equal(tr[0].category, 'Ticaret');
assert.equal(en[1].category, 'Immigration');
assert.equal(tr[1].category, 'Göçmenlik');

assert.match(newsImageForCategory('Immigration'), /unsplash/);
assert.match(newsImageForCategory('Göçmenlik'), /unsplash/);
assert.match(newsImageForCategory('Trade'), /unsplash/);
assert.match(newsImageForCategory('Community'), /unsplash/);
assert.notEqual(newsImageForCategory('Immigration'), newsImageForCategory('Trade'));

const converted = toNewsBannerItem({
  id: 'n1',
  title: 'Test headline',
  desc: 'Short',
  category: 'Immigration',
});
assert.equal(converted.type, 'news');
assert.equal(converted.mediaType, 'image');
assert.ok(converted.url);

const adsOnly = combineBannerItems(
  [{ id: 'ad1', title: 'Sponsor', type: 'image' }],
  en,
  false,
);
assert.equal(adsOnly.length, 1);
assert.equal(adsOnly[0].type, 'ad');

const mixed = combineBannerItems(
  [{ id: 'ad1', title: 'Sponsor', type: 'image' }],
  en,
  true,
);
assert.equal(mixed.length, 4);
assert.equal(mixed[0].type, 'news');
assert.equal(mixed[3].type, 'ad');
assert.equal(mixed[0].title, en[0].title);

const deduped = combineBannerItems(
  [{ id: 'b1', title: en[0].title, type: 'news' }],
  en,
  true,
);
assert.equal(deduped.length, 3);
assert.ok(deduped.every((item) => item.title.trim()));
assert.equal(deduped.filter((item) => item.title === en[0].title).length, 1);

const emptySkipped = combineBannerItems(
  [{ id: 'ad1', title: 'Sponsor', type: 'video' }],
  [{ id: 'blank', title: '   ' }, ...en],
  true,
);
assert.ok(emptySkipped.every((item) => item.title.trim()));

console.log('canadaNews 21:00 UTC January 1, 2027 snapshot ok');
