import { Injectable } from '@nestjs/common';
import { SignUpDTO } from './dto/signup';

@Injectable()
export class AuthService {

    create(user: SignUpDTO) {
    
        return {
        message: 'Usuário criado com sucesso!',
        user,
        };
  }
}
