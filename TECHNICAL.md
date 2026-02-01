# Technical Guide

## Architecture Overview

```
Environment Variables
  GAMEBALL_API_KEY, GAMEBALL_SECRET_KEY, GAMEBALL_BASE_URL
         │
         ▼
   ┌─────────────┐      ┌──────────────────┐
   │  index.ts   │─────▶│    server.ts      │
   │ (stdio      │      │ Creates McpServer │
   │  transport)  │      │ Registers tools   │
   └─────────────┘      └────────┬─────────┘
                                  │
                    12 register*Tools() calls
                                  │
                    ┌─────────────┼─────────────┐
                    ▼             ▼              ▼
              tools/auth.ts  tools/customers.ts  ...
                    │             │
                    ▼             ▼
              ┌──────────────────────┐
              │   GameballClient     │
              │  (http-client.ts)    │
              │  - Auth headers      │
              │  - Path interpolation│
              │  - Error handling    │
              └──────────┬──────────┘
                         │
                    native fetch()
                         │
                         ▼
               Gameball API (v4.0)
               api.gameball.co
```

## Adding a New Tool

1. **Update `tool-manifest.json`** — add the new tool's method and path
2. **Add/update the schema** in `src/schemas/<domain>.ts`:
   ```typescript
   export const MyNewSchema = {
     paramName: z.string().describe('Description'),
   };
   ```
3. **Register the tool** in `src/tools/<domain>.ts`:
   ```typescript
   server.registerTool('my-new-tool', {
     title: 'My New Tool',
     description: 'What it does. Requires SecretKey.',
     inputSchema: MyNewSchema,
   }, async (input) => ({
     content: [{ type: 'text' as const, text: await client.request({
       method: 'POST',
       path: '/api/v4.0/integrations/...',
       body: input,
       requiresSecretKey: true,
     })}],
   }));
   ```
4. **Rebuild**: `npm run build`
5. **Verify**: `npm run sync-check` should show the new tool as covered

## HTTP Client

`src/http-client.ts` exports the `GameballClient` class:

- **Path interpolation**: `/customers/{customerId}` + `{ customerId: "abc" }` → `/customers/abc`
- **Auth headers**: `APIKey` always sent; `SecretKey` only when `requiresSecretKey: true`
- **Error handling**: Returns descriptive text strings, never throws exceptions
- **No response caching**: Every call hits the API directly to avoid security risks from stale/leaked data
- **Response format**: JSON responses are pretty-printed; non-JSON is returned as-is

## Schema Organization

```
src/schemas/
├── common.ts          # MerchantSchema, LineItemSchema, channelMergingFields
├── auth.ts            # Auth-specific schemas
├── customers.ts       # Customer attribute schemas, pagination params
├── transactions.ts    # Transaction request schemas
└── ...                # One file per domain
```

- `common.ts` provides reusable schemas shared across domains (merchant, line items, channel merging fields)
- Domain schemas reference common schemas via imports
- Schemas use Zod `.describe()` for LLM-friendly parameter descriptions

## Tool Registration Pattern

Each `src/tools/<domain>.ts` exports a single function:

```typescript
export function register<Domain>Tools(server: McpServer, client: GameballClient): void {
  // Register all tools for this domain
}
```

`server.ts` imports and calls all 12 registration functions, keeping it under 40 lines.

## Sync Check Script

Located in `scripts/`:

| File | Purpose |
|------|---------|
| `github-fetcher.ts` | Fetches OpenAPI spec from GitHub with commit SHA-based caching |
| `openapi-parser.ts` | Extracts v4.0 integration endpoints from the spec |
| `sync-check.ts` | Compares API endpoints against `tool-manifest.json` |

Cache is stored at `~/.cache/gameball-integration-mcp/`:
- `manifest.json` — stores the commit SHA and timestamp
- `openapi.json` — cached OpenAPI spec

Cache invalidation: On each run, checks the latest commit SHA (1 API call). If it matches the cached SHA, uses the cached spec. If different, re-fetches. Falls back to stale cache if GitHub is unreachable.

## Security

- **No API response caching** — every tool call hits the API directly to avoid stale or leaked data
- **No secrets in tool descriptions** — API keys are injected by the HTTP client, not exposed to the LLM
- **SecretKey gating** — only sent on endpoints that require it; missing SecretKey returns a clear error
- **Secrets in environment variables** — never hardcoded in source files

## Dependencies

| Package | Purpose |
|---------|---------|
| `@modelcontextprotocol/sdk` | MCP protocol implementation (server, stdio transport) |
| `zod` | Input schema validation for tool parameters |

No HTTP library needed — uses Node.js 20+ built-in `fetch()`.
