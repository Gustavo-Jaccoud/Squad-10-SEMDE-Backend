import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { BadRequestException, ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.setGlobalPrefix('api');
   app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true, // remove propriedades não declaradas no DTO
      forbidNonWhitelisted: true, // lança erro se houver propriedades extras
      transform: true, // transforma tipos automaticamente (ex: string → number)
      exceptionFactory: (errors) => {
          const messages = errors.map(err => {
            const constraints = err.constraints ? Object.values(err.constraints) : [];
            return `${err.property} - ${constraints.join(', ')}`;
          });
          return new BadRequestException(messages);
},
    }),
  );

  await app.listen(process.env.PORT ?? 3000);
  console.log(`Application is running on: ${await app.getUrl()}`);
}
bootstrap();
