"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.seedInteriorStyles = seedInteriorStyles;
const interior_style_entity_1 = require("../interiors/interior-style.entity");
const house_plan_entity_1 = require("../plans/house-plan.entity");
async function seedInteriorStyles(dataSource) {
    const repo = dataSource.getRepository(interior_style_entity_1.InteriorStyle);
    const planRepo = dataSource.getRepository(house_plan_entity_1.HousePlan);
    const count = await repo.count();
    if (count > 0) {
        console.log(`✅ Allaqachon ${count} ta interior style mavjud`);
        return;
    }
    const plans = await planRepo.find();
    await repo.save([
        {
            name: 'Modern Minimalizm',
            description: "Oddiylik va ochiq ranglarga asoslangan zamonaviy interyer.",
            images: [
                'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800&q=80',
                'https://images.unsplash.com/photo-1505691938895-1758d7feb511?w=800&q=80',
            ],
            primaryColor: '#ffffff',
            accentColor: '#000000',
            tags: ['Modern', 'Minimalizm'],
            isActive: true,
            planId: plans[0]?.id,
        },
        {
            name: 'Klassik uslub',
            description: "An’anaviy dizayn va boy dekor elementlari bilan klassik interyer.",
            images: [
                'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?w=800&q=80',
            ],
            primaryColor: '#f5f5dc',
            accentColor: '#8b0000',
            tags: ['Klassik', 'Elegant'],
            isActive: true,
            planId: plans[1]?.id,
        },
        {
            name: 'Loft Industrial',
            description: "Beton, metall va ochiq kommunikatsiyalar bilan loft uslub.",
            images: [
                'https://images.unsplash.com/photo-1507089947368-19c1da9775ae?w=800&q=80',
            ],
            primaryColor: '#2c2c2c',
            accentColor: '#ff6600',
            tags: ['Loft', 'Industrial'],
            isActive: true,
            planId: plans[2]?.id,
        },
        {
            name: 'Skandinav uslubi',
            description: "Yorug‘ ranglar va tabiiy materiallarga asoslangan dizayn.",
            images: [
                'https://images.unsplash.com/photo-1600585152915-d208bec867a1?w=800&q=80',
            ],
            primaryColor: '#ffffff',
            accentColor: '#a3a3a3',
            tags: ['Skandinav', 'Minimal'],
            isActive: true,
            planId: plans[3]?.id,
        },
        {
            name: 'Luxury (Lux)',
            description: "Qimmat materiallar va hashamatli bezaklar bilan interyer.",
            images: [
                'https://images.unsplash.com/photo-1615873968403-89e068629265?w=800&q=80',
            ],
            primaryColor: '#d4af37',
            accentColor: '#000000',
            tags: ['Lux', 'Premium'],
            isActive: true,
            planId: plans[4]?.id,
        },
        {
            name: 'Bolalar xonasi dizayni',
            description: "Rang-barang va qulay bolalar uchun interyer.",
            images: [
                'https://images.unsplash.com/photo-1588854337115-1c67d9247e4d?w=800&q=80',
            ],
            primaryColor: '#ffcc00',
            accentColor: '#00ccff',
            tags: ['Bolalar', 'Rangli'],
            isActive: true,
            planId: plans[0]?.id,
        },
        {
            name: 'Open Space',
            description: "Ochiq rejalashtirilgan zamonaviy interyer.",
            images: [
                'https://images.unsplash.com/photo-1556911220-bff31c812dba?w=800&q=80',
            ],
            primaryColor: '#ffffff',
            accentColor: '#cccccc',
            tags: ['Open space', 'Modern'],
            isActive: true,
            planId: plans[1]?.id,
        },
        {
            name: 'Vintage Retro',
            description: "Eski davr uslubidagi mebellar bilan yaratilgan interyer.",
            images: [
                'https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=800&q=80',
            ],
            primaryColor: '#deb887',
            accentColor: '#5a3e36',
            tags: ['Vintage', 'Retro'],
            isActive: true,
            planId: plans[2]?.id,
        },
        {
            name: 'Ofis interyeri',
            description: "Ishlash uchun qulay va zamonaviy ofis dizayni.",
            images: [
                'https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80',
            ],
            primaryColor: '#ffffff',
            accentColor: '#007bff',
            tags: ['Ofis', 'Business'],
            isActive: true,
            planId: plans[3]?.id,
        },
        {
            name: 'Minimal yotoqxona',
            description: "Sokin ranglar va minimal mebel bilan yotoqxona dizayni.",
            images: [
                'https://images.unsplash.com/photo-1505691938895-1758d7feb511?w=800&q=80',
            ],
            primaryColor: '#f0f0f0',
            accentColor: '#333333',
            tags: ['Minimal', 'Yotoqxona'],
            isActive: true,
            planId: plans[4]?.id,
        },
    ]);
    console.log('✅ 10 ta interior style muvaffaqiyatli saqlandi!');
}
//# sourceMappingURL=interior-style.seed.js.map