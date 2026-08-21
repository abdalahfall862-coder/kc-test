import { PrismaClient } from '@prisma/client'
import { hash } from 'bcrypt'

const prisma = new PrismaClient()

async function main() {
  // Create categories
  await prisma.category.createMany({
    data: [
      { name: 'Lunettes de vue', slug: 'lunettes-de-vue', description: 'Lunettes de vue pour homme, femme et enfant' },
      { name: 'Lunettes de soleil', slug: 'lunettes-de-soleil', description: 'Lunettes de soleil tendance et protectrices' },
      { name: 'Lunettes enfants', slug: 'lunettes-enfants', description: 'Lunettes adaptées aux enfants' },
      { name: 'Accessoires', slug: 'accessoires', description: 'Étuis, ficelles, produits d\'entretien' },
    ],
    skipDuplicates: true,
  })

  // Create brands
  await prisma.brand.createMany({
    data: [
      { name: 'Ray-Ban', slug: 'ray-ban' },
      { name: 'Oakley', slug: 'oakley' },
      { name: 'Gucci', slug: 'gucci' },
      { name: 'Tom Ford', slug: 'tom-ford' },
      { name: 'Prada', slug: 'prada' },
      { name: 'Dior', slug: 'dior' },
    ],
    skipDuplicates: true,
  })

  // Create admin user
  const hashedPassword = await hash('admin123', 10)
  await prisma.user.upsert({
    where: { email: 'admin@lunetterie.com' },
    update: {},
    create: {
      email: 'admin@lunetterie.com',
      name: 'Admin',
      password: hashedPassword,
      role: 'ADMIN',
      emailVerified: new Date(),
    },
  })

  console.log('Database seeded successfully!')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
