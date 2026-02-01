# Gameball Integration MCP Server

An MCP (Model Context Protocol) server that wraps the Gameball v4 integration APIs as 71 individual tools, enabling AI assistants to interact with the Gameball loyalty and engagement platform.

## Prerequisites

- **Node.js** >= 20
- **Gameball API Key** (required for all endpoints)
- **Gameball Secret Key** (required for sensitive endpoints)

## Installation

```bash
git clone <repository-url>
cd gameball-integration-mcp
npm install
npm run build
```

## Configuration

Set the following environment variables:

| Variable | Required | Default | Description |
|----------|----------|---------|-------------|
| `GAMEBALL_API_KEY` | Yes | — | Sent as `APIKey` header on all requests |
| `GAMEBALL_SECRET_KEY` | No | — | Sent as `SecretKey` header on protected endpoints |
| `GAMEBALL_BASE_URL` | No | `https://api.gameball.co` | Gameball API base URL |
| `GITHUB_TOKEN` | No | — | GitHub token for sync-check script (higher rate limits) |

## Usage with Claude Code

Add to your `~/.claude/settings.json`:

```json
{
  "mcpServers": {
    "gameball-integration": {
      "command": "node",
      "args": ["<path-to>/gameball-integration-mcp/dist/index.js"],
      "env": {
        "GAMEBALL_API_KEY": "your-api-key",
        "GAMEBALL_SECRET_KEY": "your-secret-key"
      }
    }
  }
}
```

Or for development:

```json
{
  "mcpServers": {
    "gameball-integration": {
      "command": "npx",
      "args": ["tsx", "<path-to>/gameball-integration-mcp/src/index.ts"],
      "env": {
        "GAMEBALL_API_KEY": "your-api-key",
        "GAMEBALL_SECRET_KEY": "your-secret-key"
      }
    }
  }
}
```

## Available Tools (71)

### Auth (1)
| Tool | Description | SecretKey |
|------|-------------|-----------|
| `get-customer-session-token` | Generate a JWT session token for a customer | Yes |

### Batch (9)
| Tool | Description | SecretKey |
|------|-------------|-----------|
| `get-batch-status` | Check batch job status | Yes |
| `stop-batch` | Stop a running batch job | Yes |
| `batch-balance-inquiry` | Bulk query customer balances | Yes |
| `batch-balance-adjustment` | Bulk adjust point balances | Yes |
| `batch-events` | Bulk send events | Yes |
| `batch-cashback` | Bulk issue cashback | Yes |
| `batch-redeem` | Bulk redeem points | Yes |
| `batch-customers` | Bulk create/update customers | Yes |
| `batch-orders` | Bulk track orders | Yes |

### Configurations (10)
| Tool | Description | SecretKey |
|------|-------------|-----------|
| `get-cashback-config` | Get cashback configuration | No |
| `get-tiers-config` | Get VIP tiers configuration | No |
| `get-reward-campaigns-config` | Get reward campaigns configuration | No |
| `get-redemption-config` | Get redemption configuration | No |
| `get-coupon-options-config` | Get coupon options | No |
| `get-widget-config` | Get widget configuration | No |
| `get-referral-config` | Get referral configuration | No |
| `get-coupon-config` | Get coupon webhook configuration | Yes |
| `update-coupon-config` | Update coupon webhook configuration | Yes |
| `get-tags-config` | Get tags configuration | Yes |

### Coupons (7)
| Tool | Description | SecretKey |
|------|-------------|-----------|
| `create-predefined-coupon` | Generate a coupon from a redemption rule | Yes |
| `validate-single-coupon` | Validate and optionally lock a coupon | No |
| `validate-coupons` | Validate multiple coupons | No |
| `get-coupon-lock` | Get lock details | Yes |
| `burn-coupon` | Mark coupons as used | Yes |
| `release-coupon` | Release a coupon lock | Yes |
| `apply-automatic-coupon` | Apply automatic promotions | No |

### Custom (2)
| Tool | Description | SecretKey |
|------|-------------|-----------|
| `get-customers-count` | Get total customer count | No |
| `add-to-cart` | Track a cart event | No |

### Customers (21)
| Tool | Description | SecretKey |
|------|-------------|-----------|
| `create-customer` | Create or update a customer | No |
| `get-customer` | Get basic customer info | No |
| `get-customer-details` | Get full customer details (PII) | Yes |
| `delete-customer` | Delete customer (POST) | Yes |
| `delete-customer-by-id` | Delete customer (DELETE) | Yes |
| `get-customer-balance` | Get points balance | Yes |
| `get-customer-referrals` | List referred customers | Yes |
| `get-customer-referrals-count` | Count referred customers | Yes |
| `attach-customer-tags` | Add tags to customer | Yes |
| `detach-customer-tags` | Remove tags from customer | Yes |
| `get-customer-tier-progress` | Get VIP tier progress | Yes |
| `get-customer-campaigns-progress` | Get campaign progress | Yes |
| `get-customer-activities` | Get activity logs | Yes |
| `get-customer-activities-count` | Count activity logs | Yes |
| `get-customer-hash` | Get verification hash | Yes |
| `get-customer-notifications` | List notifications | No |
| `get-customer-notifications-count` | Count notifications | No |
| `mark-customer-notifications-read` | Mark notifications as read | Yes |
| `get-customer-automation-campaigns` | Get automation campaigns | No |
| `get-customer-coupons` | Get discount codes | Yes |
| `get-customer-tags` | Get customer tags | Yes |

### Events (1)
| Tool | Description | SecretKey |
|------|-------------|-----------|
| `send-events` | Send customer events to trigger rewards | No |

### Leaderboard (1)
| Tool | Description | SecretKey |
|------|-------------|-----------|
| `get-leaderboard` | Get customer leaderboard | No |

### Orders (4)
| Tool | Description | SecretKey |
|------|-------------|-----------|
| `track-order` | Track a new order | Yes |
| `get-order-transactions` | List order transactions | Yes |
| `get-order-summary` | Get order summary | Yes |
| `calculate-order-cashback` | Calculate expected cashback | No |

### Payments (1)
| Tool | Description | SecretKey |
|------|-------------|-----------|
| `handle-payment` | Record a payment and trigger rewards | Yes |

### Referrals (1)
| Tool | Description | SecretKey |
|------|-------------|-----------|
| `validate-referral-code` | Validate a referral code | No |

### Transactions (13)
| Tool | Description | SecretKey |
|------|-------------|-----------|
| `list-transactions` | List transactions with filters | Yes |
| `get-transactions-customer-view` | List with customer data | Yes |
| `get-transactions-count` | Count transactions | Yes |
| `issue-cashback` | Award cashback points | Yes |
| `redeem-points` | Redeem loyalty points | Yes |
| `create-manual-transaction` | Manual point adjustment | Yes |
| `hold-points` | Reserve points | Yes |
| `get-hold-details` | Get hold details | Yes |
| `reverse-hold` | Release held points | Yes |
| `refund-transaction` | Refund a transaction | Yes |
| `flexible-refund` | Refund with cash/points split | Yes |
| `generate-otp` | Generate OTP for verification | Yes |
| `activate-transaction` | Activate pending transaction | Yes |

## Error Handling

All errors are returned as text responses (the server never crashes):
- Missing `GAMEBALL_API_KEY` returns a configuration error message
- Missing `GAMEBALL_SECRET_KEY` for protected endpoints returns a clear error
- HTTP errors include the status code and response body
- Network errors include the failure reason

## Keeping Tools in Sync

Run the sync-check script to detect drift between MCP tools and the actual API:

```bash
npm run sync-check
```

This fetches the OpenAPI spec from the `gameballers/gameball-docs` GitHub repo, caches it locally using commit SHA-based invalidation, and compares all endpoints against `tool-manifest.json`. It reports missing endpoints, extra tools, and mismatches.

## Scripts

| Script | Description |
|--------|-------------|
| `npm run build` | Compile TypeScript to `dist/` |
| `npm run start` | Run compiled server |
| `npm run dev` | Run with tsx (no build needed) |
| `npm run sync-check` | Check API endpoint coverage |
