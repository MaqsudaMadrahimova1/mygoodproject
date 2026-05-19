"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
require("reflect-metadata");
const core_1 = require("@nestjs/core");
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const app_module_1 = require("./app.module");
const typeorm_1 = require("typeorm");
const product_seed_1 = require("./seeds/product.seed");
const house_plan_seed_1 = require("./seeds/house-plan.seed");
const interior_style_seed_1 = require("./seeds/interior-style.seed");
async function bootstrap() {
    const app = await core_1.NestFactory.create(app_module_1.AppModule);
    app.setGlobalPrefix('api');
    app.enableCors({
        origin: ['http://localhost:3000', 'http://localhost:5173'],
        credentials: true,
    });
    app.useGlobalPipes(new common_1.ValidationPipe({
        whitelist: true,
        transform: true,
        forbidNonWhitelisted: true,
    }));
    const config = new swagger_1.DocumentBuilder()
        .setTitle('Hobi.uz API')
        .setDescription('Uy interer platforma API hujjatlari')
        .setVersion('1.0')
        .addBearerAuth()
        .build();
    const document = swagger_1.SwaggerModule.createDocument(app, config);
    swagger_1.SwaggerModule.setup('api/docs', app, document);
    const dataSource = app.get(typeorm_1.DataSource);
    await (0, product_seed_1.seedProducts)(dataSource);
    await (0, house_plan_seed_1.seedHousePlans)(dataSource);
    await (0, interior_style_seed_1.seedInteriorStyles)(dataSource);
    const port = process.env.PORT || 4000;
    await app.listen(port);
    console.log(`🚀 Hobi.uz API ishga tushdi: http://localhost:${port}/api`);
    console.log(`📖 Swagger docs: http://localhost:${port}/api/docs`);
}
bootstrap();
//# sourceMappingURL=main.js.map