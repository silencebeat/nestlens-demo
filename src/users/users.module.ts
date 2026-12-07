import { Controller, Get, Injectable, Module, Param } from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';
import { AuthModule, AuthService } from '../auth/auth.module.js';

@Injectable()
export class UsersService {
  constructor(private readonly auth: AuthService) {}

  findAll() {
    return [
      { id: 'usr_1001', name: 'Alya Putri', email: 'alya@example.test', role: 'customer' },
      { id: 'usr_1002', name: 'Bima Santoso', email: 'bima@example.test', role: 'customer' },
      { id: 'usr_1003', name: 'Nadia Rahman', email: 'nadia@example.test', role: 'admin' },
    ];
  }

  findOne(id: string) {
    const user = this.findAll().find((item) => item.id === id);
    return user ? { ...user, auth: this.auth.validateUser(id) } : { id, name: 'Unknown User' };
  }
}

@ApiTags('users')
@Controller('users')
class UsersController {
  constructor(private readonly users: UsersService) {}

  @Get()
  @ApiOperation({ summary: 'List demo users' })
  findAll() {
    return this.users.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a demo user' })
  findOne(@Param('id') id: string) {
    return this.users.findOne(id);
  }
}

@Module({
  imports: [AuthModule],
  controllers: [UsersController],
  providers: [UsersService],
  exports: [UsersService],
})
export class UsersModule {}
