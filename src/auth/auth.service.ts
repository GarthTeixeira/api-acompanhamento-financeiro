import { Injectable, UnauthorizedException } from '@nestjs/common';
import { SignUpDTO } from './dto/signup';
import { SignInDTO } from './dto/signin';
import { PrismaService } from 'src/database/prisma.service';

@Injectable()
export class AuthService {

    constructor(private prismaService: PrismaService) {}

    async signup(user: SignUpDTO) {
        const clientExistent = await this.prismaService.client.findUnique({
            where: {
                email: user.email
            }
        });
        
        if(clientExistent) {
            throw new UnauthorizedException('E-mail já cadastrado');
        }

        return await this.create(user);
    }

    async signin(data: SignInDTO) {
        console.log({data});
        return data;
    }

    async create(user: SignUpDTO) {
        const {id, name, email} = await this.prismaService.client.create({data: user});
        return {
            message: 'Usuário criado com sucesso!',
            client: {
                id,
                name,
                email
            }
        };
  }
}
