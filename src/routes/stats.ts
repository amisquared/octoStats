import * as db from "../db";

export async function handleStats(req: Request) {
    const url = new URL(req.url);
    const days = Number(url.searchParams.get("days") ?? "7");
    const limit = Number(url.searchParams.get("limit") ?? "14");

    const [
        pageviews, uniqueVisitors, topPages, topDevices, topCountries, 
        topOS, topBrowsers, topVendors, topReferrers,
    ] = await Promise.all([
        db.getPageViews(days),
        db.getUniqueVisitors(days),
        db.getTopPages(days, limit),
        db.getTopDevices(days),
        db.getTopCountries(days, limit),
        db.getTopOS(days, limit),
        db.getTopBrowser(days, limit),
        db.getTopDVendor(days, limit),
        db.getTopReferrer(days, limit),
    ]);

    return Response.json({
        pageviews, uniqueVisitors, topPages, topDevices, topCountries, 
        topOS, topBrowsers, topVendors, topReferrers,
    });
}