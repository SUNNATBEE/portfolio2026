import type { Metadata } from 'next';
import AnswerPage from '@/components/AnswerPage';
import { buildAnswerMetadata } from '@/lib/seo';

export const metadata: Metadata = buildAnswerMetadata('it-project-manager-tashkent', 'en');

export default function Page() {
  return <AnswerPage slug="it-project-manager-tashkent" locale="en" />;
}
