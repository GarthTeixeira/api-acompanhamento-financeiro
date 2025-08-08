import { Module } from '@nestjs/common';
import { AuthModule } from './auth/auth.module';
import { PrismaService } from './database/prisma.service';
import { AuthService } from './auth/auth.service';

@Module({
  imports: [AuthModule],
  controllers: [],
  providers: [AuthService, PrismaService] , 
})
export class AppModule {}
