import { Body, Controller, Get, Post, Request, UseGuards, UsePipes } from '@nestjs/common';
import { createUserSchema } from './dto/signup';
import { signInSchema } from './dto/signin';
import type { SignUpDTO } from './dto/signup';
import type { SignInDTO } from './dto/signin';
import { AuthService } from './auth.service';
import { ZodValidationPipe } from '../common/pipes/zod-validation';
import { AuthGuard } from './auth.guard';

@Controller('auth')
export class AuthController {

  constructor(private readonly authService: AuthService) {}

  @Post('signup')
  @UsePipes(new ZodValidationPipe(createUserSchema))
  async signup(@Body() body: SignUpDTO){
    
    return this.authService.signup(body);
  }

  @Post('signin')
  @UsePipes(new ZodValidationPipe(signInSchema))
  async singin(@Body() body: SignInDTO){
    return this.authService.signin(body);
  }

  @UseGuards(AuthGuard)
  @Get('me')
  async me(@Request() request) {
    return request.user; // Adjust this based on how you handle user info in your application
  }
}
