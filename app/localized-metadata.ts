import type { Metadata } from 'next';
import { copy, languageById, languages, type Lang } from './site-copy';
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? '';
const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000').replace(/\/$/, '');
const socialImage = basePath + '/og.png';
const localeById = { en: 'en_US', fr: 'fr_FR', ru: 'ru_RU', zh_CN: 'zh_CN' } as const;

export function localizedMetadata(lang: Lang): Metadata {
  const t = copy[lang];
  const canonical = siteUrl + '/' + languageById(lang).route + '/';
  const alternates: Record<string, string> = Object.fromEntries(languages.map((l) => [l.html, siteUrl + '/' + l.route + '/']));
  alternates['x-default'] = siteUrl + '/';
  return {
    metadataBase: new URL(siteUrl + '/'),
    title: t.metaTitle,
    description: t.metaDescription,
    alternates: { canonical, languages: alternates },
    icons: { icon: { url: basePath + '/favicon.ico', type: 'image/x-icon' } },
    openGraph: { title: t.metaTitle, description: t.metaSocial, type: 'website', url: canonical,
      locale: localeById[lang], alternateLocale: languages.filter((l) => l.id !== lang).map((l) => localeById[l.id]),
      images: [{ url: socialImage, width: 1536, height: 805, alt: t.metaTitle }] },
    twitter: { card: 'summary_large_image', title: 'WallBorn', description: t.title.join(' '), images: [socialImage] },
  };
}
