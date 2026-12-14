import { AuthorProfileView } from '@/components/profile/AuthorProfileView';

interface ProfilePageProps {
  params: { username: string };
}

export default function UserProfilePage({ params }: ProfilePageProps) {
  return <AuthorProfileView username={decodeURIComponent(params.username)} />;
}
