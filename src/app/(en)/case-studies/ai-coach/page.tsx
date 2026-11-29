import type { Metadata } from 'next';
import CaseStudy from '@/components/CaseStudy';
import { buildCaseMetadata } from '@/lib/seo';

export const metadata: Metadata = buildCaseMetadata('en');

export default function AiCoachCasePage() {
  return <CaseStudy locale="en" />;
}
