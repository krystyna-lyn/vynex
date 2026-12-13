
import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Redis } from 'ioredis';

@Injectable()
export class RedisService extends Redis {
    public constructor(private readonly configService: ConfigService) {
        super({
            username: configService.get<string>('REDIS_USER'),
            password: configService.get<string>('REDIS_PASSWORD'),
            host: configService.getOrThrow<string>('REDIS_HOST'),
            port: configService.getOrThrow<number>('REDIS_PORT'),
        });

        this.on('connect', () => {
            console.log('Redis: connecting...');
        });

        this.on('ready', () => {
            console.log('Redis: ready');
        });

        this.on('error', (error) => {
            console.error('Redis connection error:', error.message);
        });
    }
}
