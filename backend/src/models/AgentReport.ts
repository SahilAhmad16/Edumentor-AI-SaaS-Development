import { Schema, model, type InferSchemaType, Types } from "mongoose";

const agentReportSchema = new Schema(
  {
    userId: { type: Types.ObjectId, ref: "User", required: true },
    agentType: {
      type: String,
      enum: ["career", "roadmap", "skill-gap", "resume", "interview", "productivity"],
      required: true,
    },
    input: { type: Schema.Types.Mixed, required: true },
    output: { type: Schema.Types.Mixed, required: true },
    usageTokens: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export type AgentReport = InferSchemaType<typeof agentReportSchema>;
export const AgentReportModel = model("AgentReport", agentReportSchema);