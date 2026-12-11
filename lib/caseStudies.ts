import { moreCaseStudies } from "./caseStudiesMore";
import { agentCaseStudies } from "./caseStudiesAgent";
import { inviteFlowCaseStudies } from "./caseStudiesInviteFlow";

export type Role = { name: string; tag: string; icon: string; can: string[] };
export type Step = { actor: string; icon: string; title: string; desc: string };
export type Flow = { title: string; intro: string; steps: Step[] };
export type StateGroup = { title: string; intro: string; states: { name: string; note: string }[]; extra?: string };
export type Rule = { title: string; intro: string; rows: { when: string; then: string }[] };
export type Layer = { label: string; icon: string; items: string[] };

export type CaseStudy = {
  slug: string;
  name: string;
  tagline: string;
  kind: string;
  role: string;
  status: string;
  inDevelopment?: boolean;
  stack: string[];
  stats: { v: string; l: string }[];
  problem: string[];
  audience: string;
  roles: Role[];
  flows: Flow[];
  states?: StateGroup[];
  rules?: Rule[];
  features: { icon: string; title: string; desc: string }[];
  architecture: Layer[];
  security: { title: string; desc: string }[];
  challenges: { title: string; desc: string }[];
  links: { label: string; url: string }[];
  privateNote?: string;
};

const baseCaseStudies: CaseStudy[] = [
  // ---------------------------------------------------------------- BGV
  {
    slug: "bgv-software",
    name: "BGV Software",
    tagline: "An end-to-end platform for a background verification agency: from the client raising a case to the final verification report.",
    kind: "Client project",
    role: "Solo developer: design, backend, frontend, database and deployment",
    status: "Live demo available",
    stack: ["Next.js 16", "TypeScript", "Prisma", "MySQL", "NextAuth", "Tailwind CSS", "Zod", "Leaflet", "AWS S3", "Vercel"],
    stats: [
      { v: "5", l: "Actor types" },
      { v: "25", l: "Database models" },
      { v: "110", l: "API routes" },
      { v: "143", l: "Commits" },
    ],
    problem: [
      "A background verification agency does the same chain of work for every candidate: collect personal details and documents, split the work into checks (education, employment, address, identity and so on), contact colleges, employers and vendors, record a verdict for each check, and send the client one report. Done over email and spreadsheets, this loses track of who is doing what and what has been returned to whom.",
      "BGV Software puts that entire chain into one system. Hiring companies raise cases and watch their status. Candidates fill a secure form. Verification executives work through a check desk. The agency admin controls assignment, pricing and sign-off. The result is a report whose overall verdict is calculated by fixed rules, not typed in by hand.",
    ],
    audience:
      "Hiring companies (clients) and parent companies with sub-clients (master clients), the agency's admins, its verification executives, the candidates being verified, and the people whose address is being verified.",
    roles: [
      { name: "Admin", tag: "Agency owner", icon: "crown", can: ["Creates clients, master clients and verification executives", "Defines checks, packages and per-check pricing", "Assigns cases, closes cases and answers stop requests", "Runs address verification, reports, vendor contacts and audit logs"] },
      { name: "Client", tag: "Hiring company", icon: "building", can: ["Adds candidates one by one or by Excel bulk upload", "Organises candidates by vertical (office or team)", "Tracks case progress, sends reminders, asks to stop a case", "Downloads reports"] },
      { name: "Master client", tag: "Parent company", icon: "users", can: ["Oversees a group of sub-clients from one dashboard", "Raises cases for them and views all their cases", "Gets consolidated reports"] },
      { name: "Sub-admin", tag: "Verification executive", icon: "usercheck", can: ["Works the cases assigned to them in the check desk", "Verifies each check or each field, uploads proof, emails vendors", "Sets a verdict or returns the check to the candidate", "Starts and completes cases"] },
      { name: "Candidate", tag: "Person being verified", icon: "key", can: ["Opens a secure link and proves identity with a one-time code", "Fills the form with drafts saved, uploads documents, signs the declaration", "Fixes and resubmits anything that was returned"] },
      { name: "Address subject", tag: "Digital address check", icon: "pin", can: ["Opens a case link and verifies with a one-time code", "Captures selfie, ID proof, house photo and signature on their phone", "Location is recorded with each capture"] },
    ],
    flows: [
      {
        title: "Main flow: one verification case, start to finish",
        intro: "What happens from the moment a client adds a candidate until the report is delivered.",
        steps: [
          { actor: "Client", icon: "send", title: "Raise the case", desc: "The client adds a candidate (single entry or Excel bulk upload) and picks a package of checks. The system creates a case with a unique code, generates a one-time code and emails the candidate an invitation. If the client has a default verification executive, the case is assigned to them immediately." },
          { actor: "Candidate", icon: "key", title: "Verify and fill the form", desc: "The candidate opens the link and enters the one-time code. They fill in their details, upload documents and sign the declaration. Progress is saved as a draft, so they can come back. On submit, the case moves to Registered and every check waits for review." },
          { actor: "Admin", icon: "usercog", title: "Assign an executive", desc: "If the case is not already auto-assigned, the admin assigns it to a verification executive. The executive is notified." },
          { actor: "Sub-admin", icon: "play", title: "Start the case", desc: "The executive starts the case and opens the check desk, which lists every check and entry for the candidate (for example each employer or each degree)." },
          { actor: "Sub-admin", icon: "clipboard", title: "Verify each check", desc: "For each check, the executive compares the candidate's details with what the source says, uploads proof, and can email a vendor, an employer or a college straight from the system using a template. They set a verdict, or return the check to the candidate with a note if something needs fixing." },
          { actor: "System", icon: "calc", title: "Roll up the result", desc: "When every check has a final verdict, the case becomes Completed and the overall result is computed automatically using the roll-up rules below. The client is alerted early if any check comes back Discrepant or Negative." },
          { actor: "Admin", icon: "flag", title: "Close and report", desc: "The admin or executive formally closes the case. A PDF verification report is generated with the candidate's annexures merged in and sensitive IDs masked, and the client can download it." },
        ],
      },
      {
        title: "Digital address verification: proving where someone lives",
        intro: "A separate module for checking an address remotely, with evidence captured on the person's own phone. It can start from a candidate's address or as a stand-alone case.",
        steps: [
          { actor: "Admin / Sub-admin", icon: "pin", title: "Create the case", desc: "Enter the person and the address, or import both from an existing candidate. A case code and a one-time code are generated, and the person gets a link by email." },
          { actor: "Subject", icon: "key", title: "Verify the link", desc: "The person opens the link and enters the one-time code. Expiry and a maximum number of wrong attempts are enforced." },
          { actor: "Subject", icon: "camera", title: "Capture evidence", desc: "They take a selfie, a photo of an ID proof and a photo of the house, and sign. Each capture stores GPS coordinates and the time it was taken. They also confirm details like period of stay and relation to the address." },
          { actor: "System", icon: "map", title: "Geocode and measure", desc: "The server converts the written address to coordinates with the Google Maps Geocoding API and calculates the distance between that point and where the evidence was captured, using the Haversine formula." },
          { actor: "Admin / Sub-admin", icon: "eye", title: "Review on a map", desc: "The reviewer sees both points on an interactive map and can drag pins or correct the address. The original address is kept and the corrected one is stored separately." },
          { actor: "Admin / Sub-admin", icon: "check", title: "Set a verdict and report", desc: "Positive, Negative or Stop. A PDF report is generated, and the client is emailed." },
        ],
      },
    ],
    states: [
      {
        title: "Case lifecycle",
        intro: "Every case is always in exactly one of these states, and each change is triggered by a specific person or event.",
        states: [
          { name: "CREATED", note: "Invite sent, form not filled" },
          { name: "REGISTERED", note: "Candidate submitted" },
          { name: "ASSIGNED", note: "Executive allocated" },
          { name: "IN_PROGRESS", note: "Executive working" },
          { name: "COMPLETED", note: "All checks decided" },
          { name: "CLOSED", note: "Signed off" },
        ],
        extra: "A case can also be STOPPED. The client raises a stop request, and the admin accepts or rejects it. A check can also be RETURNED to the candidate, which reopens the form for only that check.",
      },
      {
        title: "Address verification lifecycle",
        intro: "The address module has its own, shorter life cycle.",
        states: [
          { name: "NEW", note: "Case created" },
          { name: "PENDING_SUBMISSION", note: "Waiting for evidence" },
          { name: "PENDING_REVIEW", note: "Evidence submitted" },
          { name: "POSITIVE / NEGATIVE / STOP_CHECK", note: "Reviewer verdict" },
        ],
      },
    ],
    rules: [
      {
        title: "How the overall verdict is decided",
        intro: "The report's headline result is calculated from the individual check verdicts by fixed rules, and the rules are pure functions so the same input always gives the same result.",
        rows: [
          { when: "Any check is Negative", then: "Overall: NEGATIVE" },
          { when: "No Negative, but any check is Discrepant", then: "Overall: DISCREPANT" },
          { when: "Every check is Positive", then: "Overall: POSITIVE" },
          { when: "Cancelled, Confidential or Not Applicable checks", then: "Ignored in the result" },
        ],
      },
    ],
    features: [
      { icon: "list", title: "Configurable checks", desc: "Each check defines its own fields, whether it allows multiple entries, whether the candidate or the agency supplies the data, and whether proofs are single or multiple." },
      { icon: "check", title: "Field-level verification", desc: "For checks that need it, the executive verifies each field separately. The worst field status decides the check status." },
      { icon: "package", title: "Packages and pricing", desc: "Checks are grouped into packages and assigned to clients, with a price per check." },
      { icon: "mail", title: "Vendor and source outreach", desc: "A contact book of vendors, organisations and colleges, with email templates and a questionnaire the source fills in. Every email sent is logged." },
      { icon: "sheet", title: "Excel bulk upload and import", desc: "Clients add many candidates at once from a spreadsheet. Spreadsheets are parsed and validated against schemas before any case is created." },
      { icon: "bell", title: "Notifications and reminders", desc: "17 event types for email, plus reminders to candidates who have not finished their form, including WhatsApp reminders." },
      { icon: "file", title: "PDF reports", desc: "Candidate verification report, candidate declaration and address verification report, with annexures merged and IDs masked." },
      { icon: "chart", title: "Dashboards and audit trail", desc: "Role-specific dashboards, and an audit log of who did what, from which IP, with old and new values." },
    ],
    architecture: [
      { label: "Browser", icon: "globe", items: ["Admin portal", "Client portal", "Master client portal", "Executive portal", "Candidate form (OTP)", "Address capture page (OTP)"] },
      { label: "Next.js 16 app: route proxy + 110 API route handlers", icon: "server", items: ["Role-based route gating", "Per-route role guard", "Zod validation", "NextAuth sessions"] },
      { label: "Domain logic", icon: "cog", items: ["Case lifecycle and auto-assignment", "Verdict roll-up", "OTP guard", "Reports and PDF merging", "Notifications", "Address geocoding"] },
      { label: "Data and services", icon: "db", items: ["MySQL via Prisma (25 models, 38 migrations)", "AWS S3 file storage", "Email providers (Brevo, SMTP)", "Google Maps Geocoding"] },
    ],
    security: [
      { title: "Fail-closed route protection", desc: "A network-boundary proxy checks the session and the role for every protected route, and sends users to their own dashboard if the role is wrong. Each API handler then checks the role again, so one layer failing does not open anything." },
      { title: "OTP with expiry and a shared attempt limit", desc: "Candidate and address-subject one-time codes are stored hashed, expire, and lock the case after too many wrong attempts. That limit is enforced in one shared guard used by verify, submit and upload, so the code cannot be brute-forced through a different endpoint." },
      { title: "Hashed credentials and reset tokens", desc: "Passwords, one-time codes and password-reset tokens are all hashed with bcrypt. Users can be forced to change their password at first login." },
      { title: "Ownership checks", desc: "Case-level actions check that the user is an admin or the executive actually assigned to that case, not just that they have a role." },
      { title: "Input validation", desc: "Request bodies are validated with Zod schemas before they reach the database." },
      { title: "PII masking and audit logging", desc: "Identifiers such as Aadhaar and PAN are masked in reports. Sensitive actions are written to an audit log with user, IP, user agent and the change." },
    ],
    challenges: [
      { title: "Many wordings, one set of rules", desc: "Different checks need different verdict wordings (for example No Record Found or Exact Match Found). I made these aliases of four canonical verdicts so the roll-up logic stays simple and the report still shows the specific wording." },
      { title: "Closing an OTP brute-force bypass", desc: "Only the verify endpoint originally counted wrong attempts, so the submit and upload endpoints could be used to guess a code. I moved the check into one shared guard that every OTP endpoint must call." },
      { title: "Returning a check without breaking the candidate's link", desc: "When an executive returns a check, the candidate may already hold a valid link. The reminder logic reuses the existing code if it is still valid instead of silently invalidating it." },
      { title: "A schema that kept growing", desc: "The product grew through 38 migrations, from a candidate form to field-level verification, vendor outreach and address verification, without breaking existing cases." },
    ],
    links: [{ label: "Live demo", url: "https://bgv-software.vercel.app" }],
    privateNote: "Built for a client. The source code is private, so this page explains the design instead.",
  },

  // ---------------------------------------------------------------- OptiSMV
  {
    slug: "optismv",
    name: "OptiSMV",
    tagline: "Garment production tracking, planning and management: from standard minute values and operation breakdowns to factory capacity and order scheduling.",
    kind: "Client project",
    role: "Solo developer: design, backend, frontend, database and deployment",
    status: "Private (not publicly accessible)",
    stack: ["Next.js", "TypeScript", "Prisma", "MySQL", "NextAuth", "Tailwind CSS", "Zod", "AWS S3", "jsPDF", "ExcelJS"],
    stats: [
      { v: "3", l: "User roles" },
      { v: "38", l: "Database models" },
      { v: "113", l: "API routes" },
      { v: "124", l: "Commits" },
    ],
    problem: [
      "A garment factory has to answer the same questions for every style it makes: how many standard minutes of work does it take, how should the garment be split into operations, how many people and machines does each section need, how much thread will it use, and can the factory deliver all its orders on time with the people it has.",
      "These answers are usually kept in separate spreadsheets that drift apart. OptiSMV replaces them with one multi-tenant system. The engineering side (OptiSMV) builds each style's SMV and operation breakdown from motion-time data. The planning side (OptiPlan) uses those numbers to load orders onto production lines and show whether the factory is over or under capacity.",
    ],
    audience:
      "Garment manufacturers. Each factory is its own tenant with its own data. The platform owner manages the factories, and each factory's admin manages their users and what each user may see.",
    roles: [
      { name: "Super admin", tag: "Platform owner", icon: "crown", can: ["Belongs to no factory", "Creates and suspends factories and their first admin", "Can switch into any factory to support it"] },
      { name: "Factory admin", tag: "Owns one factory", icon: "usercog", can: ["Full access to every module in their own factory", "Creates the factory's users", "Decides what each user may open: none, read-only or manage"] },
      { name: "Factory user", tag: "Engineer or planner", icon: "users", can: ["Starts with no access at all", "Sees only the modules their admin granted", "Read-only users cannot change anything"] },
    ],
    flows: [
      {
        title: "Engineering flow (OptiSMV): from a style to its cost of work",
        intro: "How a new style is turned into an operation breakdown, a manpower plan and a thread requirement.",
        steps: [
          { actor: "Engineer", icon: "db", title: "Set up master data", desc: "Machine types, thread factors, motion-time (PMTS) codes, operation types, seam types, presser feet, folders and lookups such as brands, seasons and fabric types." },
          { actor: "Engineer", icon: "shirt", title: "Create the style", desc: "A style gets a code like ST-2026-0001 and moves through stages: Development, Costing, Fit, Pre-production and Production." },
          { actor: "Engineer", icon: "ruler", title: "Method analysis: build each operation's SMV", desc: "Each operation is built from PMTS code lines. The system adds up the motion times, converts them to minutes, then applies the operation and machine allowances to get the operation's SMV. A sewing calculator generates a machine code from seam length, stitches per inch, speed and difficulty." },
          { actor: "Engineer", icon: "scissors", title: "Operation breakdown", desc: "Operations are grouped into Cutting, Stitching and Finishing sections. For a target output, the system calculates targets per day and hour, the theoretical manpower for each operation, operator and helper counts, pitch time, needle versus handling share, pieces per head and operation cost." },
          { actor: "Engineer", icon: "wrench", title: "Thread consumption", desc: "Using each machine's thread factor, the system works out needle, bobbin and looper thread per operation, adds wastage, and rolls it up per thread colour into metres, tubes, boxes and cost per garment." },
        ],
      },
      {
        title: "Planning flow (OptiPlan): from orders to capacity",
        intro: "How the numbers from engineering are used to plan what the factory can actually deliver.",
        steps: [
          { actor: "Planner", icon: "factory", title: "Describe the factory", desc: "Factories, production lines, daily manpower and holidays. Each line has its working hours and target efficiency." },
          { actor: "Planner", icon: "package", title: "Enter production orders", desc: "Orders get a number like PO-2026-001, a priority, a shipment date and a quantity, and can be linked to a style." },
          { actor: "Planner", icon: "boxes", title: "Track materials", desc: "Required quantity is consumption per garment times order quantity. For each material the system shows whether it is received, partly received, or short or in excess." },
          { actor: "Planner", icon: "calendar", title: "Assign orders to lines", desc: "Orders are scheduled onto lines with start and end dates, and the system spreads the quantity across the months they cover." },
          { actor: "Planner", icon: "gauge", title: "Check capacity", desc: "For each month, required minutes (quantity times SAM) are compared with available minutes (manpower times hours times 60). The result is a load percentage per factory and per buyer." },
          { actor: "Planner", icon: "chart", title: "Follow production", desc: "Daily production reports and a dashboard show how each order is progressing against the plan." },
        ],
      },
    ],
    states: [
      {
        title: "Order status",
        intro: "A production order moves through the factory floor stages in this order.",
        states: [
          { name: "PENDING", note: "Entered" },
          { name: "PLANNED", note: "On a line" },
          { name: "CUTTING", note: "Cutting" },
          { name: "SEWING", note: "Sewing" },
          { name: "FINISHING", note: "Finishing" },
          { name: "QC", note: "Quality check" },
          { name: "SHIPPED", note: "Delivered" },
        ],
        extra: "An order can also be CANCELLED.",
      },
    ],
    rules: [
      {
        title: "Key calculations the system performs",
        intro: "The factory's numbers come from formulas written down and tested, not typed in by hand.",
        rows: [
          { when: "Operation SMV (minutes)", then: "PMTS time × 0.0006 × (1 + operation allowance) × (1 + machine allowance)" },
          { when: "Target per day", then: "(60 ÷ SMV) × working hours × efficiency" },
          { when: "Theoretical manpower", then: "Section target ÷ target per day" },
          { when: "Thread per operation", then: "((seam + backtrack) × factor + end waste) × share × quantity" },
          { when: "Capacity load", then: "Required minutes ÷ available minutes × 100" },
        ],
      },
    ],
    features: [
      { icon: "ruler", title: "PMTS-based method analysis", desc: "Motion-time codes with a sewing calculator, so standard minutes come from data instead of guesses." },
      { icon: "list", title: "Operation breakdown", desc: "Sections, targets, manpower, machine summary and cost for each style." },
      { icon: "wrench", title: "Thread consumption and cost", desc: "Per operation and per thread colour, with wastage, tubes, boxes and cost per garment." },
      { icon: "calendar", title: "Line loading and scheduling", desc: "Orders placed on production lines with start and end dates." },
      { icon: "gauge", title: "Capacity planning", desc: "Monthly load per factory and per buyer, against real manpower and holidays." },
      { icon: "boxes", title: "Materials tracking", desc: "Required, received and short or excess for each order." },
      { icon: "lock", title: "Multi-tenant access control", desc: "Every factory is isolated, and each user is granted modules one by one." },
      { icon: "file", title: "Reports and exports", desc: "PDF and Excel outputs, plus a written reference for every formula." },
    ],
    architecture: [
      { label: "Browser", icon: "globe", items: ["OptiSMV engineering screens", "OptiPlan planning screens", "Factory admin screens", "Super admin screens"] },
      { label: "Next.js app: middleware + 113 API route handlers", icon: "server", items: ["Request path and method headers", "Module registry (13 modules)", "NextAuth sessions", "Zod validation"] },
      { label: "Feature modules", icon: "cog", items: ["Method analysis", "Operation breakdown", "Thread consumption", "Styles and masters", "Orders", "Capacity", "Factories and lines"] },
      { label: "Data and services", icon: "db", items: ["MySQL via Prisma (38 models)", "Tenant column on every data row", "Configurable file storage (local or S3)", "Excel and PDF generation"] },
    ],
    security: [
      { title: "Tenant isolation", desc: "Every data row belongs to a factory, not to a person. Users from one factory can never read or change another factory's styles, orders or masters, and deleting a user never deletes the factory's work." },
      { title: "Deny-by-default module access", desc: "A user starts with nothing. Each module is granted as read or manage. With no grant, the module is hidden and its API returns 403. A read grant allows only GET and HEAD, so every change is blocked." },
      { title: "One registry, enforced on server and client", desc: "The list of modules lives in one file that both the server (enforcement) and the navigation (hiding links) read, so the two cannot disagree." },
      { title: "Super admin switching", desc: "The platform owner works inside a factory through an explicit, visible switch, and bypasses module checks only as a super admin." },
      { title: "Credentials and input", desc: "Passwords are hashed with bcrypt, a forgot-password flow is implemented, and inputs are validated with Zod." },
    ],
    challenges: [
      { title: "From one workspace per user to one factory per tenant", desc: "The first design gave each user their own isolated workspace. That was replaced with a tenant model so everyone in a factory shares the same data, and the isolation machinery was reused instead of rewritten." },
      { title: "Getting the maths right and keeping it right", desc: "A calculation audit found that theoretical manpower was zero for every operation except the first, because each row read the wrong target. It was fixed, and every formula is now documented in one reference file." },
      { title: "Keeping read-only users really read-only", desc: "A screen often needs data from another module for its dropdowns. Each module declares which reads it needs, and the admin screen ticks those automatically, visibly, so permissions stay honest." },
    ],
    links: [],
    privateNote: "Built for a client and not publicly accessible. The source code is private, so this page explains the design instead.",
  },
];

export const caseStudies: CaseStudy[] = [...agentCaseStudies, ...inviteFlowCaseStudies, ...baseCaseStudies, ...moreCaseStudies];

export const getCaseStudy = (slug: string) => caseStudies.find((c) => c.slug === slug);
