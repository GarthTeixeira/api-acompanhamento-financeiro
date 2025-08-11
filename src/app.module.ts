import { Module } from '@nestjs/common';
import { AuthModule } from './auth/auth.module';
import { PrismaService } from './database/prisma.service';
import { AuthService } from './auth/auth.service';
import { ClientModule } from './client/client.module';
import { UserModule } from './user/user.module';
import { ClientModule } from './client/client.module';

@Module({
  imports: [AuthModule, ClientModule, UserModule],
  controllers: [],
  providers: [AuthService, PrismaService] , 
})
export class AppModule {}
