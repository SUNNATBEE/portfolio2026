import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import PrivacyPage from '@/components/PrivacyPage';
import { isLocale } from '@/lib/i18n';
import { buildPrivacyMetadata } from '@/lib/seo';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return buildPrivacyMetadata(locale);
}

export default async function Page({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return <PrivacyPage locale={locale} />;
}
