import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import ProjectsPage from '@/components/ProjectsPage';
import { isLocale } from '@/lib/i18n';
import { buildProjectsMetadata } from '@/lib/seo';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return buildProjectsMetadata(locale);
}

export default async function Page({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return <ProjectsPage locale={locale} />;
}
