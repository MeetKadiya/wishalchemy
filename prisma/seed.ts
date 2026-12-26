import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";
import { OCCASION_CATEGORIES, SITE_CONFIG, TIER_SPECS } from "../src/config/site";
import { TEMPLATE_CATALOG } from "../src/templates/catalog";

const prisma = new PrismaClient();

async function main() {
  await prisma.platformSettings.upsert({
    where: { id: "default" },
    create: {
      id: "default",
      hostingDurationDays: SITE_CONFIG.hostingPolicy.defaultDurationDays,
      editLimitPerWish: SITE_CONFIG.hostingPolicy.defaultEditLimit,
      taxRateInPercent: 0,
      taxRateIntlPercent: 0,
    },
    update: {},
  });

  const categoryMap = new Map<string, string>();
  for (let i = 0; i < OCCASION_CATEGORIES.length; i++) {
    const cat = OCCASION_CATEGORIES[i];
    const record = await prisma.category.upsert({
      where: { slug: cat.slug },
      create: {
        slug: cat.slug,
        name: cat.name,
        description: cat.description,
        accent: cat.accent,
        sortOrder: i,
      },
      update: {
        name: cat.name,
        description: cat.description,
        accent: cat.accent,
        sortOrder: i,
      },
    });
    categoryMap.set(cat.slug, record.id);
  }

  for (const tpl of TEMPLATE_CATALOG) {
    const categoryId = categoryMap.get(tpl.categorySlug);
    if (!categoryId) continue;

    const record = await prisma.template.upsert({
      where: { slug: tpl.slug },
      create: {
        slug: tpl.slug,
        name: tpl.name,
        shortSummary: tpl.shortSummary,
        description: tpl.description,
        tier: tpl.tier,
        categoryId,
        maxPhotos: tpl.maxPhotos,
        sceneCount: tpl.sceneCount,
        featured: tpl.featured,
        trending: tpl.trending,
        currentVersion: tpl.version,
        accentColor: tpl.palette.primary,
      },
      update: {
        name: tpl.name,
        shortSummary: tpl.shortSummary,
        description: tpl.description,
        tier: tpl.tier,
        categoryId,
        maxPhotos: tpl.maxPhotos,
        sceneCount: tpl.sceneCount,
        featured: tpl.featured,
        trending: tpl.trending,
        accentColor: tpl.palette.primary,
      },
    });

    await prisma.templateVersion.upsert({
      where: {
        templateId_version: {
          templateId: record.id,
          version: tpl.version,
        },
      },
      create: {
        templateId: record.id,
        version: tpl.version,
        configuration: tpl as unknown as object,
        isActive: true,
      },
      update: {
        configuration: tpl as unknown as object,
      },
    });

    const tierSpec = TIER_SPECS[tpl.tier];
    for (const region of ["IN", "INTL"] as const) {
      await prisma.regionalPrice.upsert({
        where: {
          templateId_region: { templateId: record.id, region },
        },
        create: {
          templateId: record.id,
          region,
          currency: tierSpec.prices[region].currency,
          amountMinor: tierSpec.prices[region].amountMinor,
          active: true,
        },
        update: {
          currency: tierSpec.prices[region].currency,
          amountMinor: tierSpec.prices[region].amountMinor,
        },
      });
    }
  }

  await prisma.coupon.upsert({
    where: { code: "WELCOME10" },
    create: {
      code: "WELCOME10",
      discountType: "PERCENT",
      discountValue: 10,
      active: true,
    },
    update: {},
  });

  if (process.env.ADMIN_EMAIL && process.env.ADMIN_PASSWORD) {
    const passwordHash = await bcrypt.hash(process.env.ADMIN_PASSWORD, 12);
    await prisma.user.upsert({
      where: { email: process.env.ADMIN_EMAIL.toLowerCase() },
      create: {
        email: process.env.ADMIN_EMAIL.toLowerCase(),
        name: "WishAlchemy Admin",
        passwordHash,
        role: "ADMIN",
      },
      update: { role: "ADMIN" },
    });
  }

  console.log(`Seeded ${OCCASION_CATEGORIES.length} categories and ${TEMPLATE_CATALOG.length} templates.`);
}

main()
  .catch((err) => {
    console.error(err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
