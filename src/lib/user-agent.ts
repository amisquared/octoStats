import { UAParser, type ICPU } from "ua-parser-js";
import { isAIAssistant, isBot, isAICrawler } from "ua-parser-js/bot-detection";

export type DeviceType = "desktop" | 
                        "mobile" | 
                        "tablet" | 
                        "tv" | 
                        "smartfridge" | 
                        "console" | 
                        "bot" |
                        "ai" |
                        "scraper" |
                        "unknown"

export function getDeviceType(ua: string | null): DeviceType {
    if (!ua) return "unknown";

    if (isBot(ua)) return "bot";
    if (isAIAssistant(ua)) return "ai";
    if (isAICrawler(ua)) return "ai";

    const device = new UAParser(ua).getDevice();

    if (device.type === "mobile") return "mobile";
    if (device.type === "tablet") return "tablet";

    return "desktop";
}

export function getCPU(ua: string | null): string {
    if (!ua) return "unknown";
    
    const { architecture } = new UAParser(ua).getCPU()
    return architecture ?? "unknown";
}

export function getBrowser(ua: string | null): string {
    if (!ua) return "unknown";
    return new UAParser(ua).getBrowser().name ?? "unknown";
}

export function getDeviceVendor(ua: string | null): string {
    if (!ua) return "unknown";
    return new UAParser(ua).getDevice().vendor ?? "unknown";
}