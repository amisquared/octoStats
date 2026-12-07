import { createHash, randomBytes } from "node:crypto";

let currentSalt: string | null = null;
let currentSaltDate: string | null = null;

function getSalt(): string {
    const today = new Date().toISOString().slice(0, 10);
    if (currentSaltDate !== today || !currentSalt) {
        currentSalt = randomBytes(32).toString('hex');
        currentSaltDate = today;
    }
    return currentSalt;
}

export function getUniqueVisitorFingerprint(
    ip: string | null,
    ua: string | null,
): string | null {
    if (!ip || !ua) return null;

    const salt = getSalt();
    const input = `${salt}:${ip}:${ua}`;

    return createHash("sha256").update(input).digest("hex").slice(0, 16);
}