# Template: Environment Configuration Example

Use this as a starting point for `.env.example` in the project root. It documents all configuration keys with placeholder values and descriptions.

---

```bash
# =============================================================================
# {{PROJECT_NAME}} — Environment Configuration
# =============================================================================
# Copy this file to .env and fill in the values for your environment.
# NEVER commit .env to source control — only .env.example.

# -----------------------------------------------------------------------------
# Application
# -----------------------------------------------------------------------------
NODE_ENV=development                    # development | staging | production
APP_PORT=3000                           # Port the application listens on
APP_LOG_LEVEL=info                      # error | warn | info | debug

# -----------------------------------------------------------------------------
# Database
# -----------------------------------------------------------------------------
DATABASE_URL=postgresql://user:pass@localhost:5432/{{project_name}}_dev
DATABASE_POOL_MIN=2                     # Minimum connection pool size
DATABASE_POOL_MAX=10                    # Maximum connection pool size

# -----------------------------------------------------------------------------
# Authentication
# -----------------------------------------------------------------------------
# JWT_SECRET=<generate-a-strong-secret>       # Used to sign JWT tokens
# JWT_EXPIRY=3600                             # Token expiry in seconds

# -----------------------------------------------------------------------------
# External Services
# -----------------------------------------------------------------------------
# API_BASE_URL=https://api.example.com        # Third-party API base URL
# API_KEY=<your-api-key>                      # API authentication key
# API_TIMEOUT_MS=5000                         # Request timeout in milliseconds

# -----------------------------------------------------------------------------
# Cloud / Infrastructure
# -----------------------------------------------------------------------------
# AWS_REGION=us-east-1                        # AWS region
# AWS_PROFILE=<profile>                       # AWS CLI profile (local dev only)
# S3_BUCKET_NAME=<bucket>                     # S3 bucket for file storage

# -----------------------------------------------------------------------------
# Observability
# -----------------------------------------------------------------------------
# SENTRY_DSN=<dsn>                            # Error tracking DSN
# OTEL_EXPORTER_ENDPOINT=<endpoint>           # OpenTelemetry collector endpoint
```

## Usage Notes

- **Required variables** are uncommented with placeholder values.
- **Optional variables** are commented out — uncomment and fill in as needed.
- **Secrets** (`JWT_SECRET`, `API_KEY`, etc.) should come from a secret manager in non-local environments.
- Keep this file in sync with actual config requirements — when a new config key is added to code, add it here.
