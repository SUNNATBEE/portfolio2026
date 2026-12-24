import type { Metadata } from 'next';
import PrivacyPage from '@/components/PrivacyPage';
import { buildPrivacyMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPrivacyMetadata('en');

export default function Page() {
  return <PrivacyPage locale="en" />;
}
