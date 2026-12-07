import { Injectable, Module } from '@nestjs/common';

@Injectable()
export class AuthService {
  validateUser(userId: string) {
    return { userId, authenticated: true, strategy: 'demo-bearer' };
  }
}

@Module({ providers: [AuthService], exports: [AuthService] })
export class AuthModule {}
