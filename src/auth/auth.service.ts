import { Injectable } from '@nestjs/common';
import { SignUpDTO } from './dto/signup';
import { SignInDTO } from './dto/signin';

@Injectable()
export class AuthService {

    async signup(data: SignUpDTO) {
        console.log({data});
        return data;
    }

    async signin(data: SignInDTO) {
        console.log({data});
        return data;
    }

    create(user: SignUpDTO) {
    
        return {
        message: 'Usuário criado com sucesso!',
        user,
        };
  }
}
