import {
  ArticleStatus,
  HighlightColor,
  MembershipTier,
  NotificationType,
  PrismaClient,
} from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

const EDITORIAL_ARTICLES = [
  {
    title: 'What Should Programmers Do While the AI Writes Code?',
    subtitle: 'Why architectural judgment, debugging intuition, and systems thinking matter more than typing speed.',
    slug: 'what-should-programmers-do-while-ai-writes-code',
    isMemberOnly: true,
    isFeatured: true,
    isStaffPick: true,
  },
  {
    title: '6 technical skills every data engineer should have',
    subtitle: 'From incremental CDC pipelines to columnar storage tuning and idempotent backfills.',
    slug: '6-technical-skills-every-data-engineer-should-have',
    isMemberOnly: true,
    isFeatured: true,
    isStaffPick: true,
  },
  {
    title: 'How I Build AI Projects From Scratch',
    subtitle: 'A pragmatic blueprint for eval harnesses, structured outputs, and latency budgets.',
    slug: 'how-i-build-ai-projects-from-scratch',
    isMemberOnly: false,
    isFeatured: true,
    isStaffPick: true,
  },
  {
    title: 'Designing Dark Editorial Interfaces That Breathe',
    subtitle: 'Why #121212 surfaces, restrained contrast, and serif rhythm make long-form reading effortless.',
    slug: 'designing-dark-editorial-interfaces-that-breathe',
    isMemberOnly: true,
    isFeatured: true,
    isStaffPick: false,
  },
  {
    title: 'Zero-Bloat TypeScript Monorepos at Scale',
    subtitle: 'Lessons from structuring 25,000+ lines of strict TypeScript with co-located tests.',
    slug: 'zero-bloat-typescript-monorepos-at-scale',
    isMemberOnly: false,
    isFeatured: true,
    isStaffPick: false,
  },
  {
    title: 'Why PostgreSQL Remains the Quiet Workhorse of Modern Apps',
    subtitle: 'Transactions, JSONB, partial indexes, and predictable operational ergonomics.',
    slug: 'why-postgresql-remains-quiet-workhorse',
    isMemberOnly: false,
    isFeatured: false,
    isStaffPick: false,
  },
  {
    title: 'The Case for Boring Frontend State Management',
    subtitle: 'How small Zustand slices beat sprawling global event buses.',
    slug: 'case-for-boring-frontend-state-management',
    isMemberOnly: true,
    isFeatured: false,
    isStaffPick: false,
  },
  {
    title: 'Latency Budgets for Interactive Editorial Products',
    subtitle: 'Keeping p95 interactions under 50ms with optimistic updates and edge caching.',
    slug: 'latency-budgets-for-interactive-editorial-products',
    isMemberOnly: true,
    isFeatured: false,
    isStaffPick: false,
  },
  {
    title: 'Typography Is 95% of Web Design',
    subtitle: 'Revisiting Oliver Reichenstein’s classic thesis for high-DPI dark displays.',
    slug: 'typography-is-95-percent-of-web-design',
    isMemberOnly: false,
    isFeatured: false,
    isStaffPick: false,
  },
  {
    title: 'Writing Postmortems That Actually Prevent Incidents',
    subtitle: 'Moving past blame toward systemic guardrails and testable invariants.',
    slug: 'writing-postmortems-that-prevent-incidents',
    isMemberOnly: true,
    isFeatured: false,
    isStaffPick: false,
  },
  {
    title: 'Server Components vs Client Islands in Next.js 14',
    subtitle: 'Drawing clean serialization boundaries without sacrificing interactivity.',
    slug: 'server-components-vs-client-islands-nextjs-14',
    isMemberOnly: false,
    isFeatured: false,
    isStaffPick: false,
  },
  {
    title: 'Designing Rate Limiters That Protect Without Punishing',
    subtitle: 'Token buckets, sliding windows, and graceful retry-after headers.',
    slug: 'designing-rate-limiters-that-protect',
    isMemberOnly: true,
    isFeatured: false,
    isStaffPick: false,
  },
  {
    title: 'Inside Medium’s Multi-Clap Interaction Physics',
    subtitle: 'Spring curves, optimistic increments, and atomic database transactions.',
    slug: 'inside-mediums-multi-clap-interaction-physics',
    isMemberOnly: false,
    isFeatured: false,
    isStaffPick: false,
  },
  {
    title: 'Test Co-Location: The Best Refactoring Insurance',
    subtitle: 'Why keeping *.test.ts next to every module keeps coverage honest.',
    slug: 'test-co-location-best-refactoring-insurance',
    isMemberOnly: false,
    isFeatured: false,
    isStaffPick: false,
  },
  {
    title: 'Crafting Calm Notifications for Knowledge Workers',
    subtitle: 'Designing notification feeds that inform without hijacking attention.',
    slug: 'crafting-calm-notifications-for-knowledge-workers',
    isMemberOnly: true,
    isFeatured: false,
    isStaffPick: false,
  },
];

async function main(): Promise<void> {
  const passwordHash = await bcrypt.hash('MediumDemo2026!', 12);

  const authorSpecs = [
    { email: 'elena@medium.local', username: 'elenarostova', name: 'Elena Rostova', tier: MembershipTier.FRIEND_OF_MEDIUM, verified: true },
    { email: 'marcus@medium.local', username: 'marcusvance', name: 'Marcus Vance', tier: MembershipTier.MEMBER, verified: true },
    { email: 'demo@medium.local', username: 'demoreader', name: 'Alex Mercer', tier: MembershipTier.FREE, verified: false },
    { email: 'priya@medium.local', username: 'priyanair', name: 'Priya Nair', tier: MembershipTier.MEMBER, verified: true },
    { email: 'lucas@medium.local', username: 'lucaswright', name: 'Lucas Wright', tier: MembershipTier.FRIEND_OF_MEDIUM, verified: true },
    { email: 'hana@medium.local', username: 'hanakim', name: 'Hana Kim', tier: MembershipTier.MEMBER, verified: false },
    { email: 'omar@medium.local', username: 'omarzayed', name: 'Omar Zayed', tier: MembershipTier.MEMBER, verified: true },
    { email: 'sofia@medium.local', username: 'sofiachen', name: 'Sofia Chen', tier: MembershipTier.FREE, verified: false },
  ];

  const users = await Promise.all(
    authorSpecs.map((spec) =>
      prisma.user.upsert({
        where: { email: spec.email },
        update: {},
        create: {
          email: spec.email,
          username: spec.username,
          name: spec.name,
          passwordHash,
          bio: `${spec.name} writes about software craft, architecture, and editorial design.`,
          isVerified: spec.verified,
          membershipTier: spec.tier,
        },
      }),
    ),
  );

  const pubSpecs = [
    { name: 'The Craft of Software', slug: 'the-craft-of-software', ownerId: users[0]!.id },
    { name: 'AI Engineering Weekly', slug: 'ai-engineering-weekly', ownerId: users[3]!.id },
    { name: 'Data & Pipelines', slug: 'data-and-pipelines', ownerId: users[4]!.id },
    { name: 'Dark Mode Chronicles', slug: 'dark-mode-chronicles', ownerId: users[1]!.id },
  ];

  const publications = await Promise.all(
    pubSpecs.map((pub) =>
      prisma.publication.upsert({
        where: { slug: pub.slug },
        update: {},
        create: {
          name: pub.name,
          slug: pub.slug,
          tagline: `Curated essays from ${pub.name}`,
          description: `Independent writing and deep technical guides published in ${pub.name}.`,
          ownerId: pub.ownerId,
        },
      }),
    ),
  );

  const tagSpecs = [
    { name: 'Software Engineering', slug: 'software-engineering' },
    { name: 'Programming', slug: 'programming' },
    { name: 'Data Science', slug: 'data-science' },
    { name: 'AI', slug: 'ai' },
    { name: 'Design Systems', slug: 'design-systems' },
  ];

  const tags = await Promise.all(
    tagSpecs.map((t) =>
      prisma.tag.upsert({ where: { slug: t.slug }, update: {}, create: t }),
    ),
  );

  for (let i = 0; i < EDITORIAL_ARTICLES.length; i += 1) {
    const spec = EDITORIAL_ARTICLES[i]!;
    const author = users[i % users.length]!;
    const pub = publications[i % publications.length]!;
    const tag = tags[i % tags.length]!;

    const article = await prisma.article.upsert({
      where: { slug: spec.slug },
      update: {},
      create: {
        title: spec.title,
        subtitle: spec.subtitle,
        slug: spec.slug,
        content: `${spec.subtitle}\n\nLong-form editorial essay exploring practical engineering patterns, measured trade-offs, and maintainable architecture.`,
        excerpt: spec.subtitle,
        readingTimeMins: 5 + (i % 6),
        status: ArticleStatus.PUBLISHED,
        isMemberOnly: spec.isMemberOnly,
        isFeatured: spec.isFeatured,
        isStaffPick: spec.isStaffPick,
        isPinned: i === 0,
        publishedAt: new Date(Date.now() - 1000 * 60 * 60 * 12 * (i + 1)),
        authorId: author.id,
        publicationId: pub.id,
        tags: { connect: [{ id: tag.id }] },
      },
    });

    if (i === 0) {
      await prisma.highlight.create({
        data: {
          articleId: article.id,
          userId: users[2]!.id,
          quote: spec.subtitle,
          note: 'Key architectural takeaway',
          color: HighlightColor.YELLOW,
          startPos: 0,
          endPos: spec.subtitle.length,
        },
      });

      await prisma.comment.create({
        data: {
          articleId: article.id,
          userId: users[1]!.id,
          body: 'Spot on—code review and system boundaries are the real bottleneck now.',
        },
      });
    }

    for (let dayOffset = 0; dayOffset < 30; dayOffset += 1) {
      const date = new Date();
      date.setUTCHours(0, 0, 0, 0);
      date.setUTCDate(date.getUTCDate() - dayOffset);

      await prisma.articleDailyStat.upsert({
        where: { articleId_date: { articleId: article.id, date } },
        update: {},
        create: {
          articleId: article.id,
          date,
          views: 80 + ((i + dayOffset) % 140),
          reads: 45 + ((i + dayOffset) % 85),
          claps: 12 + ((i + dayOffset) % 30),
        },
      });
    }
  }

  await prisma.notification.create({
    data: {
      type: NotificationType.SYSTEM,
      message: 'Welcome to Medium! Explore 15+ curated editorial stories.',
      userId: users[2]!.id,
      actorId: users[0]!.id,
    },
  });

  console.warn('Expanded editorial catalog seeded successfully.');
}

main()
  .catch((error) => {
    console.error('Seed failed:', error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
