import type { Metadata } from 'next';
import AnswerPage from '@/components/AnswerPage';
import { buildAnswerMetadata } from '@/lib/seo';

export const metadata: Metadata = buildAnswerMetadata('how-to-choose-an-ai-specialist-in-tashkent', 'en');

export default function Page() {
  return <AnswerPage slug="how-to-choose-an-ai-specialist-in-tashkent" locale="en" />;
}
