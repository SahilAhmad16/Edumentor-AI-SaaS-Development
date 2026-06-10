# EduMentor AI API Documentation

Base URL: `/api/v1`

## Authentication
- `POST /auth/register`
- `POST /auth/login`
- `POST /auth/google`

## User
- `GET /users/me`
- `PATCH /users/me/goals`

## AI Agents
- `POST /agents/career-advisor`
- `POST /agents/roadmap`
- `POST /agents/skill-gap`
- `POST /agents/resume`
- `POST /agents/interview`
- `POST /agents/productivity`

## Analytics
- `GET /analytics/overview`

## Admin
- `GET /admin/metrics`
- `POST /admin/notifications`

See `backend/openapi.yaml` for OpenAPI schema.