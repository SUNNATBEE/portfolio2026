import type { Metadata } from 'next';
import AnswerPage from '@/components/AnswerPage';
import { buildAnswerMetadata } from '@/lib/seo';

export const metadata: Metadata = buildAnswerMetadata('ai-integration-tashkent', 'en');

export default function Page() {
  return <AnswerPage slug="ai-integration-tashkent" locale="en" />;
}
