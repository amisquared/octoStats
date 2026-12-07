import { Reader } from "@maxmind/geoip2-node";
import { readFileSync } from "node:fs"
import { GEOIP_DB } from "../config"

const DB_BUFFER = readFileSync(GEOIP_DB);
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