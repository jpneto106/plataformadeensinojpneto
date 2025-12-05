import { PrismaClient, Role } from '@prisma/client';
import * as argon2 from 'argon2';

const prisma = new PrismaClient();

async function main() {
    const passwordHash = await argon2.hash('123456');

    // Create Coordinator
    const coordinator = await prisma.user.upsert({
        where: { email: 'coordenador@escola.com' },
        update: {},
        create: {
            email: 'coordenador@escola.com',
            fullName: 'Maria Coordenadora',
            passwordHash,
            role: Role.COORDINATOR,
        },
    });
    console.log({ coordinator });

    // Create Teacher
    const teacherUser = await prisma.user.upsert({
        where: { email: 'professor@escola.com' },
        update: {},
        create: {
            email: 'professor@escola.com',
            fullName: 'Carlos Oliveira',
            passwordHash,
            role: Role.TEACHER,
        },
    });

    const teacher = await prisma.teacher.upsert({
        where: { userId: teacherUser.id },
        update: {},
        create: {
            userId: teacherUser.id,
            specialty: 'Matemática',
        },
    });
    console.log({ teacher });

    // Create Class
    const class6A = await prisma.class.create({
        data: {
            name: '6º Ano A',
            year: 2024,
        },
    });
    console.log({ class6A });

    // Create Student
    const studentUser = await prisma.user.upsert({
        where: { email: 'aluno@escola.com' },
        update: {},
        create: {
            email: 'aluno@escola.com',
            fullName: 'João Silva',
            passwordHash,
            role: Role.STUDENT,
        },
    });

    const student = await prisma.student.upsert({
        where: { ra: '000114321648-9' },
        update: {},
        create: {
            userId: studentUser.id,
            ra: '000114321648-9',
            birthDate: new Date('2012-05-15'),
            classId: class6A.id,
        },
    });
    console.log({ student });
}

main()
    .catch((e) => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
