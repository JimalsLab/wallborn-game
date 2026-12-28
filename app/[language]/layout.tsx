import '../globals.css';
import { notFound } from 'next/navigation';
import { languageByRoute, languages } from '../site-copy';
import { localizedMetadata } from '../localized-metadata';
type Props = { params: Promise<{ language: string }> };
export const dynamicParams = false;
export function generateStaticParams() { return languages.map((l) => ({ language: l.route })); }
export async function generateMetadata({ params }: Props) {
  const language = languageByRoute((await params).language);
  if (!language) notFound();
  return localizedMetadata(language.id);
}
export default async function LocaleLayout({ children, params }: Readonly<Props & { children: React.ReactNode }>) {
  const language = languageByRoute((await params).language);
  if (!language) notFound();
  return <html lang={language.html}><body>{children}</body></html>;
}
