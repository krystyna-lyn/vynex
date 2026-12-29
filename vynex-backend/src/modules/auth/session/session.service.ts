import { Injectable, InternalServerErrorException, UnauthorizedException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { PrismaService } from '../../../core/prisma/prisma.service.js';
import { LoginInput } from './inputs/login.input.js';
import type { Request } from 'express';
import { verify } from 'argon2';
import { getSessionMetadata } from '../../../shared/utils/session-metadata.util.js';

@Injectable()

export class SessionService {
    public constructor(
        private readonly prismaService: PrismaService,
        private readonly configService: ConfigService,
    ) { }

    public async login(req: Request, input: LoginInput) {
        const { login, password } = input;

        const user = await this.prismaService.user.findFirst({
            where: {
                OR: [
                    { username: { equals: login } },
                    { email: { equals: login } }
                ]
            },
        });

        if (!user) {
            throw new UnauthorizedException('Invalid credentials');
        }

        const isValidPassword = await verify(user.password, password);

        if (!isValidPassword) {
            throw new UnauthorizedException('Invalid credentials');
        }

        const userAgent = req.headers['user-agent'] || '';
        const metadata = getSessionMetadata(req, userAgent);

        return new Promise((resolve, reject) => {
            req.session.createdAt = new Date();
            req.session.userId = user.id;
            req.session.metadata = metadata;

            req.session.save((err) => {
                if (err) {
                    return reject(new InternalServerErrorException('Failed to save session'));
                }
                resolve(user);
            });

        });
    }

    public async logout(req: Request) {
        return new Promise((resolve, reject) => {
            req.session.destroy((err) => {
                if (err) {
                    return reject(new InternalServerErrorException('Failed to destroy session'));
                }
                req.res?.clearCookie(
                    this.configService.getOrThrow<string>('SESSION_NAME'),
                );
                resolve(true);
            });
        });
    }
}
