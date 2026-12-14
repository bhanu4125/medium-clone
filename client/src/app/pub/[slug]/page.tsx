import { PublicationHub } from '@/components/publications/PublicationHub';

interface PublicationPageProps {
  params: { slug: string };
}

export default function PublicationPage({ params }: PublicationPageProps) {
  return <PublicationHub slug={params.slug} />;
}
