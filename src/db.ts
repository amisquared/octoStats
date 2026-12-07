import { SQL } from "bun";
import { SQLITE_DB } from "./config"

const sql = new SQL(SQLITE_DB)

export { sql };

export async function insertEvent(event: {
    path: string;
    referrer: string | null;
    userAgent: string | null;
    browser: string | null;
    cpuArch: string | null;
    os: string | null;
    deviceVendor: string | null;
    deviceType: string | null;
    country: string | null;
    visitorHash: string | null;
    timestamp: number;
}) {
    await sql`
        INSERT INTO events (path, referrer, user_agent, browser, cpu_arch, os, device_vendor, device_type, country, visitor_hash, timestamp)
        VALUES (${event.path}, ${event.referrer}, ${event.userAgent}, ${event.browser}, ${event.cpuArch}, ${event.os}, ${event.deviceVendor}, ${event.deviceType}, ${event.country}, ${event.visitorHash}, ${event.timestamp})
    `; 
}

export async function getPageViews(days: number) {
    return await sql`
        SELECT date(timestamp / 1000, 'unixepoch') as date, COUNT(*) as views
        FROM events
        WHERE timestamp > (strftime('%s','now') - ${days * 86400}) * 1000
            AND device_type NOT IN ('bot', 'ai', 'scraper')
        GROUP BY date(timestamp / 1000, 'unixepoch')
        ORDER BY date ASC
    `;
}

export async function getTopPages(days: number, limit = 10) {
    return await sql`
        SELECT path, COUNT(*) as views
        FROM events
        WHERE timestamp > (strftime('%s','now') - ${days * 86400}) * 1000
            AND device_type NOT IN ('bot', 'ai', 'scraper')
        GROUP BY path
        ORDER BY views DESC
        LIMIT ${limit}
    `;
}

export async function getTopDevices(days: number) {
    return await sql`
        SELECT device_type, COUNT(*) as views
        FROM events
        WHERE timestamp > (strftime('%s','now') - ${days * 86400}) * 1000
            AND device_type IS NOT NULL
        GROUP BY device_type
        ORDER BY views DESC
    `;
}

export async function getTopCountries(days: number, limit = 10) {
    return await sql`
        SELECT country, COUNT(*) as views
        FROM events
        WHERE timestamp > (strftime('%s','now') - ${days * 86400}) * 1000
            AND country IS NOT NULL
        GROUP BY country
        ORDER BY views DESC
        LIMIT ${limit}
    `;
}

export async function getUniqueVisitors(days: number) {
    return await sql`
        SELECT date(timestamp / 1000, 'unixepoch') as date, COUNT(*) as views, COUNT(DISTINCT visitor_hash) as visitors
        FROM events
        WHERE timestamp > (strftime('%s','now') - ${days * 86400}) * 1000
            AND visitor_hash IS NOT NULL
            AND device_type NOT IN ('bot', 'ai', 'scraper')
        GROUP BY date(timestamp / 1000, 'unixepoch')
        ORDER BY date ASC
    `
}

export async function getTopOS(days: number, limit = 10) {
    return await sql`
        SELECT os, COUNT(*) as views
        FROM events
        WHERE timestamp > (strftime('%s','now') - ${days * 86400}) * 1000
            AND os IS NOT NULL
            AND device_type NOT IN ('bot', 'ai', 'scraper')
        GROUP BY os
        ORDER BY views DESC
        LIMIT ${limit}
    `;
}

export async function getTopBrowser(days: number, limit = 10) {
    return await sql`
        SELECT browser, COUNT(*) as views
        FROM events
        WHERE timestamp > (strftime('%s','now') - ${days * 86400}) * 1000
            AND browser IS NOT NULL
            AND device_type NOT IN ('bot', 'ai', 'scraper')
        GROUP BY browser
        ORDER BY views DESC
        LIMIT ${limit}
    `;
}

export async function getTopDVendor(days: number, limit = 10) {
    return await sql`
        SELECT device_vendor, COUNT(*) as views
        FROM events
        WHERE timestamp > (strftime('%s','now') - ${days * 86400}) * 1000
            AND device_vendor IS NOT NULL
            AND device_type NOT IN ('bot', 'ai', 'scraper')
        GROUP BY device_vendor
        ORDER BY views DESC
        LIMIT ${limit}
    `;
}

export async function getTopReferrer(days: number, limit = 10) {
    return await sql`
        SELECT referrer, COUNT(*) as views
        FROM events
        WHERE timestamp > (strftime('%s','now') - ${days * 86400}) * 1000
            AND referrer IS NOT NULL
            AND referrer != ''
            AND device_type NOT IN ('bot', 'ai', 'scraper')
        GROUP BY referrer
        ORDER BY views DESC
        LIMIT ${limit}
    `;
}

export async function getBotViews(days: number) {
    return await sql`
        SELECT COUNT(*) as views
        FROM events
        WHERE timestamp > (strftime('%s','now') - ${days * 86400}) * 1000
            AND device_type IN ('bot', 'ai', 'scraper')
    `;
}

export async function getAIAssistants(days: number) {
    return await sql`
        SELECT COUNT(*) as views
        FROM events
        WHERE timestamp > (strftime('%s','now') - ${days * 86400}) * 1000
            AND device_type = 'ai'
    `;
}

export async function getAIScrapers(days: number) {
    return await sql`
        SELECT COUNT(*) as views
        FROM events
        WHERE timestamp > (strftime('%s','now') - ${days * 86400}) * 1000
            AND device_type = 'scraper'
    `;
}

export async function getCrawlers(days: number) {
    return await sql`
        SELECT COUNT(*) as views
        FROM events
        WHERE timestamp > (strftime('%s','now') - ${days * 86400}) * 1000
            AND device_type = 'bot'
    `;
}