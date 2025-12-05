// Load env vars
try {
    require('dotenv').config();
} catch (e) {
    console.log("dotenv not found or failed to load");
}

const { PrismaClient } = require('@prisma/client');
const argon2 = require('argon2');

// Explicitly pass the database URL
const prisma = new PrismaClient({
    datasources: {
        db: {
            url: process.env.DATABASE_URL || "postgresql://jpeducation:securepassword123@localhost:5432/jpeducation_db?schema=public",
        },
    },
});

async function main() {
    console.log("Starting seed...");
    console.log("DB URL:", process.env.DATABASE_URL ? "Found in env" : "Using fallback");

    const passwordHash = await argon2.hash('123456');

    // Create Coordinator
    const coordinator = await prisma.user.upsert({
        where: { email: 'coordenador@escola.com' },
        update: {},
        create: {
            email: 'coordenador@escola.com',
            fullName: 'Maria Coordenadora',
            passwordHash,
            role: 'COORDINATOR',
        },
    });
    console.log("Coordinator created");

    // Create Teacher
    const teacherUser = await prisma.user.upsert({
        where: { email: 'professor@escola.com' },
        update: {},
        create: {
            email: 'professor@escola.com',
            fullName: 'Carlos Oliveira',
            passwordHash,
            role: 'TEACHER',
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
    console.log("Teacher created");

    // Create Class
    const class6A = await prisma.class.create({
        data: {
            name: '6º Ano A',
            year: 2024,
        },
    });
    console.log("Class created");

    // Create Student
    const studentUser = await prisma.user.upsert({
        where: { email: 'aluno@escola.com' },
        update: {},
        create: {
            email: 'aluno@escola.com',
            fullName: 'João Silva',
            passwordHash,
            role: 'STUDENT',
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
    console.log("Student created");
}

main()
    .catch((e) => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
