import { PrismaClient, Role, Plan, MetricType, PaymentStatus } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main(): Promise<void> {
  console.log('🌱 Seeding database...');

  // Tenant
  const tenant = await prisma.tenant.upsert({
    where: { slug: 'acme-demo' },
    update: {},
    create: {
      name: 'Acme Demo Ltda',
      slug: 'acme-demo',
      plan: Plan.PRO,
    },
  });

  // Admin user
  const hashedPassword = await bcrypt.hash('Admin@123456', 12);
  const user = await prisma.user.upsert({
    where: { email: 'admin@pulseanalytics.dev' },
    update: {},
    create: {
      email: 'admin@pulseanalytics.dev',
      name: 'Gustavo Admin',
      password: hashedPassword,
      role: Role.OWNER,
      emailVerified: true,
      tenantId: tenant.id,
    },
  });

  // Sample metrics
  const now = new Date();
  const metricData = [
    { type: MetricType.REVENUE, value: 48250.75 },
    { type: MetricType.USERS, value: 1284 },
    { type: MetricType.ORDERS, value: 3421 },
    { type: MetricType.CONVERSION, value: 3.84 },
  ];

  for (let i = 0; i < 12; i++) {
    const date = new Date(now);
    date.setMonth(now.getMonth() - i);
    for (const m of metricData) {
      await prisma.metric.create({
        data: {
          tenantId: tenant.id,
          type: m.type,
          value: i === 0 ? m.value : m.value * (1 - i * 0.04 + Math.random() * 0.06),
          recordedAt: date,
        },
      });
    }
  }

  // Sample payment
  await prisma.payment.create({
    data: {
      userId: user.id,
      tenantId: tenant.id,
      amount: 14900,
      currency: 'brl',
      status: PaymentStatus.SUCCEEDED,
      description: 'Pro plan - monthly',
    },
  });

  console.log('✅ Seed complete');
  console.log('   Tenant:', tenant.slug);
  console.log('   User:  admin@pulseanalytics.dev / Admin@123456');
}

main()
  .catch((e) => {
    console.error('❌ Seed failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
