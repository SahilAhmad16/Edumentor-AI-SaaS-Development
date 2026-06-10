# EduMentor AI Deployment Guide

## Frontend (Vite + React)
1. Build the frontend: `npm run build`.
2. Deploy `dist/` to Azure Static Web Apps, Vercel, or Netlify.
3. Set `VITE_API_BASE_URL` to backend API URL.

## Backend (Express + TypeScript)
1. Go to `backend/` and install dependencies listed in `backend/README.md`.
2. Set environment variables from `backend/.env.example`.
3. Run with process manager (PM2) or container runtime.
4. Deploy to Azure Web App for Linux using `infra/azure/webapp.bicep`.

## Azure Steps
1. Create resource group and deploy Bicep template.
2. Configure Web App settings with JWT, MongoDB, and Azure OpenAI secrets.
3. Enable HTTPS-only and custom domain.
4. Enable Application Insights and alerting.

## Production Hardening Checklist
- Rotate JWT and API keys with Azure Key Vault.
- Restrict CORS to frontend domain.
- Enforce strong password policy and optional MFA.
- Enable MongoDB Atlas backup and PITR.
- Add CI/CD with security scanning and dependency audit.