import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { DevtoolsModule } from '@nestjs/devtools-integration';
import { NestLensModule } from 'nestlens-nestjs';
import { AuthModule } from './auth/auth.module';
import { DemoModule } from './demo/demo.module';
import { HealthModule } from './health/health.module';
import { OrdersModule } from './orders/orders.module';
import { PaymentsModule } from './payments/payments.module';
import { ProductsModule } from './products/products.module';
import { UsersModule } from './users/users.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    DevtoolsModule.register({
      http: process.env.NODE_ENV !== 'production',
      port: 8000,
    }),
    NestLensModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        endpoint: config.getOrThrow<string>('NESTLENS_URL'),
        token: config.getOrThrow<string>('NESTLENS_TOKEN'),
        targetId: config.getOrThrow<string>('NESTLENS_TARGET_ID'),
        metrics: config.get<string>('NESTLENS_METRICS_ENABLED') !== 'false',
        logs: config.get<string>('NESTLENS_LOGS_ENABLED') !== 'false',
        architecture: config.get<string>('NESTLENS_ARCHITECTURE_ENABLED') !== 'false',
        swagger: config.get<string>('NESTLENS_SWAGGER_ENABLED') !== 'false',
        devtoolsPort: 8000,
      }),
    }),
    AuthModule,
    UsersModule,
    ProductsModule,
    OrdersModule,
    PaymentsModule,
    HealthModule,
    DemoModule,
  ],
})
export class AppModule {}
