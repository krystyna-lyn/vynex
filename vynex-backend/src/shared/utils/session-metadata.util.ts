import type { Request } from 'express';
import type { SessionMetadata } from "../types/session.metatypes.js";
import { lookup } from 'geoip-lite';
import DeviceDetector = require('device-detector-js');
import { IS_DEV_ENV } from "./is-dev.util.js";

export function getSessionMetadata(
    req: Request,
    userAgent: string,
): SessionMetadata {
    const getHeaderIp = (value: string | string[] | undefined): string | undefined => {
        const header = Array.isArray(value) ? value[0] : value;
        return header?.split(',')[0]?.trim() || undefined;
    };

    const ip = IS_DEV_ENV
        ? '173.166.164.121'
        : getHeaderIp(req.headers['cf-connecting-ip']) ??
        getHeaderIp(req.headers['x-forwarded-for']) ??
        req.ip ??
        '';

    const location = lookup(ip);
    const device = new DeviceDetector().parse(userAgent);

    return {
        location: {
            country: location?.country || 'Unknown',
            city: location?.city || 'Unknown',
            longitude: location?.ll?.[1] || 0,
            latitude: location?.ll?.[0] || 0,
        },
        device: {
            browser: device?.client?.name || 'Unknown',
            os: device?.os?.name || 'Unknown',
            type: device?.device?.type || 'Unknown',
        },
        ip
    }
}