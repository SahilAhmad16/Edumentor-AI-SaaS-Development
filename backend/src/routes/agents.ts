import { Router } from "express";
import { z } from "zod";
import { authenticate } from "../middleware/auth";
import { validateBody } from "../middleware/validate";
import { AgentReportModel } from "../models/AgentReport";
import {
  careerAdvisorAgent,
  interviewCoachAgent,
  learningRoadmapAgent,
  productivityCoachAgent,
  resumeBuilderAgent,
  skillGapAgent,
} from "../services/aiOrchestrator";

const router = Router();

router.post(
  "/career-advisor",
  authenticate,
  validateBody(
    z.object({
      age: z.number().min(14).max(70),
      education: z.string(),
      currentSkills: z.array(z.string()),
      interests: z.array(z.string()),
      budget: z.number().min(0),
      preferredIndustry: z.string(),
    })
  ),
  async (req, res) => {
    const output = careerAdvisorAgent(req.body);
    await AgentReportModel.create({ userId: req.user!.id, agentType: "career", input: req.body, output, usageTokens: 1600 });
    return res.json(output);
  }
);

router.post("/roadmap", authenticate, validateBody(z.object({ targetRole: z.string() })), async (req, res) => {
  const output = learningRoadmapAgent(req.body.targetRole);
  await AgentReportModel.create({ userId: req.user!.id, agentType: "roadmap", input: req.body, output, usageTokens: 1200 });
  return res.json(output);
});

router.post(
  "/skill-gap",
  authenticate,
  validateBody(z.object({ currentSkills: z.array(z.string()), targetSkills: z.array(z.string()) })),
  async (req, res) => {
    const output = skillGapAgent(req.body.currentSkills, req.body.targetSkills);
    await AgentReportModel.create({ userId: req.user!.id, agentType: "skill-gap", input: req.body, output, usageTokens: 900 });
    return res.json(output);
  }
);

router.post("/resume", authenticate, validateBody(z.object({ role: z.string() })), async (req, res) => {
  const output = resumeBuilderAgent(req.body.role);
  await AgentReportModel.create({ userId: req.user!.id, agentType: "resume", input: req.body, output, usageTokens: 1400 });
  return res.json(output);
});

router.post(
  "/interview",
  authenticate,
  validateBody(z.object({ type: z.enum(["technical", "hr", "behavioral"]) })),
  async (req, res) => {
    const output = interviewCoachAgent(req.body.type);
    await AgentReportModel.create({ userId: req.user!.id, agentType: "interview", input: req.body, output, usageTokens: 1300 });
    return res.json(output);
  }
);

router.post(
  "/productivity",
  authenticate,
  validateBody(z.object({ hoursPerDay: z.number().min(1).max(12) })),
  async (req, res) => {
    const output = productivityCoachAgent(req.body.hoursPerDay);
    await AgentReportModel.create({ userId: req.user!.id, agentType: "productivity", input: req.body, output, usageTokens: 600 });
    return res.json(output);
  }
);

export default router;