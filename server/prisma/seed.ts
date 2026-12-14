import { PrismaClient, ArticleStatus, MembershipTier, NotificationType } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main(): Promise<void> {
  const passwordHash = await bcrypt.hash('MediumDemo2026!', 12);

  const elena = await prisma.user.upsert({
    where: { email: 'elena@medium.local' },
    update: {},
    create: {
      email: 'elena@medium.local',
      username: 'elenarostova',
      name: 'Elena Rostova',
      passwordHash,
      bio: 'Staff systems engineer & editorial essayist. Writing about distributed architecture, typography, and craft.',
      avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=160&h=160&fit=crop',
      isVerified: true,
      membershipTier: MembershipTier.FRIEND_OF_MEDIUM,
    },
  });

  const marcus = await prisma.user.upsert({
    where: { email: 'marcus@medium.local' },
    update: {},
    create: {
      email: 'marcus@medium.local',
      username: 'marcusvance',
      name: 'Marcus Vance',
      passwordHash,
      bio: 'Design systems architect and former print typographer exploring digital reading experiences.',
      avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=160&h=160&fit=crop',
      isVerified: true,
      membershipTier: MembershipTier.MEMBER,
    },
  });

  const demoUser = await prisma.user.upsert({
    where: { email: 'demo@medium.local' },
    update: {},
    create: {
      email: 'demo@medium.local',
      username: 'demoreader',
      name: 'Alex Mercer',
      passwordHash,
      bio: 'Curious reader, builder, and weekend writer.',
      avatarUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=160&h=160&fit=crop',
      isVerified: false,
      membershipTier: MembershipTier.FREE,
    },
  });

  const pub = await prisma.publication.upsert({
    where: { slug: 'the-craft-of-software' },
    update: {},
    create: {
      name: 'The Craft of Software',
      slug: 'the-craft-of-software',
      description: 'Deep dives into resilient engineering, editorial UI design, and humane software.',
      avatarUrl: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=160&h=160&fit=crop',
      ownerId: elena.id,
    },
  });

  const tagNames = [
    { name: 'Software Engineering', slug: 'software-engineering' },
    { name: 'Design Systems', slug: 'design-systems' },
    { name: 'TypeScript', slug: 'typescript' },
    { name: 'Architecture', slug: 'architecture' },
    { name: 'Product Craft', slug: 'product-craft' },
  ];

  const tags = await Promise.all(
    tagNames.map((tag) =>
      prisma.tag.upsert({
        where: { slug: tag.slug },
        update: {},
        create: tag,
      }),
    ),
  );

  const article1 = await prisma.article.upsert({
    where: { slug: 'designing-dark-editorial-interfaces-that-breathe' },
    update: {},
    create: {
      title: 'Designing Dark Editorial Interfaces That Breathe',
      subtitle: 'Why #121212 surfaces, restrained contrast, and serif rhythm make long-form reading effortless.',
      slug: 'designing-dark-editorial-interfaces-that-breathe',
      content:
        'Great editorial typography disappears behind the ideas it carries. When designing a dark reading surface, pure black (#000000) creates harsh halation against crisp off-white text. By anchoring the canvas at #121212 and elevating cards to #191919, the eye relaxes into a warm, paper-like rhythm.',
      excerpt: 'Why #121212 surfaces, restrained contrast, and serif rhythm make long-form reading effortless.',
      coverImageUrl: 'https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=1200&h=630&fit=crop',
      readingTimeMins: 6,
      status: ArticleStatus.PUBLISHED,
      isMemberOnly: true,
      publishedAt: new Date(Date.now() - 1000 * 60 * 60 * 12),
      authorId: marcus.id,
      publicationId: pub.id,
      tags: {
        connect: [{ id: tags[1]!.id }, { id: tags[4]!.id }],
      },
    },
  });

  await prisma.article.upsert({
    where: { slug: 'zero-bloat-typescript-monorepos-at-scale' },
    update: {},
    create: {
      title: 'Zero-Bloat TypeScript Monorepos at Scale',
      subtitle: 'Lessons from structuring 25,000+ lines of strict TypeScript with co-located tests.',
      slug: 'zero-bloat-typescript-monorepos-at-scale',
      content:
        'A healthy monorepo starts with strict boundaries. When every module owns its validation, error handling, and unit test suite right next to the implementation, refactoring becomes mechanical rather than terrifying.',
      excerpt: 'Lessons from structuring 25,000+ lines of strict TypeScript with co-located tests.',
      coverImageUrl: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=1200&h=630&fit=crop',
      readingTimeMins: 8,
      status: ArticleStatus.PUBLISHED,
      isMemberOnly: false,
      publishedAt: new Date(Date.now() - 1000 * 60 * 60 * 36),
      authorId: elena.id,
      publicationId: pub.id,
      tags: {
        connect: [{ id: tags[0]!.id }, { id: tags[2]!.id }, { id: tags[3]!.id }],
      },
    },
  });

  await prisma.follow.upsert({
    where: {
      followerId_followingId: {
        followerId: demoUser.id,
        followingId: elena.id,
      },
    },
    update: {},
    create: {
      followerId: demoUser.id,
      followingId: elena.id,
    },
  });

  await prisma.follow.upsert({
    where: {
      followerId_followingId: {
        followerId: demoUser.id,
        followingId: marcus.id,
      },
    },
    update: {},
    create: {
      followerId: demoUser.id,
      followingId: marcus.id,
    },
  });

  const existingList = await prisma.readingList.findFirst({
    where: { userId: demoUser.id, name: 'Reading List' },
  });

  if (!existingList) {
    await prisma.readingList.create({
      data: {
        name: 'Reading List',
        description: 'Saved stories for weekend reading',
        isPrivate: true,
        userId: demoUser.id,
        items: {
          create: [{ articleId: article1.id }],
        },
      },
    });
  }

  await prisma.notification.create({
    data: {
      type: NotificationType.SYSTEM,
      message: 'Welcome to Medium! Explore stories from writers you follow.',
      userId: demoUser.id,
      actorId: elena.id,
      articleId: article1.id,
    },
  });

  console.warn('Database seeded successfully.');
}

main()
  .catch((error) => {
    console.error('Seed failed:', error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

