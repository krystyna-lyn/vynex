import { ConflictException, Injectable } from '@nestjs/common';
import { PrismaService } from '../../../core/prisma/prisma.service.js';
import { CreateUserInput } from './input/create.user.input.js';
import { hash } from 'argon2';

@Injectable()
export class AccountService {
    constructor(private readonly prismaService: PrismaService) { }

    public async me(id: string) {
        const user = await this.prismaService.user.findUnique({
            where: { id },
        })

        return user
    }

    public async create(input: CreateUserInput) {
        const { username, email, password } = input

        const isUsernameExists = await this.prismaService.user.findUnique({
            where: { username }
        })

        if (isUsernameExists) {
            throw new ConflictException('This username is already exist')
        }

        const isEmailExist = await this.prismaService.user.findUnique({
            where: { email }
        })

        if (isEmailExist) {
            throw new ConflictException('This email is already exist')
        }

        return this.prismaService.user.create({
            data: {
                username,
                email,
                password: await hash(password),
                displayName: username
            },
            select: {
                id: true,
                username: true,
                email: true,
                displayName: true,
                avatar: true,
                bio: true,
                createdAt: true,
                updatedAt: true
            }
        })
    }

}
