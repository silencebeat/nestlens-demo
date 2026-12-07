import { Controller, Get, Injectable, Module, Param } from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';

@Injectable()
export class ProductsService {
  findAll() {
    return [
      { id: 'prd_2001', name: 'Mechanical Keyboard', price: 1299000, stock: 24, category: 'electronics' },
      { id: 'prd_2002', name: 'Wireless Mouse', price: 499000, stock: 51, category: 'electronics' },
      { id: 'prd_2003', name: 'Desk Lamp', price: 349000, stock: 13, category: 'home' },
      { id: 'prd_2004', name: 'Canvas Backpack', price: 799000, stock: 8, category: 'fashion' },
    ];
  }

  findOne(id: string) {
    return this.findAll().find((product) => product.id === id) ?? { id, name: 'Unknown Product' };
  }
}

@ApiTags('products')
@Controller('products')
class ProductsController {
  constructor(private readonly products: ProductsService) {}

  @Get()
  @ApiOperation({ summary: 'List demo products' })
  findAll() { return this.products.findAll(); }

  @Get(':id')
  @ApiOperation({ summary: 'Get a demo product' })
  findOne(@Param('id') id: string) { return this.products.findOne(id); }
}

@Module({ controllers: [ProductsController], providers: [ProductsService], exports: [ProductsService] })
export class ProductsModule {}
