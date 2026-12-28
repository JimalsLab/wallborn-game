import Home from '../home';
import { notFound } from 'next/navigation';
import { languageByRoute } from '../site-copy';
export default async function Page({ params }: { params: Promise<{ language: string }> }) {
  const language = languageByRoute((await params).language);
  if (!language) notFound();
  return <Home lang={language.id} />;
}
