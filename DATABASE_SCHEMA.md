# EduMentor AI Database Schema

## users
- `name` string
- `email` string unique
- `passwordHash` string
- `role` enum(`user`, `admin`)
- `provider` enum(`local`, `google`)
- `goals` string[]
- `skills` string[]
- `careerMatchScore` number
- timestamps

## agentreports
- `userId` ObjectId -> users
- `agentType` enum(`career`, `roadmap`, `skill-gap`, `resume`, `interview`, `productivity`)
- `input` mixed
- `output` mixed
- `usageTokens` number
- timestamps

## learningprogresses
- `userId` ObjectId -> users (unique)
- `learningHours` number
- `completedSkills` number
- `careerReadinessScore` number
- `interviewPerformance` number
- `resumeTrend` number[]
- `consistencyScore` number
- timestamps