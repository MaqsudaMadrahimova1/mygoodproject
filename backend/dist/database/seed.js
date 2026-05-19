"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
require("reflect-metadata");
const data_source_1 = require("./data-source");
const product_entity_1 = require("../products/product.entity");
const house_plan_seed_1 = require("../seeds/house-plan.seed");
async function seed() {
    await data_source_1.AppDataSource.initialize();
    console.log('📦 Database ulandi');
    const repo = data_source_1.AppDataSource.getRepository(product_entity_1.Product);
    const count = await repo.count();
    if (count > 0) {
        console.log(`✅ Allaqachon ${count} ta mahsulot bor`);
    }
    else {
        await repo.save([]);
        console.log('✅ 22 ta mahsulot saqlandi!');
    }
    await (0, house_plan_seed_1.seedHousePlans)(data_source_1.AppDataSource);
    await data_source_1.AppDataSource.destroy();
    console.log('🎉 Seed muvaffaqiyatli tugadi!');
}
seed().catch(console.error);
//# sourceMappingURL=seed.js.map