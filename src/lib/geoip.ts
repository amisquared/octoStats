import { Reader } from "@maxmind/geoip2-node";
import { readFileSync } from "node:fs"

const DB_BUFFER = readFileSync(process.env.GEOIP_DB ?? "./data/GeoLite2-Country.mmdb");
const reader = Reader.openBuffer(DB_BUFFER);

export function getCountryFromIp(ip: string | null): string | null {
    if (!ip) return null;
    try {
        const res = reader.country(ip);
        return res.country?.isoCode ?? null;
    } catch {
        return null
    }
}