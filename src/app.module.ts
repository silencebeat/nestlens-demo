import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { DevtoolsModule } from '@nestjs/devtools-integration';
import { NestLensModule } from 'nestlens-nestjs';
import { AuthModule } from './auth/auth .module.js';
import { DemoModule } from './demo/demo .module.js';
import { HealthModule } from './health/health .module.js';
import { OrdersModule } from './orders/orders .module.js';
import { PaymentsModule } from './payments/payments .module.js';
import { ProductsModule } from './products/products .module.js';
import { UsersModule } from './users/users .module.js';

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
