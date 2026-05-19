// src/database/seed.ts
import 'reflect-metadata'
import { AppDataSource } from './data-source'
import { Product } from '../products/product.entity'
import { seedHousePlans } from '../seeds/house-plan.seed'


async function seed() {
  await AppDataSource.initialize()
  console.log('📦 Database ulandi')

  // ====== PRODUCTS ======
  const repo = AppDataSource.getRepository(Product)
  const count = await repo.count()
  
  if (count > 0) {
    console.log(`✅ Allaqachon ${count} ta mahsulot bor`)
  } else {
    await repo.save([
      // ... yuqoridagi 22 ta mahsulot
    ])
    console.log('✅ 22 ta mahsulot saqlandi!')
  }

  // ====== HOUSE PLANS ======
  await seedHousePlans(AppDataSource)

  await AppDataSource.destroy()
  console.log('🎉 Seed muvaffaqiyatli tugadi!')
}

seed().catch(console.error)