import type { Metadata } from 'next';
import AnswerPage from '@/components/AnswerPage';
import { buildAnswerMetadata } from '@/lib/seo';

export const metadata: Metadata = buildAnswerMetadata('ai-agents-tashkent', 'en');

export default function Page() {
  return <AnswerPage slug="ai-agents-tashkent" locale="en" />;
}
