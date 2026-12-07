import { EventSchema } from "../schema";
import { insertEvent } from "../db";
import { getBrowser, getCPU, getDeviceType, getDeviceVendor, getOS } from "../lib/user-agent";
import { getCountryFromIp } from "../lib/geoip";
import { get } from "http";

export async function handleCollect(req: Request, clientIp: string | null) {
    const body = await req.json().catch(() => null);
    const result = EventSchema.safeParse(body);
    if (!result.success) {
        return Response.json({ error: "Invalid payload" }, { status: 400 })
    }

    const ua = req.headers.get("user-agent");

    await insertEvent({
        path: result.data.path,
        referrer: result.data.referrer ?? null,
        userAgent: ua,
        browser: getBrowser(ua),
        cpuArch: getCPU(ua),
        os: getOS(ua),
        deviceType: getDeviceType(ua),
        deviceVendor: getDeviceVendor(ua),
        country: getCountryFromIp(clientIp),
        timestamp: result.data.timestamp, 
    });

    return new Response("OK", { status: 202 });
}