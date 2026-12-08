# octostats

A minimal statistics server!

## Demo

A demo is available, hosted in [Hack Club Nest](https://hackclub.app), [here](https://stats.milo.hackclub.app/). The dashboard's source code can be found in [here](https://github.com/amisquared/octoStats-example), under the same license.

## Get Started
- Install dependencies:

```bash
bun install
```

- Compile down to a binary
```bash
bun build --compile ./src/index.ts --outfile octostats-server
```

- Grab MaxMind GeoIP database

- Make SQLite database

```bash
$ mkdir data
$ touch analytics.db
$ bun run migrations/00-db.ts
```

- Configure with .env

```env
PORT=8080;
CORS_ORIGIN='http://localhost:3000'
GEOIP_DB="./data/GeoLite2-Country.mmdb"
SQLITE_DB="sqlite://./data/analytics.db"
```

### Parsing data  
`/api/v1/stats?days=x?limit=y` returns:
| Key | Shape | Description |
|-----|-------|-------------|
| `pageviews` | `{ date: string, views: number }[]` | Daily pageview count |
| `uniqueVisitors` | `{ date: string, visitors: number }[]` | Daily unique visitors (deduplicated by `visitor_hash`) |
| `topPages` | `{ path: string, views: number }[]` | Most-visited paths |
| `topDevices` | `{ device_type: string, views: number }[]` | Device breakdown (`desktop`, `mobile`, `tablet`, `bot`, `ai`, `scraper`) |
| `topCountries` | `{ country: string, views: number }[]` | Country breakdown (ISO 3166-1 alpha-2) |
| `topOS` | `{ os: string, views: number }[]` | Operating system breakdown |
| `topBrowser` | `{ browser: string, views: number }[]` | Browser breakdown |
| `topDVendor` | `{ device_vendor: string, views: number }[]` | Device vendor breakdown |
| `topReferrer` | `{ referrer: string, views: number }[]` | Referrer breakdown |

## Licensing
This project is licensed under the **GNU General Public License v3.0**.
