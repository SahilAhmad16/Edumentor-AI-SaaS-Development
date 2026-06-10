import { Schema, model, type InferSchemaType, Types } from "mongoose";

const learningProgressSchema = new Schema(
  {
    userId: { type: Types.ObjectId, ref: "User", required: true, unique: true },
    learningHours: { type: Number, default: 0 },
    completedSkills: { type: Number, default: 0 },
    careerReadinessScore: { type: Number, default: 0 },
    interviewPerformance: { type: Number, default: 0 },
    resumeTrend: { type: [Number], default: [] },
    consistencyScore: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export type LearningProgress = InferSchemaType<typeof learningProgressSchema>;
export const LearningProgressModel = model("LearningProgress", learningProgressSchema);