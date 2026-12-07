import { handleCollect } from "./routes/collect";
import { PORT } from "./config"

const server = Bun.serve({
    port: PORT,
    async fetch(req, server) {
        const url = new URL(req.url);

        if (url.pathname === "/api/collect" && req.method === "POST") {
            const ip = server.requestIP(req)?.address ?? null;
            return handleCollect(req, ip);
        }

        return new Response("Not found", { status: 404 });
    },
});

console.log(`octoStats running on ${server.url}`);