import type { Metadata } from 'next';
import AnswerPage from '@/components/AnswerPage';
import { buildAnswerMetadata } from '@/lib/seo';

export const metadata: Metadata = buildAnswerMetadata('what-is-an-ai-specialist', 'en');

export default function Page() {
  return <AnswerPage slug="what-is-an-ai-specialist" locale="en" />;
}
