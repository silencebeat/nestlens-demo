import { Controller, Get, Injectable, Module, Param, Post } from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';
import { OrdersModule, OrdersService } from '../orders/orders.module.js';

@Injectable()
export class PaymentsService {
  constructor(private readonly orders: OrdersService) {}

  findAll() {
    return [
      { id: 'pay_4001', orderId: 'ord_3001', amount: 1299000, status: 'succeeded', provider: 'demo-gateway' },
      { id: 'pay_4002', orderId: 'ord_3002', amount: 698000, status: 'pending', provider: 'demo-gateway' },
    ];
  }

  charge(orderId: string) {
    const order = this.orders.findOne(orderId) as any;
    if (order.status === 'not_found') return { orderId, status: 'rejected', reason: 'order_not_found' };
    return {
      id: `pay_${Date.now()}`,
      orderId,
      amount: order.total,
      status: 'succeeded',
      provider: 'demo-gateway',
      processedAt: new Date().toISOString(),
    };
  }
}

@ApiTags('payments')
@Controller('payments')
class PaymentsController {
  constructor(private readonly payments: PaymentsService) {}

  @Get()
  @ApiOperation({ summary: 'List demo payments' })
  findAll() { return this.payments.findAll(); }

  @Post(':id/charge')
  @ApiOperation({ summary: 'Simulate charging an order' })
  charge(@Param('id') id: string) { return this.payments.charge(id); }
}

@Module({
  imports: [OrdersModule],
  controllers: [PaymentsController],
  providers: [PaymentsService],
  exports: [PaymentsService],
})
export class PaymentsModule {}
