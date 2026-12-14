
import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { createClient } from 'redis';

@Injectable()
export class RedisService {
    public readonly client: ReturnType<typeof createClient>;

    public constructor(private readonly configService: ConfigService) {
        this.client = createClient({
            username: configService.get<string>('REDIS_USER'),
            password: configService.getOrThrow<string>('REDIS_PASSWORD'),
            socket: {
                host: configService.getOrThrow<string>('REDIS_HOST'),
                port: Number(configService.getOrThrow<string>('REDIS_PORT')),
            },
        });

        this.client.on('connect', () => {
            console.log('Redis: connecting...');
        });

        this.client.on('ready', () => {
            console.log('Redis: ready');
        });

        this.client.on('error', (error) => {
            console.error('Redis error:', error.message);
        });
    }

    public async connect() {
        if (!this.client.isOpen) {
            await this.client.connect();
        }
    }

    public async disconnect() {
        if (this.client.isOpen) {
            await this.client.quit();
        }
    }
}
