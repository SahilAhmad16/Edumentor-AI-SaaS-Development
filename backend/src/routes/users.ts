import { Router } from "express";
import { z } from "zod";
import { authenticate } from "../middleware/auth";
import { validateBody } from "../middleware/validate";
import { UserModel } from "../models/User";
import { LearningProgressModel } from "../models/LearningProgress";

const router = Router();

router.get("/me", authenticate, async (req, res) => {
  const user = await UserModel.findById(req.user!.id).select("name email role goals skills careerMatchScore");
  const progress = await LearningProgressModel.findOne({ userId: req.user!.id });
  return res.json({ user, progress });
});

router.patch(
  "/me/goals",
  authenticate,
  validateBody(z.object({ goals: z.array(z.string().min(2)).min(1) })),
  async (req, res) => {
    const updated = await UserModel.findByIdAndUpdate(req.user!.id, { goals: req.body.goals }, { new: true })
      .select("name email goals");
    return res.json(updated);
  }
);

export default router;