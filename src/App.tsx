import { useMemo, useState } from "react";
import { motion } from "framer-motion";

type View = "landing" | "dashboard" | "admin" | "docs";

type CareerInput = {
  age: number;
  education: string;
  skills: string;
  interests: string;
  budget: number;
  industry: string;
};

const navItems: { id: View; label: string }[] = [
  { id: "landing", label: "Platform" },
  { id: "dashboard", label: "User Dashboard" },
  { id: "admin", label: "Admin Panel" },
  { id: "docs", label: "API Docs" },
];

const features = [
  "AI Career Advisor with demand and salary forecasting",
  "Learning Roadmap Agent with 30-day to 1-year plans",
  "Skill Gap Analyzer mapped to target roles",
  "ATS Resume Builder with keyword scoring and PDF export flow",
  "Interview Coach for technical, HR, and behavioral rounds",
  "Productivity Coach with consistency and completion tracking",
];

const testimonials = [
  {
    quote: "I switched from confusion to a clear data analyst roadmap in one week.",
    name: "Riya Sharma",
    role: "Final Year Student",
  },
  {
    quote: "The interview simulator helped me land my first backend role after 12 mock sessions.",
    name: "Arjun Menon",
    role: "Fresher Engineer",
  },
  {
    quote: "As a mentor, I finally have measurable learning signals for each student.",
    name: "Megha Patel",
    role: "Career Coach",
  },
];

const faqs = [
  {
    q: "How does EduMentor AI personalize guidance?",
    a: "It combines profile data, target industry signals, skill baselines, and AI agent reasoning to generate actionable plans.",
  },
  {
    q: "Does the resume builder support ATS checks?",
    a: "Yes. It scores keyword relevance, readability, and role alignment, then recommends improvements before export.",
  },
  {
    q: "Can admins monitor AI usage?",
    a: "Yes. Admin analytics include per-agent usage, token trends, report generation rates, and alerting thresholds.",
  },
];

function computeCareerMatch(input: CareerInput) {
  const normalizedBudget = Math.min(input.budget, 5000) / 5000;
  const skillCount = input.skills.split(",").map((s) => s.trim()).filter(Boolean).length;
  const interestCount = input.interests.split(",").map((s) => s.trim()).filter(Boolean).length;
  const maturityScore = input.age >= 20 ? 0.2 : 0.1;
  const educationScore = /(b\.tech|bachelor|master|mba|m\.tech)/i.test(input.education) ? 0.25 : 0.15;
  const base = normalizedBudget * 0.2 + Math.min(skillCount / 8, 1) * 0.25 + Math.min(interestCount / 5, 1) * 0.2 + maturityScore + educationScore;
  const match = Math.round(Math.min(base, 1) * 100);

  const careers = [
    "AI Product Analyst",
    "Data Analyst",
    "Frontend Engineer",
    "Cloud Support Engineer",
    "Cybersecurity Associate",
    "Digital Marketing Analyst",
  ];

  return {
    match,
    careers: careers.slice(0, 3),
    salary: `$${(42000 + match * 900).toLocaleString()} - $${(58000 + match * 1500).toLocaleString()}`,
    growth: `${Math.max(12, Math.floor(match / 3))}% projected annual demand`,
    certifications: ["Google Data Analytics", "Azure AI Fundamentals", "AWS Cloud Practitioner"],
  };
}

export default function App() {
  const [activeView, setActiveView] = useState<View>("landing");
  const [isDark, setIsDark] = useState(false);
  const [newsletter, setNewsletter] = useState("");
  const [form, setForm] = useState<CareerInput>({
    age: 21,
    education: "B.Tech Computer Science",
    skills: "JavaScript, SQL",
    interests: "AI, Product, Design",
    budget: 1200,
    industry: "Technology",
  });

  const report = useMemo(() => computeCareerMatch(form), [form]);

  return (
    <div className={isDark ? "dark" : ""}>
      <div className="min-h-screen bg-white text-slate-900 transition-colors duration-300 dark:bg-slate-950 dark:text-slate-100">
        <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/90 backdrop-blur dark:border-slate-800 dark:bg-slate-950/90">
          <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
            <div>
              <p className="text-lg font-semibold tracking-tight">EduMentor AI</p>
              <p className="text-xs text-slate-500 dark:text-slate-400">Career Mentor + Learning Coach SaaS</p>
            </div>
            <nav className="hidden gap-6 md:flex">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  className={`text-sm transition ${activeView === item.id ? "text-blue-600 dark:text-blue-400" : "text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white"}`}
                  onClick={() => setActiveView(item.id)}
                >
                  {item.label}
                </button>
              ))}
            </nav>
            <button
              onClick={() => setIsDark((s) => !s)}
              className="rounded-md border border-slate-300 px-3 py-1.5 text-sm dark:border-slate-700"
            >
              {isDark ? "Light" : "Dark"} mode
            </button>
          </div>
        </header>

        {activeView === "landing" && (
          <main>
            <section className="relative isolate overflow-hidden">
              <img
                src="/images/edumentor-hero.jpg"
                alt="Students planning careers with AI mentoring"
                className="absolute inset-0 h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-slate-950/60" />
              <div className="relative mx-auto flex min-h-[78vh] max-w-6xl flex-col justify-center px-4 py-16 sm:px-6">
                <motion.h1
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6 }}
                  className="text-4xl font-semibold leading-tight text-white sm:text-6xl"
                >
                  EduMentor AI
                </motion.h1>
                <motion.p
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.75, delay: 0.1 }}
                  className="mt-4 max-w-2xl text-base text-slate-100 sm:text-lg"
                >
                  An enterprise-ready AI platform for students and job seekers to plan careers, close skill gaps,
                  build resumes, and practice interviews with multi-agent intelligence.
                </motion.p>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7, delay: 0.2 }}
                  className="mt-8 flex flex-wrap gap-3"
                >
                  <button className="rounded-md bg-blue-600 px-5 py-2.5 text-sm font-medium text-white">Get Started</button>
                  <button className="rounded-md border border-white/60 px-5 py-2.5 text-sm font-medium text-white">Generate Career Roadmap</button>
                  <button className="rounded-md border border-white/60 px-5 py-2.5 text-sm font-medium text-white">Build Resume</button>
                </motion.div>
              </div>
            </section>

            <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
              <h2 className="text-2xl font-semibold">Features</h2>
              <p className="mt-2 max-w-2xl text-sm text-slate-600 dark:text-slate-300">Six specialized AI agents coordinate to deliver career decisions, learning plans, and performance coaching.</p>
              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                {features.map((feature) => (
                  <p key={feature} className="border-b border-slate-200 pb-2 text-sm dark:border-slate-800">{feature}</p>
                ))}
              </div>
            </section>

            <section className="border-y border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-900/50">
              <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
                <h2 className="text-2xl font-semibold">AI Career Guidance Demo</h2>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">Try the Career Advisor Agent reasoning model with live profile inputs.</p>
                <div className="mt-6 grid gap-8 lg:grid-cols-2">
                  <div className="space-y-3 border border-slate-200 p-4 dark:border-slate-700">
                    <label className="block text-sm">Age
                      <input type="number" className="mt-1 w-full border border-slate-300 bg-transparent px-3 py-2 dark:border-slate-700" value={form.age} onChange={(e) => setForm((v) => ({ ...v, age: Number(e.target.value) }))} />
                    </label>
                    <label className="block text-sm">Education
                      <input className="mt-1 w-full border border-slate-300 bg-transparent px-3 py-2 dark:border-slate-700" value={form.education} onChange={(e) => setForm((v) => ({ ...v, education: e.target.value }))} />
                    </label>
                    <label className="block text-sm">Current Skills
                      <input className="mt-1 w-full border border-slate-300 bg-transparent px-3 py-2 dark:border-slate-700" value={form.skills} onChange={(e) => setForm((v) => ({ ...v, skills: e.target.value }))} />
                    </label>
                    <label className="block text-sm">Interests
                      <input className="mt-1 w-full border border-slate-300 bg-transparent px-3 py-2 dark:border-slate-700" value={form.interests} onChange={(e) => setForm((v) => ({ ...v, interests: e.target.value }))} />
                    </label>
                    <label className="block text-sm">Budget (USD)
                      <input type="number" className="mt-1 w-full border border-slate-300 bg-transparent px-3 py-2 dark:border-slate-700" value={form.budget} onChange={(e) => setForm((v) => ({ ...v, budget: Number(e.target.value) }))} />
                    </label>
                    <label className="block text-sm">Preferred Industry
                      <input className="mt-1 w-full border border-slate-300 bg-transparent px-3 py-2 dark:border-slate-700" value={form.industry} onChange={(e) => setForm((v) => ({ ...v, industry: e.target.value }))} />
                    </label>
                  </div>
                  <motion.div
                    key={report.match}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.35 }}
                    className="space-y-3 border border-slate-200 p-4 dark:border-slate-700"
                  >
                    <p className="text-sm text-slate-600 dark:text-slate-300">Career Match Score</p>
                    <p className="text-4xl font-semibold">{report.match}%</p>
                    <p className="text-sm">Top Suggestions: {report.careers.join(", ")}</p>
                    <p className="text-sm">Projected Salary Range: {report.salary}</p>
                    <p className="text-sm">Industry Growth Analysis: {report.growth}</p>
                    <p className="text-sm">Recommended Certifications: {report.certifications.join(", ")}</p>
                  </motion.div>
                </div>
              </div>
            </section>

            <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
              <h2 className="text-2xl font-semibold">Testimonials</h2>
              <div className="mt-6 grid gap-6 md:grid-cols-3">
                {testimonials.map((t) => (
                  <div key={t.name} className="space-y-2 border-b border-slate-200 pb-4 dark:border-slate-700">
                    <p className="text-sm">"{t.quote}"</p>
                    <p className="text-sm font-medium">{t.name}</p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">{t.role}</p>
                  </div>
                ))}
              </div>
            </section>

            <section className="border-y border-slate-200 px-4 py-14 dark:border-slate-800 sm:px-6">
              <div className="mx-auto max-w-6xl">
                <h2 className="text-2xl font-semibold">Pricing Plans</h2>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">Transparent pricing for learners, cohorts, and institutions.</p>
                <div className="mt-6 grid gap-6 md:grid-cols-3">
                  <div className="border border-slate-200 p-4 dark:border-slate-700"><p className="font-medium">Starter</p><p className="mt-1 text-sm">$19/mo for students</p></div>
                  <div className="border border-blue-500 p-4"><p className="font-medium">Pro</p><p className="mt-1 text-sm">$49/mo with full AI agent suite</p></div>
                  <div className="border border-slate-200 p-4 dark:border-slate-700"><p className="font-medium">Enterprise</p><p className="mt-1 text-sm">Custom SSO, reporting, API access</p></div>
                </div>
              </div>
            </section>

            <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
              <h2 className="text-2xl font-semibold">FAQ</h2>
              <div className="mt-6 space-y-4">
                {faqs.map((item) => (
                  <details key={item.q} className="border-b border-slate-200 pb-3 dark:border-slate-800">
                    <summary className="cursor-pointer text-sm font-medium">{item.q}</summary>
                    <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{item.a}</p>
                  </details>
                ))}
              </div>
            </section>

            <section className="border-y border-slate-200 bg-slate-50 px-4 py-14 dark:border-slate-800 dark:bg-slate-900/50 sm:px-6">
              <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-2">
                <div>
                  <h2 className="text-2xl font-semibold">Contact</h2>
                  <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">For partnerships, academic deployments, or enterprise access.</p>
                  <p className="mt-4 text-sm">Email: hello@edumentorai.com</p>
                  <p className="text-sm">Support: +1 (555) 120-3400</p>
                </div>
                <div>
                  <h2 className="text-2xl font-semibold">Newsletter Subscription</h2>
                  <form
                    className="mt-4 flex gap-2"
                    onSubmit={(e) => {
                      e.preventDefault();
                      setNewsletter("");
                      alert("Subscribed successfully.");
                    }}
                  >
                    <input value={newsletter} onChange={(e) => setNewsletter(e.target.value)} required placeholder="Enter email" className="w-full border border-slate-300 bg-transparent px-3 py-2 text-sm dark:border-slate-700" />
                    <button className="bg-blue-600 px-4 py-2 text-sm text-white">Subscribe</button>
                  </form>
                </div>
              </div>
            </section>
          </main>
        )}

        {activeView === "dashboard" && (
          <main className="mx-auto max-w-6xl space-y-10 px-4 py-10 sm:px-6">
            <h1 className="text-3xl font-semibold">User Dashboard</h1>
            <section className="grid gap-4 md:grid-cols-3">
              <div className="border border-slate-200 p-4 dark:border-slate-700"><p className="text-xs text-slate-500">Current Goal</p><p className="mt-1 font-medium">Data Analyst in 6 months</p></div>
              <div className="border border-slate-200 p-4 dark:border-slate-700"><p className="text-xs text-slate-500">Learning Progress</p><p className="mt-1 font-medium">62% complete</p></div>
              <div className="border border-slate-200 p-4 dark:border-slate-700"><p className="text-xs text-slate-500">Skill Completion</p><p className="mt-1 font-medium">7 of 12 skills</p></div>
              <div className="border border-slate-200 p-4 dark:border-slate-700"><p className="text-xs text-slate-500">Career Match Score</p><p className="mt-1 font-medium">84%</p></div>
              <div className="border border-slate-200 p-4 dark:border-slate-700"><p className="text-xs text-slate-500">Resume Status</p><p className="mt-1 font-medium">ATS Score 78/100</p></div>
              <div className="border border-slate-200 p-4 dark:border-slate-700"><p className="text-xs text-slate-500">Upcoming Tasks</p><p className="mt-1 font-medium">4 tasks due this week</p></div>
            </section>
            <section>
              <h2 className="text-xl font-semibold">AI Recommendations</h2>
              <div className="mt-3 space-y-2 text-sm text-slate-700 dark:text-slate-300">
                <p>1. Complete SQL joins and window functions module by Thursday.</p>
                <p>2. Add quantifiable impact bullets to resume experience section.</p>
                <p>3. Run two behavioral mock interviews this weekend.</p>
              </div>
            </section>
            <section>
              <h2 className="text-xl font-semibold">Analytics Module</h2>
              <div className="mt-3 grid gap-4 md:grid-cols-2">
                <p className="border border-slate-200 p-4 text-sm dark:border-slate-700">Learning Hours: 126 hrs</p>
                <p className="border border-slate-200 p-4 text-sm dark:border-slate-700">Completed Skills: 7</p>
                <p className="border border-slate-200 p-4 text-sm dark:border-slate-700">Career Readiness Score: 81%</p>
                <p className="border border-slate-200 p-4 text-sm dark:border-slate-700">Interview Performance: 74%</p>
                <p className="border border-slate-200 p-4 text-sm dark:border-slate-700">Resume Trend: +12 pts in 30 days</p>
              </div>
            </section>
            <section>
              <h2 className="text-xl font-semibold">Gamification</h2>
              <p className="mt-2 text-sm">Achievement Badges: 5 earned | Leaderboard Rank: #42 | Consistency Score: 88%</p>
            </section>
          </main>
        )}

        {activeView === "admin" && (
          <main className="mx-auto max-w-6xl space-y-8 px-4 py-10 sm:px-6">
            <h1 className="text-3xl font-semibold">Admin Panel</h1>
            <p className="text-sm text-slate-600 dark:text-slate-300">Manage users, courses, AI usage, notifications, and operational reports.</p>
            <div className="grid gap-4 md:grid-cols-2">
              <div className="border border-slate-200 p-4 dark:border-slate-700"><h2 className="font-medium">Manage Users</h2><p className="mt-1 text-sm">View active users, role updates, and suspension controls.</p></div>
              <div className="border border-slate-200 p-4 dark:border-slate-700"><h2 className="font-medium">Manage Courses</h2><p className="mt-1 text-sm">Create learning pathways and resource libraries.</p></div>
              <div className="border border-slate-200 p-4 dark:border-slate-700"><h2 className="font-medium">Analytics</h2><p className="mt-1 text-sm">Track adoption, retention, and AI token consumption.</p></div>
              <div className="border border-slate-200 p-4 dark:border-slate-700"><h2 className="font-medium">Reports + Alerts</h2><p className="mt-1 text-sm">Generate institutional performance and send notifications.</p></div>
            </div>
          </main>
        )}

        {activeView === "docs" && (
          <main className="mx-auto max-w-6xl space-y-5 px-4 py-10 sm:px-6">
            <h1 className="text-3xl font-semibold">API Documentation Snapshot</h1>
            <p className="text-sm text-slate-600 dark:text-slate-300">Backend files are available in <code>backend/</code> with Express + TypeScript, MongoDB schema, and Azure deployment templates.</p>
            <div className="space-y-2 text-sm">
              <p><strong>Auth</strong>: POST /api/v1/auth/register, POST /api/v1/auth/login, POST /api/v1/auth/google</p>
              <p><strong>AI Agents</strong>: POST /api/v1/agents/career-advisor, roadmap, skill-gap, resume, interview, productivity</p>
              <p><strong>User</strong>: GET /api/v1/users/me, PATCH /api/v1/users/me/goals</p>
              <p><strong>Admin</strong>: GET /api/v1/admin/metrics, POST /api/v1/admin/notifications</p>
            </div>
          </main>
        )}
      </div>
    </div>
  );
}
