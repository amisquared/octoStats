import { handleCollect } from "./routes/collect";
import { getRealIp } from "./lib/ip";
import { PORT, CORS_ORIGIN } from "./config"
import { handleStats } from "./routes/stats";

const corsHeaders = {
    "Access-Control-Allow-Origin": CORS_ORIGIN,
    "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    "Access-Control-Allow-Credentials": "true", 
}

const server = Bun.serve({
    port: PORT,
    async fetch(req, server) {
        const url = new URL(req.url);
        let res: Response;

        if (req.method === "OPTIONS") {
            res = new Response(null, { status: 204, headers: corsHeaders });
        } else if (url.pathname === "/api/v1/collect" && req.method === "POST") {
            const ip = getRealIp(server, req);
            res = await handleCollect(req, ip);
        } else if (url.pathname === "/api/v1/stats" && req.method === "GET") {
            res = await handleStats(req);
        } else {
            res = new Response("Not found", { status: 404 });
        };

        for (const [k, v] of Object.entries(corsHeaders)) res.headers.set(k, v);
        return res;        
    },
});

console.log(`octoStats running on ${server.url}`);
