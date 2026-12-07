import { Body, Controller, Get, Injectable, Module, Param, Post } from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';
import { ProductsModule, ProductsService } from '../products/products.module.js';
import { UsersModule, UsersService } from '../users/users.module.js';

@Injectable()
export class OrdersService {
  constructor(
    private readonly users: UsersService,
    private readonly products: ProductsService,
  ) {}

  findAll() {
    return [
      { id: 'ord_3001', userId: 'usr_1001', productId: 'prd_2001', quantity: 1, status: 'paid', total: 1299000 },
      { id: 'ord_3002', userId: 'usr_1002', productId: 'prd_2003', quantity: 2, status: 'pending', total: 698000 },
    ];
  }

  findOne(id: string) {
    const order = this.findAll().find((item) => item.id === id);
    if (!order) return { id, status: 'not_found' };
    return {
      ...order,
      customer: this.users.findOne(order.userId),
      product: this.products.findOne(order.productId),
    };
  }

  create(input: { userId: string; productId: string; quantity?: number }) {
    const quantity = Math.max(1, Number(input.quantity ?? 1));
    const product = this.products.findOne(input.productId);
    const user = this.users.findOne(input.userId);
    const total = Number((product as any).price ?? 0) * quantity;
    return { id: `ord_${Date.now()}`, user, product, quantity, total, status: 'created' };
  }
}

@ApiTags('orders')
@Controller('orders')
class OrdersController {
  constructor(private readonly orders: OrdersService) {}

  @Get()
  @ApiOperation({ summary: 'List demo orders' })
  findAll() { return this.orders.findAll(); }

  @Get(':id')
  @ApiOperation({ summary: 'Get an order with customer and product details' })
  findOne(@Param('id') id: string) { return this.orders.findOne(id); }

  @Post()
  @ApiOperation({ summary: 'Create an in-memory demo order' })
  create(@Body() body: { userId: string; productId: string; quantity?: number }) {
    return this.orders.create(body);
  }
}

@Module({
  imports: [UsersModule, ProductsModule],
  controllers: [OrdersController],
  providers: [OrdersService],
  exports: [OrdersService],
})
export class OrdersModule {}
