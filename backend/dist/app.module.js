"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppModule = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const typeorm_1 = require("@nestjs/typeorm");
const throttler_1 = require("@nestjs/throttler");
const user_entity_1 = require("./users/user.entity");
const house_plan_entity_1 = require("./plans/house-plan.entity");
const interior_style_entity_1 = require("./interiors/interior-style.entity");
const recommendation_entity_1 = require("./interiors/recommendation.entity");
const product_entity_1 = require("./products/product.entity");
const cart_item_entity_1 = require("./cart/cart-item.entity");
const order_entity_1 = require("./orders/order.entity");
const order_item_entity_1 = require("./orders/order-item.entity");
const auth_module_1 = require("./auth/auth.module");
const users_module_1 = require("./users/users.module");
const plans_module_1 = require("./plans/plans.module");
const interiors_module_1 = require("./interiors/interiors.module");
const products_module_1 = require("./products/products.module");
const cart_module_1 = require("./cart/cart.module");
const orders_module_1 = require("./orders/orders.module");
const mailer_1 = require("@nestjs-modules/mailer");
const admin_module_1 = require("./admin/admin.module");
let AppModule = class AppModule {
};
exports.AppModule = AppModule;
exports.AppModule = AppModule = __decorate([
    (0, common_1.Module)({
        imports: [
            config_1.ConfigModule.forRoot({ isGlobal: true,
                envFilePath: '.env',
            }),
            mailer_1.MailerModule.forRoot({
                transport: {
                    host: 'smtp.gmail.com',
                    auth: {
                        user: 'maqsudamadrahimova.9@gmail.com',
                        pass: 'zyylsnjudgdiiowd',
                    },
                },
            }),
            throttler_1.ThrottlerModule.forRoot([{ ttl: 60000, limit: 100 }]),
            typeorm_1.TypeOrmModule.forRootAsync({
                imports: [config_1.ConfigModule],
                useFactory: (config) => ({
                    type: 'postgres',
                    host: config.get('DB_HOST') || 'localhost',
                    port: +config.get('DB_PORT') || 5432,
                    username: config.get('DB_USERNAME') || 'postgres',
                    password: config.get('DB_PASSWORD') || '10102376',
                    database: config.get('DB_NAME') || 'hobi_db',
                    entities: [user_entity_1.User, house_plan_entity_1.HousePlan, interior_style_entity_1.InteriorStyle, recommendation_entity_1.Recommendation, product_entity_1.Product, cart_item_entity_1.CartItem, order_entity_1.Order, order_item_entity_1.OrderItem],
                    synchronize: config.get('NODE_ENV') !== 'production',
                    logging: config.get('NODE_ENV') === 'development',
                }),
                inject: [config_1.ConfigService],
            }),
            auth_module_1.AuthModule,
            users_module_1.UsersModule,
            plans_module_1.PlansModule,
            interiors_module_1.InteriorsModule,
            products_module_1.ProductsModule,
            cart_module_1.CartModule,
            orders_module_1.OrdersModule,
            admin_module_1.AdminModule,
        ],
    })
], AppModule);
//# sourceMappingURL=app.module.js.map