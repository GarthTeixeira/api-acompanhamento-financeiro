import { Body, Controller, Post } from '@nestjs/common';
import type { SignUpDTO } from './dto/signup';
import type { SignInDTO } from './dto/signin';

@Controller('auth')
export class AuthController {
  @Post('siginup')
  async signup(@Body() body: SignUpDTO){
    console.log({body})
  }

  @Post('signin')
  async singin(@Body() body: SignInDTO){
    console.log({body})
  }
}
