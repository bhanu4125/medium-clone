import { FeedStream } from '@/components/feed/FeedStream';
import { RightRail } from '@/components/layout/RightRail';

export default function HomePage() {
  return (
    <div className="mx-auto flex max-w-6xl flex-col gap-10 px-4 py-4 sm:px-6 lg:flex-row">
      <FeedStream />
      <RightRail />
    </div>
  );
}
