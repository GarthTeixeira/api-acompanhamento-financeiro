import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
    const email = 'admin@empresa.com';
    const senha = process.env.ADMIN_PASSWORD || '';
    const hash = await bcrypt.hash(senha, 10);

    // upsert => cria se não existir, atualiza se existir
    await prisma.client.upsert({
        where: { email },
        update: { password: hash },
        create: {
            name: 'Administrador',
            email,
            password: hash,
            role: 'ADVISOR',
            status: 'ACTIVE',
            bornDate: new Date('2000-01-01'), // Data fictícia,
            familyProfile: '-'
        }
    });

    console.log('Usuário administrador garantido no banco.');
}

main()
    .catch((e) => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
