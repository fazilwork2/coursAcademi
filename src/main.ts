import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import cookieParser from 'cookie-parser';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

async function bootstrap() {
  const PORT = process.env.PORT || 3000
  const app = await NestFactory.create(AppModule);
  app.use(cookieParser());
  app.useGlobalPipes(new ValidationPipe({
    transform: true,           
    whitelist: true,            
    forbidNonWhitelisted: true, 
  }));

   const config = new DocumentBuilder()
    .setTitle('Admin API')
    .setDescription('Документация для админских эндпоинтов')
    .setVersion('1.0')
    .addBearerAuth() // чтобы токен можно было вводить
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api/docs', app, document);
  await app.listen(PORT,()=>{
    console.log(`project work in port: ${PORT}`)
  });
}
bootstrap();
