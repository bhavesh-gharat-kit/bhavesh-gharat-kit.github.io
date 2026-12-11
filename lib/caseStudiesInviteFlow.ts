import type { CaseStudy } from "./caseStudies";

export const inviteFlowCaseStudies: CaseStudy[] = [
  {
    slug: "inviteflow",
    name: "InviteFlow",
    tagline: "Bulk email campaigns and event invitations over plain SMTP: contact import, templates, a throttled send queue, tracking, RSVP with capacity limits, follow-ups and bounce handling.",
    kind: "Personal project",
    role: "Solo developer: design, backend, frontend and database",
    status: "Feature complete, source on GitHub",
    stack: ["Next.js 16", "React 19", "TypeScript", "Prisma", "MySQL / MariaDB", "NextAuth", "Tailwind CSS", "Zod", "Nodemailer", "IMAP", "Docker"],
    stats: [
      { v: "3", l: "Roles: admin, manager, viewer" },
      { v: "27", l: "Database models" },
      { v: "52", l: "API routes" },
      { v: "124", l: "Automated tests" },
    ],
    problem: [
      "Inviting colleges to a hackathon or teams to a cricket tournament means emailing thousands of people, then keeping track of who replied. Done with a script and a spreadsheet, it is easy to send twice after a crash, mail someone who unsubscribed, go over the mail server's hourly limit, or lose count of how many places are left.",
      "InviteFlow puts the whole job in one web app. Import the contacts, write the email once with merge tags, check exactly who will receive it, and let a queue send it at a safe pace. Each invitee gets a private RSVP page, and the system reminds people who have not answered and stops mailing addresses that bounce.",
    ],
    audience: "Organisers who send invitations and announcements from their own domain: hackathons, tournaments, webinars and seminars, or a plain email campaign.",
    roles: [
      { name: "Admin", tag: "Owns the system", icon: "usercog", can: ["Manages users and their roles", "Configures SMTP, send limits and bounce handling from the settings screen", "Reads the audit log", "Everything a manager can do"] },
      { name: "Manager", tag: "Runs campaigns", icon: "send", can: ["Imports contacts and builds lists", "Writes templates and creates events", "Launches, pauses, resumes and cancels campaigns", "Sets up follow-up sequences"] },
      { name: "Viewer", tag: "Read only", icon: "eye", can: ["Sees contacts, templates, campaigns and events", "Sees RSVP responses"] },
      { name: "Invitee", tag: "No login", icon: "mail", can: ["Opens a private link and accepts or declines", "Fills the event's form and uploads a file", "Receives a confirmation with a calendar invite", "Unsubscribes in one click"] },
    ],
    flows: [
      {
        title: "Main flow: from a spreadsheet to a sent campaign",
        intro: "The steps between a CSV of contacts and email arriving in inboxes.",
        steps: [
          { actor: "Manager", icon: "upload", title: "Import contacts", desc: "Upload CSV or XLSX, map the columns and see a dry run first: new, duplicate, already existing, invalid and suppressed rows. A whole import can be undone." },
          { actor: "Manager", icon: "file", title: "Write the template", desc: "Subject, HTML and plain-text bodies with merge tags and fallbacks, previewed against a real contact, with a test send to yourself." },
          { actor: "Manager", icon: "search", title: "Check the preview", desc: "The only route to a send. It shows the final recipient count, who was dropped and why, a fully rendered sample and the estimated finish time." },
          { actor: "Manager", icon: "check", title: "Confirm by typing the count", desc: "The recipient count has to be typed in full, and the server checks it again against a freshly resolved audience." },
          { actor: "Worker", icon: "send", title: "Send at a safe pace", desc: "A dispatcher claims a batch, re-checks suppression, renders each email just before sending and respects the delay, hourly and daily caps and quiet hours." },
          { actor: "Manager", icon: "chart", title: "Watch and report", desc: "Live progress with pause, resume and cancel, then opens, clicks, unsubscribes and bounces, exportable to XLSX and CSV." },
        ],
      },
      {
        title: "RSVP and follow-ups",
        intro: "What turns a mailer into an invitation platform.",
        steps: [
          { actor: "Invitee", icon: "key", title: "Open the private link", desc: "Every invitation has its own random token. The page needs no login and no JavaScript." },
          { actor: "Invitee", icon: "clipboard", title: "Answer the form", desc: "Accept or decline and fill the fields defined for that event. The server validates against the same definition that draws the form." },
          { actor: "System", icon: "users", title: "Enforce capacity", desc: "The place is taken inside a transaction that locks the event, so two people cannot both get the last one. Extra people are waitlisted." },
          { actor: "System", icon: "calendar", title: "Follow up", desc: "Sequences remind people who have not opened, clicked or responded, and stop on unsubscribe, bounce or reply to the event." },
        ],
      },
    ],
    states: [
      {
        title: "Life of one queued email",
        intro: "Each recipient is a row with its own state, so a crashed or paused send continues where it stopped.",
        states: [
          { name: "PENDING", note: "Waiting in the queue" },
          { name: "CLAIMED", note: "Taken by one runner" },
          { name: "SENT", note: "Accepted by SMTP" },
        ],
        extra: "A message can instead end as failed or skipped. Temporary SMTP errors are retried with exponential backoff, and stale claims are released.",
      },
    ],
    rules: [
      {
        title: "Bounce handling",
        intro: "SMTP gives no webhooks, so the app reads bounce reports from the sending mailbox over IMAP.",
        rows: [
          { when: "The report says the address does not exist", then: "Suppress now" },
          { when: "Full mailbox, rate limit, policy rejection or anything unclear", then: "Count as soft" },
          { when: "Repeated soft bounces within 14 days", then: "Suppress" },
          { when: "Report cannot be tied to a message this app sent", then: "Needs human review" },
          { when: "Out-of-office reply", then: "Not a bounce" },
        ],
      },
    ],
    features: [
      { icon: "users", title: "Contacts and lists", desc: "Filtering, custom fields, deduplication, a suppression list and formula-safe CSV export." },
      { icon: "mail", title: "Templates", desc: "A hand-written merge-tag renderer that escapes HTML by default and supports fallbacks." },
      { icon: "send", title: "Campaigns", desc: "Scheduling, attachments, test mode, live progress and pause or resume." },
      { icon: "eye", title: "Tracking and unsubscribe", desc: "Click and open tracking, per-link stats and one-click unsubscribe headers." },
      { icon: "calendar", title: "Events and RSVP", desc: "Custom response forms, capacity, waitlist, calendar attachments and XLSX export." },
      { icon: "timer", title: "Follow-up sequences", desc: "Conditional reminders that cannot enqueue the same step twice." },
      { icon: "chart", title: "Reports", desc: "Server-rendered SVG charts, with small samples left unrated instead of drawn as strong results." },
      { icon: "cog", title: "Settings in the UI", desc: "SMTP, limits and bounce settings change without a redeploy." },
    ],
    architecture: [
      { label: "Browser", icon: "globe", items: ["Dashboard for the three roles", "Public RSVP and unsubscribe pages"] },
      { label: "Next.js app", icon: "server", items: ["App Router pages", "52 API routes", "Permission checks", "Zod validation"] },
      { label: "Sending", icon: "send", items: ["One dispatcher", "VPS worker or cron endpoint", "SMTP", "IMAP bounce poller"] },
      { label: "Data and storage", icon: "db", items: ["MySQL / MariaDB via Prisma", "Queue held in the database", "Local, S3 or media-host uploads"] },
    ],
    security: [
      { title: "Server-side permissions", desc: "Roles are checked for pages and again in the API routes. Hiding a button is not treated as protection." },
      { title: "Sign-in protection", desc: "bcrypt password hashes, account lockout, the same reply for a wrong password and an unknown email, and a forced change of temporary passwords." },
      { title: "Unguessable public links", desc: "RSVP and unsubscribe tokens are 192 random bits, no link contains an email address, and public writes are rate-limited." },
      { title: "No open redirect", desc: "Click tracking only redirects to a link stored at send time, never to a destination taken from the request." },
      { title: "Forged bounces cannot suppress", desc: "Outgoing Message-IDs are signed with an HMAC, so a stranger mailing a fake bounce cannot remove someone from the list." },
      { title: "Audit trail", desc: "Sign-ins, failures, lockouts and password changes are recorded." },
    ],
    challenges: [
      { title: "Never sending twice", desc: "A unique database constraint per campaign and contact, plus an atomic claim, keeps this true across crashes, retries and two runners at once. The development MariaDB has no SKIP LOCKED, so the claim is a single limited UPDATE." },
      { title: "One engine for two kinds of hosting", desc: "A long campaign cannot run inside one serverless request. The queue lives in MySQL and one function is called by either a VPS worker or a time-limited cron endpoint." },
      { title: "Reading bounces without a mail API", desc: "Providers format bounce reports differently, and a common mail parser drops the part that names the failed address, so that part is parsed by hand and classified cautiously." },
      { title: "Being honest about numbers", desc: "Opens are labelled approximate and delivered means only that no bounce arrived. The reports say so on screen and in the export." },
    ],
    links: [{ label: "Source on GitHub", url: "https://github.com/bhavesh-gharat-kit/inviteflow" }],
  },
];
