import bundledBannerNews from '../public/banner-news.json' with { type: 'json' };

export type BannerNewsFeedItem = {
  id: string;
  category: string;
  link: string;
  imageUrl?: string;
  titleEn: string;
  titleTr: string;
  descEn: string;
  descTr: string;
  contentEn: string;
  contentTr: string;
};

export type BannerNewsFeed = {
  updatedAt: string;
  items: BannerNewsFeedItem[];
};

export type LocalizedBannerNews = {
  id: string;
  title: string;
  desc: string;
  content: string;
  category: string;
  link: string;
  url: string;
};

export type CombinedBannerItem = {
  id: string;
  title: string;
  url: string;
  type: 'news' | 'ad';
  link: string;
  active: boolean;
  desc?: string;
  content?: string;
  category?: string;
  mediaType?: string;
};

export function bannerImageForCategory(category: string): string {
  const cat = (category || '').toLowerCase();
  if (cat.includes('immig') || cat.includes('göç')) {
    return 'https://images.unsplash.com/photo-1544013589-444e26c6d044?auto=format&fit=crop&w=1200&q=80';
  }
  if (cat.includes('econ') || cat.includes('fin') || cat.includes('ekon') || cat.includes('para')) {
    return 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1200&q=80';
  }
  if (cat.includes('comm') || cat.includes('topluluk') || cat.includes('cult') || cat.includes('kült')) {
    return 'https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&w=1200&q=80';
  }
  return 'https://images.unsplash.com/photo-1503424886307-b090341d25d1?auto=format&fit=crop&w=1200&q=80';
}

export function localizeBannerNews(
  items: BannerNewsFeedItem[],
  lang: 'en' | 'tr',
): LocalizedBannerNews[] {
  return items
    .filter((item) => item && (lang === 'en' ? item.titleEn : item.titleTr))
    .map((item) => ({
      id: item.id,
      title: lang === 'en' ? item.titleEn : item.titleTr,
      desc: lang === 'en' ? item.descEn : item.descTr,
      content: lang === 'en' ? item.contentEn : item.contentTr,
      category: item.category,
      link: item.link || '#',
      url: item.imageUrl || bannerImageForCategory(item.category),
    }));
}

export function bundledBannerNewsFeed(): BannerNewsFeed {
  return bundledBannerNews as BannerNewsFeed;
}

export async function fetchBannerNewsFeed(): Promise<BannerNewsFeed | null> {
  try {
    const res = await fetch('/banner-news.json', { cache: 'no-store' });
    if (res.ok) {
      const data = (await res.json()) as BannerNewsFeed;
      if (data && Array.isArray(data.items) && data.items.length > 0) {
        return data;
      }
    }
  } catch {
    // Fall through to the bundled feed so banners still render offline.
  }
  const bundled = bundledBannerNewsFeed();
  return bundled.items?.length ? bundled : null;
}

export function combineBannerItems(
  activeBanners: Array<Record<string, any>>,
  liveNews: Array<Record<string, any>>,
  includeLiveNews: boolean,
): CombinedBannerItem[] {
  const ads = activeBanners.map((banner) => ({
    ...banner,
    type: banner.type === 'news' ? 'news' : 'ad',
  })) as CombinedBannerItem[];

  if (!includeLiveNews || !liveNews.length) return ads;

  const existingTitles = new Set(
    ads
      .map((banner) => String(banner.title || '').trim().toLowerCase())
      .filter(Boolean),
  );

  const newsItems: CombinedBannerItem[] = liveNews
    .filter((item) => item && String(item.title || '').trim())
    .filter((item) => !existingTitles.has(String(item.title).trim().toLowerCase()))
    .map((item, index) => ({
      id: String(item.id || `live-news-${index}`),
      title: item.title,
      desc: item.desc || '',
      content: item.content || '',
      url: item.url || bannerImageForCategory(item.category || ''),
      type: 'news',
      mediaType: item.mediaType || 'image',
      link: item.link || '#',
      category: item.category || 'News',
      active: true,
    }));

  return [...newsItems, ...ads];
}
