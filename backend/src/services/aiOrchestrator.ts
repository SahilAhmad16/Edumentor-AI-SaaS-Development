type CareerInput = {
  age: number;
  education: string;
  currentSkills: string[];
  interests: string[];
  budget: number;
  preferredIndustry: string;
};

export function careerAdvisorAgent(input: CareerInput) {
  const matchScore = Math.min(95, 40 + input.currentSkills.length * 8 + input.interests.length * 6);
  return {
    careerMatchScore: matchScore,
    topCareerSuggestions: ["Data Analyst", "AI Product Analyst", "Business Intelligence Associate"],
    industryGrowthAnalysis: `${Math.max(14, Math.floor(matchScore / 4))}% YoY demand in ${input.preferredIndustry}`,
    salaryRange: `$${(45000 + matchScore * 750).toLocaleString()} - $${(62000 + matchScore * 1200).toLocaleString()}`,
    recommendedCertifications: ["Azure AI Fundamentals", "Google Data Analytics", "SQL for Data Science"],
  };
}

export function learningRoadmapAgent(targetRole: string) {
  return {
    role: targetRole,
    plan30Days: "Core foundations + mini project",
    plan90Days: "Intermediate modules + portfolio artifact",
    plan6Months: "Advanced specialization + internship readiness",
    plan1Year: "Job interviews + domain deepening",
    weeklyMilestones: ["2 lessons", "1 assignment", "1 mock test"],
  };
}

export function skillGapAgent(currentSkills: string[], targetSkills: string[]) {
  const missing = targetSkills.filter((skill) => !currentSkills.includes(skill));
  return {
    missingSkills: missing,
    priorityOrder: missing.slice(0, 5),
    recommendations: missing.map((skill) => `Complete ${skill} guided module and one project`),
  };
}

export function resumeBuilderAgent(role: string) {
  return {
    atsScore: 82,
    keywordCoverage: 76,
    resumeUrl: `/exports/${role.replace(/\s+/g, "-").toLowerCase()}-resume.pdf`,
    coverLetter: `Tailored cover letter generated for ${role}`,
    linkedinSummary: `Results-driven candidate aligned with ${role}`,
  };
}

export function interviewCoachAgent(type: "technical" | "hr" | "behavioral") {
  return {
    type,
    questions: ["Tell me about yourself", "Explain a recent project decision", "What would you improve next?"],
    evaluationScore: 79,
    improvementSuggestions: ["Use STAR framework", "Quantify impact", "Reduce filler words"],
    confidenceAnalysis: "Moderate confidence with strong technical clarity",
  };
}

export function productivityCoachAgent(hoursPerDay: number) {
  return {
    dailyTasks: ["90 min core topic", "30 min revision", "20 min interview prep"],
    weeklyTasks: ["1 project increment", "1 mock interview", "1 reflection review"],
    completionRateTarget: `${Math.min(95, 60 + hoursPerDay * 5)}%`,
    consistencyScoreTarget: `${Math.min(98, 65 + hoursPerDay * 4)}%`,
  };
}