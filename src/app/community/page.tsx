import { Metadata } from 'next';
import CommunityPageClient from './CommunityPageClient';

export const metadata: Metadata = {
  title: 'Community Login | Naanal Psych Hub - Join Our Community',
  description: 'Access our exclusive community platform for families, resources, and support networks.',
  keywords: 'community, support group, family resources, mental health community, Chennai',
};

export default function CommunityPage() {
  return <CommunityPageClient />;
}