import { Injectable, UnauthorizedException } from '@nestjs/common';
import { SignUpDTO } from './dto/signup';
import { SignInDTO } from './dto/signin';
import { PrismaService } from 'src/database/prisma.service';
import * as bcrypt from 'bcrypt';

@Injectable()
export class AuthService {

    constructor(private prismaService: PrismaService) {}

    async signup(user: SignUpDTO) {
        const clientExistent = await this.findByEmail(user.email);
        if(clientExistent) {
            throw new UnauthorizedException('E-mail já cadastrado');
        }

        const hashedPassword = await bcrypt.hash(user.password, 10);

    
        return await this.create(user, hashedPassword);
    }

    async signin(data: SignInDTO) {

        const clientExistent = await this.findByEmail(data.email);

        if(!clientExistent) {
            throw new UnauthorizedException('Credenciais inválidas');
        }

        const passwordMatch = await bcrypt.compare(data.password, clientExistent.password);

        if(!passwordMatch) {
            throw new UnauthorizedException('Credenciais inválidas');
        }

        return data;
    }

    async create(user: SignUpDTO , hashedPassword: string) {
        const {id, name, email} = await this.prismaService.client.create({
            data:{
                ...user,
                password: hashedPassword
            }

        });
        return {
            message: 'Usuário criado com sucesso!',
            client: {
                id,
                name,
                email
            }
        };
    }

    async findByEmail(email: string) {
        return await this.prismaService.client.findUnique({
            where: {
                email
            }
        });
    }
}
