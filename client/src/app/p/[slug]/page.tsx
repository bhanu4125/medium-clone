import { ArticleView } from '@/components/reader/ArticleView';

interface ArticlePageProps {
  params: { slug: string };
}

export default function ArticlePage({ params }: ArticlePageProps) {
  return <ArticleView slug={params.slug} />;
}

