import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding database...');
  
  // Clean existing data in correct order (Task first due to FK)
  await prisma.task.deleteMany();
  await prisma.category.deleteMany();

  // Create Categories first
  const workCategory = await prisma.category.create({
    data: { name: 'Work' }
  });
  
  const personalCategory = await prisma.category.create({
    data: { name: 'Personal' }
  });

  const tasks = [
    { title: 'Finish coding test', description: 'Complete the REST API task', status: 'IN_PROGRESS', categoryId: workCategory.id },
    { title: 'Buy groceries', description: 'Milk, eggs, and bread', status: 'TODO', categoryId: personalCategory.id },
    { title: 'Morning run', description: '5km jog', status: 'DONE', categoryId: personalCategory.id },
  ];

  for (const task of tasks) {
    await prisma.task.create({ data: task });
  }

  console.log('Database seeded successfully with Categories.');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
