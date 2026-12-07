function getRealIpFromNgrok(req: Request): string | null {
    const xff = req.headers.get("x-forwarded-for");
    if (!xff) return null;
    const ips = xff.split(",").map(s => s.trim()).filter(Boolean);
    return ips.length > 0 ? ips[ips.length - 1] : null;
}

export function getRealIp(server, req: Request): string | null {
    const cf_ip = req.headers.get("cf-connecting-ip")
    const req_ip = server.requestIP(req)?.address

    // cf_ip > ngrok ip > request ip
    // cf is more trustworthy of an ip source,
    // so choose it first, ngrok is a bit of a stretch :c

    // cf
    if (cf_ip) return cf_ip;

    // ngrok
    const ngrok_ip = getRealIpFromNgrok(req);
    if (ngrok_ip) return ngrok_ip;

    // original ip from req
    if (req_ip) return req_ip;

    // null
    return null;
}