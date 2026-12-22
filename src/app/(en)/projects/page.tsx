import type { Metadata } from 'next';
import ProjectsPage from '@/components/ProjectsPage';
import { buildProjectsMetadata } from '@/lib/seo';

export const metadata: Metadata = buildProjectsMetadata('en');

export default function Page() {
  return <ProjectsPage locale="en" />;
}
