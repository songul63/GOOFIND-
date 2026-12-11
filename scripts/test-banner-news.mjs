import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { combineBannerItems, localizeBannerNews } from '../lib/bannerNews.ts';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const feed = JSON.parse(readFileSync(join(root, 'public/banner-news.json'), 'utf8'));

const required = [
  'id',
  'category',
  'link',
  'titleEn',
  'titleTr',
  'descEn',
  'descTr',
  'contentEn',
  'contentTr',
];

if (!feed.updatedAt) throw new Error('banner-news.json is missing updatedAt');
if (!Array.isArray(feed.items) || feed.items.length === 0) {
  throw new Error('banner-news.json must include at least one item');
}

const ids = new Set();
for (const item of feed.items) {
  for (const key of required) {
    if (!String(item[key] || '').trim()) {
      throw new Error(`banner-news item "${item.id || '?'}" is missing ${key}`);
    }
  }
  if (!/^https?:\/\//i.test(item.link)) {
    throw new Error(`banner-news item "${item.id}" has an invalid link`);
  }
  if (ids.has(item.id)) throw new Error(`duplicate banner-news id: ${item.id}`);
  ids.add(item.id);
}

const localizedEn = localizeBannerNews(feed.items, 'en');
const localizedTr = localizeBannerNews(feed.items, 'tr');
if (localizedEn.length !== feed.items.length || localizedTr[0].title !== feed.items[0].titleTr) {
  throw new Error('localizeBannerNews should return bilingual titles');
}

const ads = [{ id: 'ad1', title: localizedEn[0].title, type: 'image', url: '', link: '#', active: true }];
const combinedOn = combineBannerItems(ads, localizedEn, true);
const combinedOff = combineBannerItems(ads, localizedEn, false);

if (combinedOff.length !== 1 || combinedOff[0].type !== 'ad') {
  throw new Error('live news must stay off when includeLiveNews is false');
}
if (combinedOn.length !== ads.length + localizedEn.length - 1) {
  throw new Error('live news should prepend banners and skip duplicate titles');
}
if (combinedOn[0].type !== 'news' || combinedOn[combinedOn.length - 1].type !== 'ad') {
  throw new Error('news items should appear before ads');
}

console.log(`banner-news ok: ${feed.items.length} items, updated ${feed.updatedAt}`);
