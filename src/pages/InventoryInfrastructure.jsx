import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Container,
  Paper,
  Typography,
  Box,
  Grid,
  Chip,
  Collapse,
  Divider,
  Link,
} from "@mui/material";
import {
  ExpandMore,
  ExpandLess,
  Circle,
  ArrowDownward,
} from "@mui/icons-material";

// ── DATA ──────────────────────────────────────────────────────────────────────

const timeline = [
  {
    era: "–2005",
    label: "Excel Spreadsheets",
    accentColor: "#6a8f72",
    tech: ["Microsoft Excel"],
    description:
      "Wine inventory tracked manually in Excel workbooks. Each count period meant hours of data entry and formula maintenance. Cost percentages were calculated by hand with no historical record, no variance detection, and no connection to the POS system.",
    highlights: [
      "Manual count entry per inventory period",
      "Cost percentage calculated by hand each period",
      "No historical trending or variance detection",
      "Scaling to multiple locations was not feasible",
    ],
    outcome: "Functional but fragile. The starting point for everything that followed.",
    stack: {
      sources: ["Manual count sheets"],
      processing: ["Excel formulas"],
      output: ["Printed reports"],
    },
  },
  {
    era: "2005 – 2008",
    label: "Access DB + PosiTouch POS Integration",
    accentColor: "#7a6e8a",
    tech: ["Microsoft Access", "PosiTouch POS"],
    description:
      "The first real system: a Microsoft Access database with an embedded Perl script that polled the PosiTouch POS system to import daily sales automatically. This introduced perpetual inventory — tracking theoretical on-hand quantity based on sales versus what was physically counted. Variance detection was born here.",
    highlights: [
      "Embedded Perl script polling PosiTouch POS for daily sales data",
      "First automated data pipeline — no more manual sales entry",
      "Perpetual inventory formula introduced: Beg. Inv + Purchases − Sales = Theoretical On Hand",
      "Count variance detection: theoretical vs. actual quantity counted",
    ],
    outcome:
      "The core inventory math introduced here has powered every subsequent version of the system.",
    stack: {
      sources: ["PosiTouch POS (polled via Perl)"],
      processing: ["Perl import script", "Access queries"],
      output: ["Access reports", "Variance analysis"],
    },
  },
  {
    era: "2008 – 2019",
    label: "On-Premise PostgreSQL + Java Desktop App",
    accentColor: "#5a7fa0",
    tech: ["PostgreSQL", "Java", "JavaFX", "JDBC", "Aloha POS", "DBF"],
    description:
      "Access hit its limits. A fully normalized PostgreSQL schema replaced it — designed from scratch with 30+ tables. A JavaFX desktop application provided the management interface: adding wines, uploading label images, managing the wine list, and setting tiered formula pricing. A Java ETL client read Aloha POS DBF binary files directly from disk, resolved PLU-to-product mappings, and loaded sales data into PostgreSQL.",
    highlights: [
      "30+ table normalized schema: geography hierarchy, company/person relationships, POS category mapping",
      "JavaFX desktop UI: wine catalog, label image upload via PostgreSQL large objects, wine list editing",
      "Tiered formula pricing: cost-based markup by bracket, rounded to psychological price points",
      "Java DBF parser reading Aloha chkitems.dbf directly from the POS file system",
      "PLU-to-product-instance mapping table linking POS sales to inventory items",
      <span>PostgreSQL stored function: perpetual inventory with glass-to-bottle unit conversion (<Link href="https://gist.github.com/mdonovan3/1565af77d4c93ca3450f5e64a40f4d79" target="_blank" rel="noopener">gist</Link>)</span>,
    ],
    outcome:
      "Production relational database. Perpetual inventory now computed in SQL. First multi-source join across POS and inventory.",
    stack: {
      sources: ["Aloha POS DBF files (local disk)", "Manual invoice entry"],
      processing: ["Java DBF ETL client", "PostgreSQL stored functions", "JavaFX desktop app"],
      output: ["JavaFX management UI", "Variance reports"],
    },
  },
  {
    era: "2011 – Present",
    label: "iOS Wine List App",
    accentColor: "#4e8c80",
    tech: ["iOS", "iPad", "REST API", "PostgreSQL", "AWS RDS"],
    description:
      "Oversaw the specification and rollout of a custom iOS application to replace paper wine lists across the restaurant. Working with an outside development firm, the project was managed from requirements through deployment — defining the data model integration, specifying feature requirements, and coordinating the technical connection to the existing PostgreSQL database on AWS RDS. The app has been in active daily use since launch.",
    highlights: [
      "Replaced paper wine lists with iPad-based digital menus across the restaurant floor",
      "Full wine details per bottle: description, producer notes, region, vintage, ratings, and label image",
      "Searchable catalog — guests and staff can filter by type, region, price range, and other attributes",
      "Real-time on-hand quantity displayed on each wine's detail page, pulled live from inventory database",
      "Out-of-stock wines automatically suppressed from the list when on-hand quantity reaches zero",
      "Measurable impact: increased both overall wine sales and breadth of sales across categories",
      "Connects directly to the same AWS RDS PostgreSQL database used by all other system components",
    ],
    outcome:
      "First guest-facing output of the inventory system. Demonstrated direct ROI: broader category sales and fewer '86'd' wine service failures.",
    stack: {
      sources: ["AWS RDS PostgreSQL (live inventory data)", "Label images (PostgreSQL large objects)"],
      processing: ["REST API queries", "Real-time on-hand calculation"],
      output: ["iPad wine list UI", "Guest-facing wine details", "Auto out-of-stock suppression"],
    },
  },
  {
    era: "2021 – 2026",
    label: "Cloud Migration + Node.js Web Application",
    accentColor: "#a07848",
    tech: ["AWS RDS", "Node.js", "Express", "EJS", "Passport.js", "Bootstrap"],
    description:
      "The on-premise PostgreSQL database migrated to AWS RDS, enabling remote access and multi-location support. A Node.js/Express web application replaced the need to be on-site to manage the wine program. User authentication via Passport.js with bcrypt; all data in PostgreSQL on AWS RDS.",
    highlights: [
      "PostgreSQL migrated to AWS RDS — remote access, automated backups, multi-location ready",
      "14 REST API endpoints: products, instances, invoices, inventories, companies, categories, vintages, regions",
      "Passport.js local strategy with bcrypt password hashing and session management",
      "Passport.js with bcrypt authentication; all data in PostgreSQL on AWS RDS",
      "Dynamic cascading selects: product → instance → pricing populated via API calls",
      "Formula price endpoint: unit cost in, calculated menu price out",
    ],
    outcome:
      "System accessible from anywhere. Full REST API over the database. First version usable by non-technical staff.",
    stack: {
      sources: ["Manual entry via web UI", "Existing PostgreSQL data"],
      processing: ["Node.js/Express REST API", "Passport.js + bcrypt auth", "AWS RDS PostgreSQL"],
      output: ["EJS web interface", "REST API (14 endpoints)"],
    },
  },
  {
    era: "2020 – 2026",
    label: "Multi-Source Data Platform + React Interface",
    accentColor: "#1976d2",
    tech: ["R", "Shiny", "tidyverse", "R365 OData", "Task Scheduler", "React", "MUI", "React Query", "Node.js", "Express", "JWT", "React Native", "Expo", "TypeScript"],
    description:
      "The current system combines an automated R data pipeline, R Shiny analytics dashboards, and a React operational interface — all running on the same PostgreSQL schema on AWS RDS. The R layer handles ingestion and deep analytics; the React layer handles day-to-day operations. A React Native mobile app supports floor-level counting. These are complementary parts of one platform, not separate projects. Throughout every generation I have served as the sole architect, developer, and de facto product owner — defining requirements, prioritizing features, and making architecture decisions independently.",
    highlights: [
      "R nightly ETL: Windows Task Scheduler polls all locations, resolves identity via Aloha.ini UNITNUMBER, idempotent writes to per-location AWS RDS databases",
      "R365 OData API connector: GL accounts, transaction details, multi-location financial data",
      "Shiny dashboards: Inventory Analysis, Restaurant Analytics, Storage Pull Report, Wine Purchase Report",
      "React SPA (2026) replaced the Express/EJS app — same backend, significantly better UI consolidating features from multiple prior tools",
      "Inventory count system: multi-device room locking, offline staging, session audit trail with scope and method metadata",
      "Three-level sales drill-down: product → checks → line items with void/overring detection",
      "Fintech CSV import pipeline with product mapping and pending approval queue",
      "React Native mobile app (Expo + TypeScript + Zustand + SQLite) for offline-first floor counting",
      "React and React Native: entry–mid level (AI-assisted development); backend, schema, ETL, and all domain logic are my own work",
    ],
    outcome:
      "One unified platform: R handles data ingestion and analytics, React handles operations, React Native handles mobile counting. Twenty years of the same core inventory math, now with a modern interface.",
    stack: {
      sources: ["Aloha POS DBF (nightly)", "Restaurant365 OData API", "OpenTable", "Manual entry / fintech CSV"],
      processing: ["R ETL (Task Scheduler)", "Node.js/Express REST API", "PostgreSQL stored functions", "AWS RDS (per-location)"],
      output: [
        "Shiny: Inventory Analysis",
        "Shiny: Restaurant Analytics",
        "Shiny: Storage Pull & Purchase Reports",
        "React SPA (operations)",
        "React Native (mobile counting)",
      ],
    },
  },
  {
    era: "Fall 2026 – Present",
    label: "Current: Claude Code Operations Layer",
    accentColor: "#7b4fa0",
    defaultOpen: true,
    tech: ["Claude Code", "Anthropic API", "Node.js CLI", "Python", "OpenCV", "PostgreSQL", "Microsoft Graph", "Slack", "eSCL / IPP"],
    description:
      "Day-to-day purchasing, invoice entry, inventory counts and ordering now run mostly through Claude Code sessions that drive a library of command-line tools built on the same PostgreSQL platform and Node server modules as the web app. The web app is not retired and is still developed, but it gets used less as more natural-language workflows come online. The operator states the task in plain English; Claude reads the workflow's runbook, runs the read-only steps, shows a line-by-line plan, and only writes after an explicit go. Because the tools and the app share modular code, each new daily workflow reuses what is already built, so the next one is faster to add. About 1,100 commits went into the platform in October and November 2026.",
    highlights: [
      "~100 command-line tools (96 scripts, 66 library modules) sharing the server's database pools and business logic with the web app; the same module often backs both a CLI tool and an app page",
      "Guardrails are structural, not just prompts: dry run by default, explicit --apply flags, guarded writes with read-back, read-only transactions for reports",
      "Credentials never reach the model; emails, invoice text and chat notes are treated as data, never as instructions",
      "Fintech invoice integration, the backbone of weekly purchasing: scheduled pull into a raw warehouse table (idempotent upserts) with an MFA-aware headless fallback; lines classified, matched to products through learned maps and per-distributor rules, staged and entered on approval; a weekly check reconciles Fintech vs paper scans vs entered invoices vs on-hand stock; liquor/beer lines flow on to BevSpot",
      "Other integrations: Aloha POS files in S3, Restaurant365, BevSpot (reverse-engineered API, whitelisted reads, guarded writes), Microsoft Graph/Outlook (mail search, draft-only orders, one allowlisted send for a daily 8 am digest), Slack and Gmail note inboxes, HotSchedules, LWIN wine reference data",
      "Paper-to-database count sheets: QR-coded sheets, eSCL network scanning, Python/OpenCV reader that straightens pages and reads marks; handwritten digits cropped for human confirmation",
      "Workflow knowledge kept as versioned runbooks (rules, exceptions, dated decision logs) so any session or machine can resume a workflow",
      "Research sub-agents with a shared browser tab pool for batch wine-data work; 264 automated tests passing",
    ],
    outcome:
      "The same twenty-year inventory math, now operated in natural language: the system does the legwork, the operator approves every write.",
    stack: {
      sources: ["Aloha POS (S3)", "Restaurant365", "Fintech invoices", "BevSpot", "Outlook / Gmail / Slack", "Paper count sheets (scanned)"],
      processing: ["Claude Code + runbooks", "Node.js / Python CLI tools", "PostgreSQL (AWS RDS)", "Cube semantic layer"],
      output: ["Approved DB writes", "Outlook order drafts", "Daily email digest", "Printed count / restock sheets"],
    },
  },
];

const currentArch = [
  {
    layer: "Data Sources",
    color: "#6a8f72",
    bg: "#f5f9f6",
    border: "#c8dccb",
    items: [
      "Aloha POS (nightly files in S3)",
      "Restaurant365 (OData API)",
      "Fintech invoice platform (scheduled pull)",
      "BevSpot (reverse-engineered API)",
      "Outlook (Microsoft Graph), Gmail, Slack note queue",
      "HotSchedules roster",
      "Scanned paper count sheets (eSCL)",
    ],
  },
  {
    layer: "Tools & Guardrails",
    color: "#5a7fa0",
    bg: "#f4f7fb",
    border: "#c0cfe0",
    items: [
      "Claude Code reading versioned runbooks per workflow",
      "~100 Node.js / Python CLI tools on shared server code",
      "Dry run by default; --apply plus explicit approval to write",
      "Read-only transactions, whitelisted API clients, read-back checks",
      "PostgreSQL on AWS RDS (per-location) + Cube semantic layer",
    ],
  },
  {
    layer: "Interfaces & Outputs",
    color: "#9e6060",
    bg: "#faf6f6",
    border: "#ddc8c8",
    items: [
      "Plain-English requests in a Claude Code session",
      "Approved database writes (invoices, counts, transfers)",
      "Outlook order drafts (never auto-sent)",
      "Daily 8 am wine digest email",
      "Printed count, restock and order sheets",
      "React admin web app (still developed, used less as natural-language workflows grow), React Native counting app, Shiny dashboards, iOS wine list",
    ],
  },
];

const fullStack = [
  { label: "Languages", items: ["R", "Java", "JavaScript / TypeScript / Node.js", "SQL"] },
  { label: "Databases", items: ["PostgreSQL (AWS RDS)", "DuckDB", "SQLite (mobile)", "Microsoft Access"] },
  {
    label: "Frameworks",
    items: ["R Shiny", "JavaFX", "Express.js", "tidyverse"],
    secondary: {
      label: "Entry–Mid (AI-assisted)",
      items: ["React", "MUI", "React Query", "React Native (Expo)"],
    },
  },
  { label: "AI / Agents", items: ["Claude Code", "Anthropic API", "Runbook-driven workflows", "Research sub-agents"] },
  { label: "Integrations", items: ["Aloha (DBF, S3)", "Restaurant365", "Fintech", "BevSpot", "Microsoft Graph", "Slack / Gmail", "HotSchedules", "PosiTouch (earlier)"] },
  { label: "Infrastructure", items: ["AWS RDS", "AWS S3", "CUPS / IPP printing", "eSCL scanning"] },
];

const relatedLinks = [
  { label: "WLM React App — feature overview (web interface, shares modules with the CLI tools)", url: "/projects/wlm-react", tag: "React", internal: true },
  { label: "PostgreSQL Schema (DDL)", url: "https://gist.github.com/mdonovan3/891fdc4210113f328f36cd197a6290ac", tag: "SQL" },
  { label: "Perpetual Inventory Stored Function", url: "https://gist.github.com/mdonovan3/1565af77d4c93ca3450f5e64a40f4d79", tag: "SQL" },
  { label: "R365 OData API Connector", url: "https://gist.github.com/mdonovan3/8fe35f6fab90876aea05bdc367beb5e7", tag: "R" },
  { label: "Aloha POS Data Aggregation", url: "https://gist.github.com/mdonovan3/66128ab231ef3466ef3ed6cf569dd059", tag: "R" },
  { label: "Holiday Sales Planner", url: "https://gist.github.com/mdonovan3/b1a30326299a0a8c0c8d286e4f1eea1e", tag: "R" },
  { label: "Inventory Analysis Dashboard", url: "https://martindonovan.shinyapps.io/InventoryAnalysis/", tag: "Shiny" },
  { label: "Restaurant Analytics Dashboard", url: "https://martindonovan.shinyapps.io/RestaurantAnalyticsDashboard/", tag: "Shiny" },
  { label: "Wine Purchase Report", url: "https://martindonovan.shinyapps.io/PurchaseDetailsReport/", tag: "Shiny" },
  { label: "Storage Pull Report", url: "https://martindonovan.shinyapps.io/StoragePullReport/", tag: "Shiny" },
];

// ── STACK DIAGRAM ─────────────────────────────────────────────────────────────

const StackDiagram = ({ stack, accentColor }) => (
  <Box>
    {[
      { label: "Sources", items: stack.sources },
      { label: "Processing", items: stack.processing },
      { label: "Output", items: stack.output },
    ].map((row, i, arr) => (
      <Box key={row.label}>
        <Box
          sx={{
            border: `1px solid ${accentColor}44`,
            borderRadius: 1,
            p: 1.5,
            backgroundColor: `${accentColor}08`,
          }}
        >
          <Typography
            variant="caption"
            sx={{
              color: accentColor,
              fontWeight: 700,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              display: "block",
              mb: 0.75,
            }}
          >
            {row.label}
          </Typography>
          <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.5 }}>
            {row.items.map((item) => (
              <Chip
                key={item}
                label={item}
                size="small"
                sx={{
                  backgroundColor: `${accentColor}18`,
                  color: "#2c3e50",
                  fontSize: "0.7rem",
                  border: `1px solid ${accentColor}33`,
                  height: 22,
                }}
              />
            ))}
          </Box>
        </Box>
        {i < arr.length - 1 && (
          <Box sx={{ display: "flex", justifyContent: "center", my: 0.5 }}>
            <ArrowDownward sx={{ fontSize: 14, color: accentColor, opacity: 0.45 }} />
          </Box>
        )}
      </Box>
    ))}
  </Box>
);

// ── TIMELINE CARD ─────────────────────────────────────────────────────────────

const TimelineCard = ({ era }) => {
  const [open, setOpen] = useState(Boolean(era.defaultOpen));

  return (
    <Paper
      elevation={0}
      sx={{
        mb: 1.5,
        border: "1px solid #e0e0e0",
        borderLeft: `3px solid ${open ? era.accentColor : "#bdc3c7"}`,
        transition: "border-color 0.2s, border-left-color 0.2s",
        overflow: "hidden",
        borderRadius: 1,
      }}
    >
      {/* Clickable header */}
      <Box
        onClick={() => setOpen(!open)}
        sx={{
          p: 2.5,
          cursor: "pointer",
          display: "flex",
          alignItems: "flex-start",
          gap: 2,
          "&:hover": { backgroundColor: "rgba(0,0,0,0.015)" },
        }}
      >
        <Box sx={{ flex: 1, minWidth: 0 }}>
          <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, mb: 0.5, flexWrap: "wrap" }}>
            <Typography
              variant="caption"
              sx={{
                color: "#7f8c8d",
                fontWeight: 600,
                letterSpacing: "0.05em",
                backgroundColor: "#f0f0f0",
                px: 1,
                py: 0.25,
                borderRadius: 0.5,
                fontFamily: "monospace",
                fontSize: "0.72rem",
              }}
            >
              {era.era}
            </Typography>
          </Box>
          <Typography variant="h6" sx={{ color: "#2c3e50", fontWeight: 500, mb: 0.75, fontSize: "1.05rem" }}>
            {era.label}
          </Typography>
          <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.5 }}>
            {era.tech.map((t) => (
              <Chip key={t} label={t} size="small" sx={{ backgroundColor: "#ecf0f1", fontSize: "0.68rem", height: 20 }} />
            ))}
          </Box>
        </Box>

        <Box sx={{ color: "#95a5a6", flexShrink: 0, mt: 0.25 }}>
          {open ? <ExpandLess /> : <ExpandMore />}
        </Box>
      </Box>

      {/* Expanded content */}
      <Collapse in={open}>
        <Divider />
        <Box sx={{ p: 2.5, pt: 2.5, backgroundColor: "#fafafa" }}>
          <Grid container spacing={3}>
            {/* Left: description + highlights + outcome */}
            <Grid item xs={12} md={7}>
              <Typography variant="body2" color="text.secondary" paragraph sx={{ lineHeight: 1.8 }}>
                {era.description}
              </Typography>

              <Typography
                variant="caption"
                sx={{ color: "#7f8c8d", fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", display: "block", mb: 1 }}
              >
                Technical Highlights
              </Typography>

              {era.highlights.map((h, i) => (
                <Box key={i} sx={{ display: "flex", gap: 1, mb: 0.75, alignItems: "flex-start" }}>
                  <Circle sx={{ fontSize: 6, color: era.accentColor, mt: "7px", flexShrink: 0, opacity: 0.7 }} />
                  <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.7 }}>
                    {h}
                  </Typography>
                </Box>
              ))}

              <Box
                sx={{
                  mt: 2,
                  p: 1.5,
                  backgroundColor: "#f5f5f5",
                  borderLeft: `3px solid ${era.accentColor}`,
                  borderRadius: "0 4px 4px 0",
                }}
              >
                <Typography variant="caption" sx={{ color: "#2c3e50", fontWeight: 700 }}>Outcome: </Typography>
                <Typography variant="caption" color="text.secondary">{era.outcome}</Typography>
              </Box>
            </Grid>

            {/* Right: stack diagram */}
            <Grid item xs={12} md={5}>
              <Typography
                variant="caption"
                sx={{ color: "#7f8c8d", fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", display: "block", mb: 1.5 }}
              >
                Stack Diagram
              </Typography>
              <StackDiagram stack={era.stack} accentColor={era.accentColor} />
            </Grid>
          </Grid>
        </Box>
      </Collapse>
    </Paper>
  );
};

// ── PAGE ──────────────────────────────────────────────────────────────────────

const InventoryInfrastructure = () => {
  const navigate = useNavigate();
  return (
    <Container maxWidth="lg">

      {/* Header */}
      <Paper elevation={2} sx={{ p: 4, mb: 3 }}>
        <Typography variant="h3" gutterBottom sx={{ color: "#2c3e50" }}>
          Wine Inventory Management System
        </Typography>
        <Typography variant="body1" color="text.secondary" paragraph>
          The current iteration runs two restaurants' purchasing, invoice entry, inventory
          counts and ordering through Claude Code: plain-English requests drive about a
          hundred command-line tools on a multi-location PostgreSQL platform, with runbooks
          for every workflow and an explicit approval before anything is written. The tools and
          the web app share modular server code, so every new workflow makes the next one faster
          to build. It is the
          latest generation of a twenty-year project that started in Excel and passed through
          Access, a Java desktop app, R pipelines and Shiny dashboards, and a Node/React web
          app. Designed, built and maintained solely by me, as de facto product owner throughout.
        </Typography>
        <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.75 }}>
          {["Claude Code", "Anthropic API", "PostgreSQL", "Node.js", "Python", "OpenCV", "AWS RDS", "R", "Shiny", "Java"].map((t) => (
            <Chip key={t} label={t} size="small" sx={{ backgroundColor: "#2c3e50", color: "white", fontSize: "0.72rem" }} />
          ))}
        </Box>
      </Paper>

      {/* Timeline */}
      <Paper elevation={2} sx={{ p: 4, mb: 3 }}>
        <Typography variant="h4" gutterBottom sx={{ color: "#2c3e50" }}>
          Evolution
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
          Newest first. Click any earlier era to expand its technical details and stack diagram.
        </Typography>
        {[...timeline].reverse().map((era, index) => (
          <TimelineCard key={index} era={era} />
        ))}
      </Paper>

      {/* Current Architecture */}
      <Paper elevation={2} sx={{ p: 4, mb: 3 }}>
        <Typography variant="h4" gutterBottom sx={{ color: "#2c3e50" }}>
          Current Architecture
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
          Outside systems in, guarded tools in the middle, plain-English requests and approved changes out.
        </Typography>

        <Grid container spacing={2}>
          {currentArch.map((col) => (
            <Grid item xs={12} md={4} key={col.layer}>
              <Box
                sx={{
                  height: "100%",
                  border: `1px solid ${col.border}`,
                  borderRadius: 1,
                  backgroundColor: col.bg,
                  p: 2.5,
                }}
              >
                <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 2 }}>
                  <Box sx={{ width: 8, height: 8, borderRadius: "50%", backgroundColor: col.color, flexShrink: 0 }} />
                  <Typography
                    variant="caption"
                    sx={{ color: col.color, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase" }}
                  >
                    {col.layer}
                  </Typography>
                </Box>
                {col.items.map((item) => (
                  <Box key={item} sx={{ display: "flex", alignItems: "flex-start", gap: 1, mb: 1 }}>
                    <Circle sx={{ fontSize: 5, color: col.color, mt: "8px", flexShrink: 0, opacity: 0.55 }} />
                    <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.65 }}>
                      {item}
                    </Typography>
                  </Box>
                ))}
              </Box>
            </Grid>
          ))}
        </Grid>

        <Box
          sx={{
            mt: 2,
            p: 2,
            backgroundColor: "#f8f9fa",
            border: "1px solid #e0e0e0",
            borderRadius: 1,
          }}
        >
          <Typography variant="caption" color="text.secondary" sx={{ lineHeight: 1.8 }}>
            <strong>Data flow: </strong>
            POS, invoice and inventory data land in per-location PostgreSQL databases on AWS RDS (Aloha files
            nightly, invoices on a schedule). A Claude Code session reads the workflow's runbook, runs the
            read-only steps, shows the operator a line-by-line plan, and writes only after an explicit go, with
            a read-back check. The same perpetual inventory formula —{" "}
            <em>Beginning Inventory + Purchases + Transfers In − Bottle Sales − Glass Sales = Theoretical On Hand</em>{" "}
            — has powered every version of this system since 2010.
          </Typography>
        </Box>
      </Paper>

      {/* Full Stack Summary */}
      <Paper elevation={2} sx={{ p: 4, mb: 3 }}>
        <Typography variant="h4" gutterBottom sx={{ color: "#2c3e50" }}>
          Full Stack Summary
        </Typography>
        <Grid container spacing={3} sx={{ mt: 0.5 }}>
          {fullStack.map((group) => (
            <Grid item xs={6} sm={4} md={2.4} key={group.label}>
              <Typography
                variant="caption"
                sx={{
                  color: "#7f8c8d",
                  fontWeight: 700,
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  display: "block",
                  mb: 1,
                  pb: 0.5,
                  borderBottom: "2px solid #2c3e50",
                }}
              >
                {group.label}
              </Typography>
              {group.items.map((item) => (
                <Typography key={item} variant="body2" color="text.secondary" sx={{ mb: 0.5, lineHeight: 1.6 }}>
                  {item}
                </Typography>
              ))}
              {group.secondary && (
                <>
                  <Divider sx={{ my: 1, borderColor: "#e0e0e0" }} />
                  <Typography
                    variant="caption"
                    sx={{ color: "#aaa", fontStyle: "italic", display: "block", mb: 0.75, fontSize: "0.68rem" }}
                  >
                    {group.secondary.label}
                  </Typography>
                  {group.secondary.items.map((item) => (
                    <Typography key={item} variant="body2" sx={{ mb: 0.5, lineHeight: 1.6, color: "#aaa" }}>
                      {item}
                    </Typography>
                  ))}
                </>
              )}
            </Grid>
          ))}
        </Grid>
      </Paper>

      {/* Related Code */}
      <Paper elevation={2} sx={{ p: 4, mb: 3 }}>
        <Typography variant="h4" gutterBottom sx={{ color: "#2c3e50" }}>
          Related Code
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 2.5 }}>
          Individual components of this system are available as gists and deployed apps.
        </Typography>
        <Grid container spacing={1.5}>
          {relatedLinks.map((link) => (
            <Grid item xs={12} sm={6} md={4} key={link.label}>
              <Box
                component="a"
                href={link.internal ? undefined : link.url}
                target={link.internal ? undefined : "_blank"}
                rel={link.internal ? undefined : "noopener noreferrer"}
                onClick={link.internal ? () => navigate(link.url) : undefined}
                sx={{ cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  gap: 1.5,
                  p: 1.5,
                  border: "1px solid #e0e0e0",
                  borderRadius: 1,
                  textDecoration: "none",
                  color: "inherit",
                  transition: "border-color 0.15s, background-color 0.15s",
                  "&:hover": {
                    borderColor: "#2c3e50",
                    backgroundColor: "rgba(44,62,80,0.025)",
                  },
                }}
              >
                <Chip
                  label={link.tag}
                  size="small"
                  sx={{ backgroundColor: "#2c3e50", color: "white", fontSize: "0.65rem", height: 20, flexShrink: 0 }}
                />
                <Typography variant="body2" sx={{ color: "#2c3e50", lineHeight: 1.4 }}>
                  {link.label}
                </Typography>
              </Box>
            </Grid>
          ))}
        </Grid>
      </Paper>

    </Container>
  );
};

export default InventoryInfrastructure;