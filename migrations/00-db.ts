import { sql } from "../src/db";

await sql`
    CREATE TABLE IF NOT EXISTS events (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        path TEXT NOT NULL,
        referrer TEXT,
        user_agent TEXT,
        browser TEXT,
        cpu_arch TEXT,
        os TEXT,
        device_vendor TEXT,
        device_type TEXT,
        country TEXT,
        visitor_hash TEXT,
        timestamp INTEGER NOT NULL,
        created_at TEXT DEFAULT CURRENT_TIMESTAMP
    )
`

await sql`
    CREATE INDEX IF NOT EXISTS idx_events_timestamp ON events(timestamp)
`;

await sql`
    CREATE INDEX IF NOT EXISTS idx_events_visitor ON events(visitor_hash)
`;

await sql`
    CREATE INDEX IF NOT EXISTS idx_events_device_type ON events(device_type);
`;

console.log("Migration 00 complete");
await sql.close();