# EduMentor AI Backend (Express + TypeScript)

## Required Packages

Install in `backend/`:

```bash
npm init -y
npm install express mongoose zod jsonwebtoken bcryptjs cors helmet morgan express-rate-limit dotenv
npm install -D typescript tsx @types/express @types/jsonwebtoken @types/bcryptjs @types/cors @types/morgan @types/node
```

## Run

```bash
npx tsx src/server.ts
```

## Folder Structure

```text
backend/
  src/
    config/
      db.ts
      env.ts
    middleware/
      auth.ts
      rateLimit.ts
      validate.ts
    models/
      AgentReport.ts
      LearningProgress.ts
      User.ts
    routes/
      admin.ts
      agents.ts
      analytics.ts
      auth.ts
      users.ts
    services/
      aiOrchestrator.ts
    server.ts
  .env.example
  openapi.yaml
  tsconfig.json
```

## Security Controls

- JWT authentication and role-based authorization.
- Password hashing with bcrypt.
- Input validation with Zod.
- API rate limiting via express-rate-limit.
- HTTP hardening with Helmet.

## MongoDB Atlas Collections

- `users`: account, role, goals, skill profile.
- `agentreports`: AI input/output history and usage tokens.
- `learningprogresses`: analytics time series and readiness scores.

## Deployment Guide (Azure)

1. Create Azure Web App (Linux, Node 20).
2. Configure app settings from `.env.example`.
3. Add MongoDB Atlas IP access for Azure outbound addresses.
4. Deploy with GitHub Actions or Azure DevOps using `infra/azure/webapp.bicep`.
5. Enable Application Insights and set alerts on 5xx errors and latency.
