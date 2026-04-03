/**
 * generate-data.js — Neighbour Kitchen Investor Dashboard Data Generator
 * Run from project root: node investor-dashboard/generate-data.js
 * Uses ONLY Node.js built-in modules (fs, path, child_process).
 */

'use strict';

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

// ─── Paths ────────────────────────────────────────────────────────────────────

const ROOT = path.resolve(__dirname, '..');
const COOK_APP_DIR = path.join(ROOT, 'cook-app', 'app');
const ROUTES_DIR = path.join(ROOT, 'backend', 'src', 'routes');
const MIGRATIONS_DIR = path.join(ROOT, 'backend', 'supabase', 'migrations');
const REVIEWS_DIR = path.join(ROOT, '.claude', 'reviews');
const RESEARCH_DIR = path.join(ROOT, '.claude', 'research');
const COOK_PKG = path.join(ROOT, 'cook-app', 'package.json');
const BACKEND_PKG = path.join(ROOT, 'backend', 'package.json');
const OUTPUT = path.join(__dirname, 'data.json');

// ─── Narrative Content ────────────────────────────────────────────────────────

const narrativeData = {
  meta: {
    project_name: "Neighbour Kitchen",
    tagline: "Where every neighbourhood has a kitchen",
    description: "Hyper-local home-cook marketplace connecting India's 20M+ home cooks with hungry neighbours.",
    version: "0.1.0-alpha",
    generated_at: "" // filled dynamically
  },
  problem: {
    stats: [
      { value: "20M+", label: "Home cooks with zero digital presence" },
      { value: "₹2.1L Cr", label: "India food services market" },
      { value: "0", label: "Platforms built for home cooks" },
      { value: "78%", label: "Indians prefer home-cooked food" }
    ],
    narrative: "India's massive home-cook talent pool is invisible. Millions of skilled home cooks prepare incredible food daily but have no way to monetize beyond word-of-mouth. Swiggy and Zomato serve restaurants, not homes. The tiffin industry is ₹25,000 Cr but 95% unorganized.",
    pain_points: [
      "No digital storefront for home cooks",
      "Zero tools for menu management or pricing",
      "No order tracking or delivery coordination",
      "Word-of-mouth only — impossible to scale"
    ]
  },
  solution: {
    cook_app: {
      name: "Cook App",
      status: "92% Complete",
      features: [
        "Digital menu with AI-powered ingredient analysis",
        "Real-time order management with Socket.IO",
        "Diet plan builder with 7-day grid and macro tracking",
        "Earnings dashboard with bank/UPI payout system",
        "Subscription engine for recurring meal revenue",
        "Community insights — trending dishes, articles, seasonal tips"
      ]
    },
    buyer_app: {
      name: "Buyer App",
      status: "In Design",
      features: [
        "Cross-cook weekly meal planner",
        "PostGIS cook discovery within 2km",
        "Subscription-based tiffin delivery",
        "Dietary preference and allergen filtering",
        "Real-time order tracking"
      ]
    }
  },
  tech_stack: {
    categories: [
      { name: "Frontend", items: "React Native (Expo SDK 54), TypeScript 5.4, Zustand + React Query 5" },
      { name: "Backend", items: "Fastify 4, Supabase (PostgreSQL + PostGIS + RLS), Redis + BullMQ" },
      { name: "AI", items: "Anthropic Claude API (ingredient analysis)" },
      { name: "Payments", items: "Razorpay (integrated)" },
      { name: "Real-time", items: "Socket.IO" },
      { name: "Storage", items: "AWS S3" },
      { name: "Monitoring", items: "Sentry" },
      { name: "Design", items: "Herbarium Lab (Stitch AI design system)" }
    ]
  },
  timeline: {
    milestones: [
      { date: "Mar 28", title: "Project Kickoff", desc: "Monorepo, Expo + Fastify + Supabase", type: "foundation" },
      { date: "Mar 28", title: "Auth & Database", desc: "12 migrations, JWT + OTP, RLS policies", type: "backend" },
      { date: "Mar 30", title: "Core Screens", desc: "Dashboard, Menu, Orders, Earnings — 5 tabs + 15 sub-screens", type: "frontend" },
      { date: "Mar 31", title: "Workflow Engine", desc: "9 automated hooks, design QA agent, CI pipeline", type: "tooling" },
      { date: "Apr 1", title: "Advanced Features", desc: "Diet plans, subscriptions, chat, meal builder", type: "frontend" },
      { date: "Apr 2", title: "AI & Polish", desc: "Local-first AI ingredients, shared library, data seeding", type: "ai" },
      { date: "Apr 3", title: "Community & Security", desc: "Insights tab, trending/articles, security audit, premium nav", type: "frontend" }
    ]
  },
  daily_output: [
    { date: "2026-03-28", screens: 4, endpoints: 15 },
    { date: "2026-03-29", screens: 6, endpoints: 12 },
    { date: "2026-03-30", screens: 10, endpoints: 18 },
    { date: "2026-03-31", screens: 5, endpoints: 10 },
    { date: "2026-04-01", screens: 4, endpoints: 8 },
    { date: "2026-04-02", screens: 2, endpoints: 5 },
    { date: "2026-04-03", screens: 2, endpoints: 3 }
  ],
  market: {
    tam: { value: "₹2.1L Cr", label: "India Food Services" },
    sam: { value: "₹45K Cr", label: "Urban Tiffin Services" },
    som: { value: "₹500 Cr", label: "Year 3, 10 Cities" },
    cagr: "18.5%",
    competitors: [
      { name: "Swiggy / Zomato", weakness: "Restaurant-only. Zero home-cook support.", us: "Built FOR home cooks from day one." },
      { name: "Local Tiffin Services", weakness: "WhatsApp-only. No tech, no scale.", us: "Full digital platform with AI tools." },
      { name: "Masala Box", weakness: "Logistics-first. Cook is afterthought.", us: "Cook-first. Empowerment over extraction." }
    ]
  },
  business_model: {
    streams: [
      { name: "Order Commission", value: "15-20%", desc: "Per-transaction fee on all orders" },
      { name: "Subscription Revenue", value: "10%", desc: "Share of recurring meal subscriptions" },
      { name: "Premium Cook Tools", value: "₹299-999/mo", desc: "AI ingredients, analytics, priority support" },
      { name: "Delivery Integration", value: "Future", desc: "Partner fleet for last-mile delivery" }
    ]
  },
  roadmap: {
    phases: [
      { name: "Cook App", progress: 92, status: "in-progress", timeline: "Mar-Apr 2026" },
      { name: "Buyer App", progress: 15, status: "in-progress", timeline: "Apr-May 2026" },
      { name: "Beta Launch", progress: 0, status: "upcoming", timeline: "Jun 2026", desc: "50 cooks, 500 buyers, one Lucknow neighbourhood" },
      { name: "Payment Integration", progress: 0, status: "upcoming", timeline: "Jul 2026", desc: "Razorpay live" },
      { name: "City Launch", progress: 0, status: "upcoming", timeline: "Aug-Sep 2026", desc: "Full Lucknow, 500 cooks" }
    ]
  },
  build_process: {
    method: "AI-Augmented Solo Development",
    velocity: "1 founder + Claude Code at 10x velocity",
    roles: [
      { name: "CEO Agent", frequency: "Weekly", desc: "System health, rules audits, optimization" },
      { name: "PM Advisor", frequency: "Daily", desc: "Product brain, generates Worker prompts, QAs results" },
      { name: "PM Worker", frequency: "Per feature", desc: "Receives prompt, executes full build-QA-fix cycle" }
    ],
    quality_gates: [
      "9 automated hooks (pre/post tool use)",
      "TypeScript strict mode",
      "Design token guardian agent",
      "ADB device testing on real hardware",
      "Design QA agent (Opus-tier review)",
      "Circuit breaker (3 failures → change approach)"
    ]
  },
  team: {
    founder: {
      name: "Sumit Maurya",
      title: "Founder & CEO",
      background: [
        "10yr creative industry (design, video, content strategy)",
        "Founded creative agency (3 years)",
        "Co-built 3-4 startups",
        "Non-coder building with AI at 10x speed"
      ],
      quote: "Thinks in systems, ships with taste."
    }
  },
  features: [
    { title: "AI Ingredient Analysis", desc: "Claude API analyzes dish names to auto-generate ingredient lists with quantities and macros. Local-first with 200+ Indian recipes.", tech: ["Claude API", "Local Fallback", "Macro Tracking"], status: "Live" },
    { title: "Real-time Order Flow", desc: "Socket.IO powered order management. Cooks see incoming orders, accept/decline, track prep status, mark ready for pickup.", tech: ["Socket.IO", "BullMQ", "Push Notifications"], status: "Live" },
    { title: "7-Day Diet Plan Builder", desc: "Grid-based weekly meal planner with per-meal macro tracking. Circular donut charts for protein/carbs/fat/fiber breakdown.", tech: ["React Query", "Macro Calculator", "Grid Layout"], status: "Live" },
    { title: "PostGIS Cook Discovery", desc: "Geospatial indexing finds cooks within 2km. Buyers see distance, ratings, cuisines, and live availability.", tech: ["PostGIS", "GiST Index", "Haversine"], status: "Backend Ready" },
    { title: "Subscription Engine", desc: "Recurring meal subscriptions with weekly/monthly billing. Auto-generates daily orders. Pause/resume/cancel flows.", tech: ["Razorpay", "Cron Jobs", "Order Generation"], status: "Live" },
    { title: "Earnings & Payouts", desc: "Real-time earnings tracking. Bank/UPI payout requests. Transaction history with date filtering and export.", tech: ["Razorpay Payouts", "Analytics", "CSV Export"], status: "Live" }
  ]
};

// ─── Helpers ──────────────────────────────────────────────────────────────────

/**
 * Recursively walk a directory and collect file paths.
 * Returns [] if the directory does not exist.
 */
function walkDir(dir, results = []) {
  if (!fs.existsSync(dir)) return results;
  let entries;
  try {
    entries = fs.readdirSync(dir, { withFileTypes: true });
  } catch (_) {
    return results;
  }
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walkDir(full, results);
    } else {
      results.push(full);
    }
  }
  return results;
}

/**
 * Count lines in a file safely.
 */
function countLines(filePath) {
  try {
    const content = fs.readFileSync(filePath, 'utf8');
    return content.split('\n').length;
  } catch (_) {
    return 0;
  }
}

/**
 * Count keys in the "dependencies" object of a package.json.
 * Returns 0 if the file doesn't exist or parse fails.
 */
function countDeps(pkgPath) {
  try {
    const pkg = JSON.parse(fs.readFileSync(pkgPath, 'utf8'));
    return Object.keys(pkg.dependencies || {}).length;
  } catch (_) {
    return 0;
  }
}

/**
 * Run a shell command and return stdout as a string.
 * Returns '' on error.
 */
function run(cmd) {
  try {
    return execSync(cmd, { cwd: ROOT, encoding: 'utf8', stdio: ['pipe', 'pipe', 'pipe'] }).trim();
  } catch (_) {
    return '';
  }
}

// ─── Dynamic Metrics ──────────────────────────────────────────────────────────

// 1. Count .tsx files in cook-app/app/ recursively
const allCookAppFiles = walkDir(COOK_APP_DIR);
const screenCount = allCookAppFiles.filter(f => f.endsWith('.tsx')).length;

// 2. Count route handlers in backend/src/routes/*.ts
//    Regex: .(get|post|put|patch|delete)(
const routeHandlerRegex = /\.(get|post|put|patch|delete)\(/gi;
let endpointCount = 0;
if (fs.existsSync(ROUTES_DIR)) {
  const routeFiles = fs.readdirSync(ROUTES_DIR).filter(f => f.endsWith('.ts'));
  for (const file of routeFiles) {
    const content = fs.readFileSync(path.join(ROUTES_DIR, file), 'utf8');
    const matches = content.match(routeHandlerRegex);
    if (matches) endpointCount += matches.length;
  }
}

// 3. Count files in backend/supabase/migrations/
let migrationCount = 0;
if (fs.existsSync(MIGRATIONS_DIR)) {
  try {
    migrationCount = fs.readdirSync(MIGRATIONS_DIR).filter(f => !f.startsWith('.')).length;
  } catch (_) {}
}

// 4. Count total LOC across all .ts/.tsx files (exclude node_modules)
let totalLOC = 0;
const rootEntries = walkDir(ROOT);
for (const filePath of rootEntries) {
  if (filePath.includes('node_modules')) continue;
  if (!filePath.endsWith('.ts') && !filePath.endsWith('.tsx')) continue;
  totalLOC += countLines(filePath);
}

// 5. Count dependencies from both package.json files
const cookDeps = countDeps(COOK_PKG);
const backendDeps = countDeps(BACKEND_PKG);
const totalDeps = cookDeps + backendDeps;

// 6. Read git log
let commits = [];
const gitLog = run('git log --format="%H|%ad|%s" --date=short');
if (gitLog) {
  commits = gitLog
    .split('\n')
    .filter(Boolean)
    .map(line => {
      // Remove surrounding quotes that git may add on Windows
      const clean = line.replace(/^"|"$/g, '');
      const [hash, date, ...rest] = clean.split('|');
      return {
        hash: (hash || '').trim(),
        date: (date || '').trim(),
        message: rest.join('|').trim()
      };
    })
    .filter(c => c.hash && c.date);
}

// 7. List .png files in .claude/reviews/
let screenshots = [];
if (fs.existsSync(REVIEWS_DIR)) {
  try {
    screenshots = fs.readdirSync(REVIEWS_DIR)
      .filter(f => f.toLowerCase().endsWith('.png'))
      .map(f => path.join('.claude', 'reviews', f).replace(/\\/g, '/'));
  } catch (_) {}
}

// 8. Count .md files in .claude/research/
let researchDocCount = 0;
if (fs.existsSync(RESEARCH_DIR)) {
  try {
    researchDocCount = fs.readdirSync(RESEARCH_DIR)
      .filter(f => f.endsWith('.md')).length;
  } catch (_) {}
}

// ─── Assemble Final Data ──────────────────────────────────────────────────────

const data = {
  ...narrativeData,
  meta: {
    ...narrativeData.meta,
    generated_at: new Date().toISOString()
  },
  metrics: {
    screens: screenCount,
    endpoints: endpointCount,
    migrations: migrationCount,
    loc: totalLOC,
    dependencies: totalDeps,
    research_docs: researchDocCount
  },
  velocity: {
    commits
  },
  screenshots
};

// ─── Write Output ─────────────────────────────────────────────────────────────

fs.writeFileSync(OUTPUT, JSON.stringify(data, null, 2), 'utf8');

console.log('\n Neighbour Kitchen — Investor Dashboard Data Generated\n');
console.log(`  Screens      : ${screenCount} .tsx files`);
console.log(`  Endpoints    : ${endpointCount} route handlers`);
console.log(`  Migrations   : ${migrationCount} SQL files`);
console.log(`  Total LOC    : ${totalLOC.toLocaleString()} lines`);
console.log(`  Dependencies : ${totalDeps} packages (cook + backend)`);
console.log(`  Git commits  : ${commits.length}`);
console.log(`  Screenshots  : ${screenshots.length} .png files`);
console.log(`  Research docs: ${researchDocCount} .md files`);
console.log(`\n  Written to   : ${OUTPUT}\n`);
