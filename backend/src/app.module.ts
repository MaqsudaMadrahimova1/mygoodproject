import { Module } from '@nestjs/common'
import { ConfigModule, ConfigService } from '@nestjs/config'
import { TypeOrmModule } from '@nestjs/typeorm'
import { ThrottlerModule } from '@nestjs/throttler'

import { User }           from './users/user.entity'
import { HousePlan }      from './plans/house-plan.entity'
import { InteriorStyle }  from './interiors/interior-style.entity'
import { Recommendation } from './interiors/recommendation.entity'
import { Product }        from './products/product.entity'
import { CartItem }       from './cart/cart-item.entity'
import { Order }          from './orders/order.entity'
import { OrderItem }      from './orders/order-item.entity'

import { AuthModule }      from './auth/auth.module'
import { UsersModule }     from './users/users.module'
import { PlansModule }     from './plans/plans.module'
import { InteriorsModule } from './interiors/interiors.module'
import { ProductsModule }  from './products/products.module'
import { CartModule }      from './cart/cart.module'
import { OrdersModule }    from './orders/orders.module'
import { MailerModule } from '@nestjs-modules/mailer'
import { AdminModule } from './admin/admin.module'

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true,
      envFilePath: '.env',
     }),
     MailerModule.forRoot({
      transport: {
        host: 'smtp.gmail.com',
        auth: {
          user: 'maqsudamadrahimova.9@gmail.com',
          pass: 'zyylsnjudgdiiowd', // Oddiy parol emas, App Password bo'lishi kerak
        },
      },
    }),

    ThrottlerModule.forRoot([{ ttl: 60000, limit: 100 }]),



    
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      useFactory: (config: ConfigService) => ({
        type: 'postgres',
  host:     config.get<string>('DB_HOST')     || 'localhost',
  port:     +config.get<string>('DB_PORT')    || 5432,
  username: config.get<string>('DB_USERNAME') || 'postgres',
  password: config.get<string>('DB_PASSWORD') || '10102376',
  database: config.get<string>('DB_NAME')     || 'hobi_db',
        entities: [User, HousePlan, InteriorStyle, Recommendation, Product, CartItem, Order, OrderItem],
        synchronize: config.get('NODE_ENV') !== 'production',
        logging: config.get('NODE_ENV') === 'development',
      }),
      inject: [ConfigService],
    }),

    AuthModule,
    UsersModule,
    PlansModule,
    InteriorsModule,
    ProductsModule,
    CartModule,
    OrdersModule,
    AdminModule,
  ],
})
export class AppModule {}
