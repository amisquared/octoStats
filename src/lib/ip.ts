function getRealIpFromReverseProxy(req: Request): string | null {
    const xff = req.headers.get("x-forwarded-for");
    if (!xff) return null;
    const ips = xff.split(",").map(s => s.trim()).filter(Boolean);
    return ips.length > 0 ? ips[0] : null;
}

export function getRealIp(server, req: Request): string | null {
    const cf_ip = req.headers.get("cf-connecting-ip")
    const req_ip = server.requestIP(req)?.address

    // cf
    if (cf_ip) return cf_ip;

    // rev prox
    const ngrok_ip = getRealIpFromReverseProxy(req);
    if (ngrok_ip) return ngrok_ip;

    // real_ip
    const real_ip = req.headers.get("x-real-ip");
    if (real_ip) return real_ip.trim();

    // original ip from req
    if (req_ip) return req_ip;

    // null
    return null;
}