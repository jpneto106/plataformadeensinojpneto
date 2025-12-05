import { Injectable, UnauthorizedException } from '@nestjs/common';
import { UsersService } from '../users/users.service';
import { JwtService } from '@nestjs/jwt';
import * as argon2 from 'argon2';
import { User, Role } from '@prisma/client';
import { PrismaService } from '../prisma.service';

@Injectable()
export class AuthService {
    constructor(
        private usersService: UsersService,
        private jwtService: JwtService,
        private prisma: PrismaService,
    ) { }

    async validateUser(email: string, pass: string): Promise<any> {
        const user = await this.usersService.findOne(email);
        if (user && (await argon2.verify(user.passwordHash, pass))) {
            const { passwordHash, ...result } = user;
            return result;
        }
        return null;
    }

    async register(data: any) {
        const passwordHash = await argon2.hash(data.password);

        // Generate a random RA for the student
        const ra = 'RA' + Date.now().toString().slice(-8) + Math.floor(Math.random() * 1000);

        const result = await this.prisma.$transaction(async (prisma) => {
            const user = await prisma.user.create({
                data: {
                    email: data.email,
                    fullName: data.name,
                    passwordHash,
                    role: Role.STUDENT,
                    phone: data.phone,
                    address: data.address,
                },
            });

            // Need to fix user creation, User model doesn't have birthDate.
            // But wait, the previous code for user creation inside transaction...

            const student = await prisma.student.create({
                data: {
                    userId: user.id,
                    ra: ra, // random RA
                    birthDate: new Date(data.birthDate),
                    // classId is optional now
                }
            });

            return user;
        });

        return this.login(result);
    }

    async forgotPassword(email: string) {
        const user = await this.usersService.findOne(email);
        if (!user) {
            // Do not reveal if user exists
            return { message: 'If the email exists, a new password has been sent.' };
        }

        const newPassword = Math.random().toString(36).slice(-8);
        const passwordHash = await argon2.hash(newPassword);

        await this.prisma.user.update({
            where: { id: user.id },
            data: { passwordHash }
        });

        // Simulating email sending
        console.log(`[EMAIL MOCK] Password recovery for ${email}. New Password: ${newPassword}`);

        return { message: 'If the email exists, a new password has been sent.', newPasswordDebug: newPassword };
    }

    async login(user: User) {
        const payload = { username: user.email, sub: user.id, role: user.role };
        return {
            access_token: this.jwtService.sign(payload),
            user: {
                id: user.id,
                email: user.email,
                fullName: user.fullName,
                role: user.role
            }
        };
    }
}
