import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import AnswerPage from '@/components/AnswerPage';
import { buildAnswerMetadata } from '@/lib/seo';
import { isLocale } from '@/lib/i18n';

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  return isLocale(locale) ? buildAnswerMetadata('how-to-choose-an-ai-specialist-in-tashkent', locale) : {};
}

export default async function Page({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return <AnswerPage slug="how-to-choose-an-ai-specialist-in-tashkent" locale={locale} />;
}
