import { Body, Controller, Post, UsePipes } from '@nestjs/common';
import { createUserSchema } from './dto/signup';
import type { SignUpDTO } from './dto/signup';
import type { SignInDTO } from './dto/signin';
import { AuthService } from './auth.service';
import { ZodValidationPipe } from '../common/pipes/zod-validation';

@Controller('auth')
export class AuthController {

  constructor(private readonly authService: AuthService) {}

  @Post('signup')
  @UsePipes(new ZodValidationPipe(createUserSchema))
  async signup(@Body() body: SignUpDTO){
    
    return this.authService.create(body);
  }

  @Post('signin')
  async singin(@Body() body: SignInDTO){
    console.log({body})
    return body;
  }
}
