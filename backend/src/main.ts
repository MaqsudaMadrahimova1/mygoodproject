import 'reflect-metadata'
import { NestFactory } from '@nestjs/core'
import { ValidationPipe } from '@nestjs/common'
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger'
import { AppModule } from './app.module'
import { DataSource } from 'typeorm'
import { seedProducts } from './seeds/product.seed'
import { seedHousePlans } from './seeds/house-plan.seed'
import { seedInteriorStyles } from './seeds/interior-style.seed'

async function bootstrap() {
  const app = await NestFactory.create(AppModule)

  app.setGlobalPrefix('api')

  app.enableCors({
    origin: ['http://localhost:3000', 'http://localhost:5173'],
    credentials: true,
  })

  app.useGlobalPipes(new ValidationPipe({
    whitelist: true,
    transform: true,
    forbidNonWhitelisted: true,
  }))

  const config = new DocumentBuilder()
    .setTitle('Hobi.uz API')
    .setDescription('Uy interer platforma API hujjatlari')
    .setVersion('1.0')
    .addBearerAuth()
    .build()
  const document = SwaggerModule.createDocument(app, config)
  SwaggerModule.setup('api/docs', app, document)

  const dataSource = app.get(DataSource)
  await seedProducts(dataSource)
  await seedHousePlans(dataSource)
  await seedInteriorStyles(dataSource) 

  const port = process.env.PORT || 4000
  await app.listen(port)
  console.log(`🚀 Hobi.uz API ishga tushdi: http://localhost:${port}/api`)
  console.log(`📖 Swagger docs: http://localhost:${port}/api/docs`)
}

bootstrap()
// ❌ Quyidagi noto'g'ri funksiyani O'CHIRING:
// function seedHousePlans(dataSource: DataSource) {
//   throw new Error('Function not implemented.')
// }