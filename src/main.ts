import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import cookieParser from 'cookie-parser';

async function bootstrap() {
  const PORT = process.env.PORT || 3000
  const app = await NestFactory.create(AppModule);
  app.use(cookieParser());
  app.useGlobalPipes(new ValidationPipe({
    transform: true,           
    whitelist: true,            
    forbidNonWhitelisted: true, 
  }));
  await app.listen(PORT,()=>{
    console.log(`project work in port: ${PORT}`)
  });
}
bootstrap();
