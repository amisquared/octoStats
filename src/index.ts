import { handleCollect } from "./routes/collect";
import { getRealIp } from "./lib/ip";
import { PORT } from "./config"

const server = Bun.serve({
    port: PORT,
    async fetch(req, server) {
        const url = new URL(req.url);

        if (url.pathname === "/api/collect" && req.method === "POST") {
            const ip = getRealIp(server, req);
            return handleCollect(req, ip);
        }

        return new Response("Not found", { status: 404 });
    },
});

console.log(`octoStats running on ${server.url}`);