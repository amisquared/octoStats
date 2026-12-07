export const PORT = process.env.PORT ?? 8080;
export const GEOIP_DB = process.env.GEOIP_DB ?? "./data/GeoLite2-Country.mmdb";
export const SQLITE_DB = process.env.SQLITE_DB ?? "sqlite://./data/analytics.db";