import { handleCollect } from "./routes/collect";
import { getRealIp } from "./lib/ip";
import { PORT } from "./config"
import { handleStats } from "./routes/stats";

const server = Bun.serve({
    port: PORT,
    async fetch(req, server) {
        const url = new URL(req.url);

        if (url.pathname === "/api/v1/collect" && req.method === "POST") {
            const ip = getRealIp(server, req);
            return handleCollect(req, ip);
        }

        if (url.pathname === "/api/v1/collect" && req.method === "GET") {
            return handleStats(req);
        }

        return new Response("Not found", { status: 404 });
    },
});

console.log(`octoStats running on ${server.url}`);