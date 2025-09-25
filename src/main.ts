import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { BadRequestException, ValidationPipe } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.setGlobalPrefix('api');
   app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true, 
      forbidNonWhitelisted: true, 
      transform: true, 
      exceptionFactory: (errors) => {
          const messages = errors.map(err => {
            const constraints = err.constraints ? Object.values(err.constraints) : [];
            return `${err.property} - ${constraints.join(', ')}`;
          });
          return new BadRequestException(messages);
},
    }),
  );

  app.enableCors({
    origin: 'http://localhost:5173', 
    credentials: true,               
  });
    const config = new DocumentBuilder()
    .setTitle('Mandatuum API')
    .setDescription('API para gerenciamento de parlamentares')
    .setVersion('1.0')
    .build();
  const documentFactory = () => SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api', app, documentFactory);
  await app.listen(process.env.PORT ?? 3000);
  console.log(`Application is running on: ${await app.getUrl()}`);
}
bootstrap();
