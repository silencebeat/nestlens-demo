import { Controller, Get, HttpException, HttpStatus, Injectable, Module } from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';
import { OrdersModule, OrdersService } from '../orders/orders.module.js';
import { PaymentsModule, PaymentsService } from '../payments/payments.module.js';
import { ProductsModule, ProductsService } from '../products/products.module.js';
import { UsersModule, UsersService } from '../users/users.module.js';

@Injectable()
class DemoService {
  constructor(
    private readonly users: UsersService,
    private readonly products: ProductsService,
    private readonly orders: OrdersService,
    private readonly payments: PaymentsService,
  ) {}

  overview() {
    return {
      users: this.users.findAll().length,
      products: this.products.findAll().length,
      orders: this.orders.findAll().length,
      payments: this.payments.findAll().length,
      generatedAt: new Date().toISOString(),
    };
  }
}

@ApiTags('demo')
@Controller('demo')
class DemoController {
  constructor(private readonly demo: DemoService) {}

  @Get('overview')
  @ApiOperation({ summary: 'Show demo data overview' })
  overview() {
    return this.demo.overview();
  }

  @Get('slow')
  @ApiOperation({ summary: 'Simulate a slow endpoint for latency charts' })
  async slow() {
    const delayMs = 900 + Math.floor(Math.random() * 1100);
    await new Promise((resolve) => setTimeout(resolve, delayMs));
    return { status: 'ok', simulatedLatencyMs: delayMs };
  }

  @Get('error')
  @ApiOperation({ summary: 'Generate a controlled HTTP 500 for error-rate charts' })
  error() {
    throw new HttpException('Intentional demo error', HttpStatus.INTERNAL_SERVER_ERROR);
  }
}

@Module({
  imports: [UsersModule, ProductsModule, OrdersModule, PaymentsModule],
  controllers: [DemoController],
  providers: [DemoService],
})
export class DemoModule {}
