import type { CaseStudy } from "./caseStudies";

export const moreCaseStudies: CaseStudy[] = [
  // ------------------------------------------------------------ Society
  {
    slug: "society-management",
    name: "Society Management System",
    tagline: "A member portal and an admin panel for a co-operative premises society: maintenance billing, online payments, fines, accounts, reports and documents.",
    kind: "Production app (client)",
    role: "Solo developer: design, backend, frontend, database and deployment",
    status: "Live in production",
    stack: ["PHP", "MariaDB / MySQL", "Medoo", "Tailwind CSS", "Razorpay", "Dompdf", "Brevo email", "PWA"],
    stats: [
      { v: "2", l: "Portals (member and admin)" },
      { v: "21", l: "Database tables" },
      { v: "13", l: "Built-in reports" },
      { v: "41", l: "Commits" },
    ],
    problem: [
      "A co-operative society has to collect monthly maintenance from every unit, add late fines, issue penalties, record every rupee of income and expense, keep the committee's records, run AGM attendance and keep members informed. On paper, Excel and WhatsApp, members never quite know what they owe, payments are chased by hand, and the committee cannot see the real collection position.",
      "This system gives every unit owner a login to see their own bills and pay online, and gives the society office an admin panel that generates bills, records payments, keeps the accounts and produces the reports the committee needs.",
    ],
    audience: "The society's office and committee (admin panel) and the unit owners (one login per unit).",
    roles: [
      { name: "Admin", tag: "Society office", icon: "usercog", can: ["Generates a financial year of monthly bills and sets rates per area", "Records offline payments with proof, and issues fines with photo evidence", "Manages income, expenses and the ledger", "Sends bills, reminders and receipts by email", "Handles property transfers, AGM attendance, notices and rules", "Uploads society documents and views 13 reports"] },
      { name: "Member", tag: "Unit owner", icon: "users", can: ["Activates their account with an emailed one-time code", "Sees their own bills and dues, including late fines", "Pays maintenance and fines online", "Downloads bills and receipts as PDF", "Reads the notice board, rules, work planning and committee list"] },
    ],
    flows: [
      {
        title: "Maintenance billing: from a bill to a receipt",
        intro: "How a month's maintenance travels from the admin panel to the ledger.",
        steps: [
          { actor: "Admin", icon: "calendar", title: "Generate the year's bills", desc: "For every unit, the system creates a bill for each month of the financial year. The amount comes from the rate set for that unit's area. Bills that already exist are not duplicated." },
          { actor: "Member", icon: "eye", title: "See the dues", desc: "The member logs in and sees each bill, with any late fine added, plus any unpaid fines." },
          { actor: "Member", icon: "check", title: "Pay online", desc: "The server creates a Razorpay order for the bill amount plus late fine. After payment, the payment signature is checked before the bill is marked paid." },
          { actor: "Admin", icon: "upload", title: "Or record an offline payment", desc: "For cash and cheque, the admin marks the bill paid with the date, mode, remarks and a proof file." },
          { actor: "System", icon: "sheet", title: "Write the ledger entry", desc: "Every payment creates a credit entry in the society's accounts, and payment-gateway charges are booked as an expense automatically." },
          { actor: "Member", icon: "file", title: "Download the receipt", desc: "A PDF bill or receipt is available to the member, and the admin can also email it." },
        ],
      },
      {
        title: "Fines and penalties",
        intro: "A fine is issued with evidence and paid in order.",
        steps: [
          { actor: "Admin", icon: "camera", title: "Issue a fine with a photo", desc: "The admin picks the member, the reason and the amount, and must attach a photo as evidence." },
          { actor: "Member", icon: "eye", title: "View and pay", desc: "The member sees the fine and pays it online. If they have several, they must pay the oldest first." },
          { actor: "System", icon: "sheet", title: "Book to the ledger", desc: "The paid fine is recorded as a credit and appears in the penalty reports." },
        ],
      },
      {
        title: "Account activation and property transfer",
        intro: "Two flows that protect the integrity of member data.",
        steps: [
          { actor: "Member", icon: "key", title: "Activate with a code", desc: "The member enters their unit number. A one-time code goes to the email registered for that unit, and they set their own password." },
          { actor: "Admin", icon: "building", title: "Record a property transfer", desc: "When a unit is sold, the admin records seller, buyer and donation. The unit's owner details are replaced with the buyer's, the sale is kept in a history table, and the donation is booked as income." },
        ],
      },
    ],
    states: [
      {
        title: "Life of a maintenance bill",
        intro: "Each monthly bill moves through these states.",
        states: [
          { name: "GENERATED", note: "Created for the year" },
          { name: "DUE", note: "Late fine accrues" },
          { name: "PAID", note: "Online or offline" },
          { name: "RECEIPT", note: "PDF issued" },
        ],
      },
    ],
    rules: [
      {
        title: "How the accounts ledger works",
        intro: "Every money movement writes one entry to a single accounts table with a running balance, so the reports always agree.",
        rows: [
          { when: "Maintenance bill paid", then: "CREDIT" },
          { when: "Fine paid", then: "CREDIT" },
          { when: "Other income (for example a property transfer donation)", then: "CREDIT" },
          { when: "Expense, including payment-gateway charges", then: "DEBIT" },
        ],
      },
    ],
    features: [
      { icon: "calendar", title: "Annual bill generation", desc: "A full financial year of bills for every unit in one action, driven by an area-wise rate table." },
      { icon: "check", title: "Online payments", desc: "Razorpay checkout for maintenance and fines, with payment signature verification." },
      { icon: "sheet", title: "Accounts and ledger", desc: "Income, expenses and a running ledger with fixed expense categories." },
      { icon: "chart", title: "13 reports", desc: "Paid and unpaid maintenance, pending dues, expenses by category, collection against expense, late-fee income, penalties, gateway charges, fixed deposits, unit sales and more." },
      { icon: "file", title: "e-Documents", desc: "Bank statements, bills, quotations, fixed-deposit records and society reports, kept in one place." },
      { icon: "mail", title: "Email notifications", desc: "Bills, reminders, receipts and activation codes sent through the Brevo email API." },
      { icon: "bell", title: "Community tools", desc: "Notice board, society rules, work planning, AGM attendance, committee directory and a login pop-up for announcements." },
      { icon: "phone", title: "Installable web app", desc: "A web app manifest and service worker so members can add it to their phone." },
    ],
    architecture: [
      { label: "Browser", icon: "globe", items: ["Member portal", "Admin panel", "Installable web app"] },
      { label: "PHP application", icon: "server", items: ["Page-per-route PHP", "JSON API endpoints", "Separate member and admin sessions"] },
      { label: "Business logic", icon: "cog", items: ["Bill generation", "Late fine calculation", "Ledger entries", "PDF generation", "Email sending"] },
      { label: "Data and services", icon: "db", items: ["MariaDB (21 tables) through Medoo", "Razorpay", "Brevo email API", "Dompdf", "Uploaded proofs and documents"] },
    ],
    security: [
      { title: "Separate member and admin portals", desc: "Members and admins sign in through different pages with different sessions, and the admin panel is a separate area of the app." },
      { title: "Hashed passwords", desc: "Passwords are stored as bcrypt hashes and checked with PHP's password verification." },
      { title: "Emailed activation code", desc: "An account only becomes usable once its owner proves control of the registered email." },
      { title: "Verified payments", desc: "Razorpay payment signatures are checked with HMAC-SHA256 before a payment is accepted." },
      { title: "Parameterised queries", desc: "Database access goes through the Medoo query builder, which binds parameters." },
      { title: "Oldest-fine-first rule", desc: "The server refuses to take payment for a newer fine while an older one is unpaid." },
    ],
    challenges: [
      { title: "Online and offline money in one ledger", desc: "Payments arrive through a gateway, by cash and by cheque with proof. All of them had to land in one ledger, with gateway charges booked as expenses, so the reports agree with the bank." },
      { title: "Keeping history when a unit is sold", desc: "A transfer replaces the owner's details, but the sale, the seller, the buyer and the donation are kept in a separate history table." },
      { title: "A system that kept growing", desc: "It started as a billing portal and grew through 41 commits into accounts, 13 reports, e-documents and community tools, with more than a thousand payment proofs now stored." },
      { title: "Planning a multi-society version", desc: "I wrote a full redesign plan (requirements, architecture, database schema and implementation plan) for turning it into a multi-tenant product that many societies can use." },
    ],
    links: [],
    privateNote: "Built for a client and used in production. The source code is private, so this page explains the design instead.",
  },

  // ------------------------------------------------------------ Billing
  {
    slug: "billing-ledger",
    name: "Billing & Ledger System",
    tagline: "Sales and purchase billing with party ledgers, receipts and outstanding reports for a small trading business.",
    kind: "Client project",
    role: "Solo developer: design, backend, frontend, database and deployment",
    status: "Private client project",
    stack: ["PHP", "MySQL", "Medoo", "Tailwind CSS", "Flowbite", "html2pdf", "WhatsApp share links"],
    stats: [
      { v: "5", l: "Database tables" },
      { v: "2", l: "User roles" },
      { v: "2", l: "Party types (customer, supplier)" },
      { v: "4", l: "Ledger and report views" },
    ],
    problem: [
      "A small trading business has to bill its customers, record what it buys from suppliers, and always know who owes it money and whom it owes. On paper or in a spreadsheet, a wrong total or a forgotten payment quietly makes the books wrong, and customers wait days for a copy of their bill.",
      "This system turns every sale and purchase into a bill with items, calculates the totals on the server so they cannot be wrong, keeps a ledger for every customer and supplier, and lets the owner send a bill to a customer's WhatsApp in a few clicks.",
    ],
    audience: "The business owner and staff who issue bills and record payments. Customers can open a bill through a shared link without logging in.",
    roles: [
      { name: "Admin", tag: "Business owner", icon: "crown", can: ["Everything staff can do", "Deletes bills and payments", "Sees the main dashboard"] },
      { name: "User", tag: "Staff", icon: "users", can: ["Adds and edits parties", "Creates and edits sales and purchase bills", "Records payments", "Views ledgers and reports"] },
      { name: "Customer", tag: "Bill viewer", icon: "eye", can: ["Opens a shared bill link", "No account or login needed", "Link is unique to that bill"] },
    ],
    flows: [
      {
        title: "From a sale to a payment",
        intro: "The daily flow for a customer, and the same flow mirrors for suppliers.",
        steps: [
          { actor: "Staff", icon: "users", title: "Add the party", desc: "A customer or a supplier is saved with contact details, address and an opening balance." },
          { actor: "Staff", icon: "clipboard", title: "Create a bill", desc: "Pick the party, add items with particulars, size, quantity and price, and an optional discount." },
          { actor: "System", icon: "calc", title: "Calculate on the server", desc: "The server recomputes the total from the items and never trusts the figures sent from the browser. It rejects negative amounts or a discount bigger than the bill, and saves the bill and its items in one transaction." },
          { actor: "Staff", icon: "send", title: "Share the bill", desc: "The bill can be printed, saved as a PDF, or sent through a WhatsApp message that carries a link to the bill." },
          { actor: "Customer", icon: "eye", title: "Open the bill", desc: "The customer opens the link and sees the bill, with no login." },
          { actor: "Staff", icon: "check", title: "Record the payment", desc: "Payments are saved with the date, method and remarks, and appear in the party's ledger and in the outstanding report." },
        ],
      },
      {
        title: "Purchases from suppliers",
        intro: "The same engine handles what the business buys.",
        steps: [
          { actor: "Staff", icon: "package", title: "Enter a purchase", desc: "A purchase entry for a supplier is created like a sales bill, with items and totals calculated on the server." },
          { actor: "Staff", icon: "sheet", title: "Track what is owed", desc: "The supplier ledger shows purchases and payments over any date range." },
        ],
      },
    ],
    rules: [
      {
        title: "Bill totals, as the server calculates them",
        intro: "The browser can show a preview, but the saved figures always come from these rules.",
        rows: [
          { when: "Bill total", then: "Sum of (quantity × price) for every item" },
          { when: "Amount payable", then: "Bill total − discount" },
          { when: "Discount larger than the bill", then: "Rejected" },
          { when: "Negative quantity or price", then: "Rejected" },
        ],
      },
    ],
    features: [
      { icon: "clipboard", title: "Sales and purchase bills", desc: "Bills with itemised lines, discount and notes, saved atomically." },
      { icon: "sheet", title: "Customer and supplier ledgers", desc: "A ledger per party with date filters, and a combined ledger report." },
      { icon: "chart", title: "Outstanding report", desc: "A single view of who owes what." },
      { icon: "send", title: "WhatsApp sharing", desc: "One click opens a ready-made message with the bill link for the customer." },
      { icon: "file", title: "Print and PDF", desc: "Bills and receipts can be printed or saved as PDF from the browser." },
      { icon: "lock", title: "Admin-only deletion", desc: "Only the admin can delete. Staff can still correct mistakes by editing, and removing an item from an existing bill asks for confirmation first." },
      { icon: "key", title: "Unique bill links", desc: "Every bill gets a random UUID, so a customer can only open the bill they were sent." },
    ],
    architecture: [
      { label: "Browser", icon: "globe", items: ["Dashboard", "Bills and receipts", "Ledgers and reports", "Shared bill page"] },
      { label: "PHP application", icon: "server", items: ["JSON API actions", "Session login with roles"] },
      { label: "Business logic", icon: "cog", items: ["Server-side total calculation", "Atomic saves", "Bill numbering"] },
      { label: "Data", icon: "db", items: ["MySQL through Medoo", "Tables: parties, bills, bill items, payments, users"] },
    ],
    security: [
      { title: "Server-side calculation", desc: "Totals are recalculated on the server from the items. A tampered request cannot change what a bill adds up to." },
      { title: "Atomic saves", desc: "A bill and its items are saved in one transaction, so a failure never leaves a half-saved bill." },
      { title: "Role-based access", desc: "Admin and staff roles, with deletion limited to the admin." },
      { title: "Hashed passwords and sessions", desc: "Users sign in with a username and a hashed password, and each request runs inside a session." },
      { title: "Unguessable share links", desc: "Public bill pages are addressed by UUID, not by a counting number." },
    ],
    challenges: [
      { title: "Totals that drifted", desc: "Totals calculated in the browser could go wrong when items were edited or removed. I moved the calculation to the server, made saves atomic, and made item removal recalculate the bill." },
      { title: "Fixing mistakes without losing records", desc: "Staff need to correct bills, but deletion is risky. Edits are open to everyone, deletion is limited to the admin, and removing items asks for confirmation." },
      { title: "Sharing without accounts", desc: "Customers do not want to log in to see a bill. A unique link per bill solves it without exposing other bills." },
    ],
    links: [],
    privateNote: "Built for a client. The source code is private, so this page explains the design instead.",
  },

  // ------------------------------------------------------------ Referral e-commerce
  {
    slug: "referral-ecommerce",
    name: "Referral-based E-commerce Platforms",
    tagline: "Online shopping platforms where members earn commission when the people they refer buy: products, orders, delivery, wallets, KYC and payouts.",
    kind: "Client projects",
    role: "Solo developer: design, backend, frontend, database and deployment",
    status: "Built for several brands: Wearnearn, Richway Online Shopping, My Brahmand",
    stack: ["Next.js", "Node.js / Express", "Prisma", "MySQL", "NextAuth", "Razorpay", "Tailwind CSS", "Chart.js"],
    stats: [
      { v: "4", l: "Role-based dashboards" },
      { v: "31", l: "Database models (My Brahmand)" },
      { v: "5", l: "Referral levels tracked" },
      { v: "84", l: "Commits (My Brahmand)" },
    ],
    problem: [
      "These businesses sell products online and grow by referral: a member invites others, and earns a share of what those people buy. That only works if the platform handles three hard things correctly: a normal shop (catalogue, cart, payment, delivery), a referral network that remembers who brought whom, and a money layer that splits each sale into price, tax, gateway fee and commission without a rupee going missing.",
      "My Brahmand is the full version of this: physical and digital products, a Razorpay checkout, delivery with proof, commission recorded level by level, and monthly earnings with deductions. Other brands are variants of the same idea: Richway is a binary-network income platform with a wallet, KYC checks and withdrawals.",
    ],
    audience: "The company running the platform, the members who shop and refer others, the delivery staff, and the manufacturers who supply products.",
    roles: [
      { name: "Member", tag: "Shopper and referrer", icon: "users", can: ["Registers under a sponsor and verifies by email", "Shops, pays and tracks orders", "Sees their team by level, earnings and wallet", "Submits KYC, meets support and watches training content"] },
      { name: "Admin", tag: "Operations", icon: "usercog", can: ["Manages products, orders and users", "Assigns orders for delivery", "Runs winners and rewards"] },
      { name: "Super admin", tag: "Owner", icon: "crown", can: ["Approves or rejects KYC", "Manages manufacturers, settings and support", "Sees feedback and every user"] },
      { name: "Delivery person", tag: "Last mile", icon: "truck", can: ["Sees assigned orders", "Confirms delivery with a code from the customer", "Sees the order's commission summary"] },
    ],
    flows: [
      {
        title: "A purchase, from cart to commission",
        intro: "What happens when a member buys a product.",
        steps: [
          { actor: "Member", icon: "users", title: "Join under a sponsor", desc: "Registration records who referred the member, and a downline table keeps every ancestor and their level, so the team can be read by level quickly." },
          { actor: "Member", icon: "package", title: "Shop and check out", desc: "Products are physical or digital, with categories, images and stock. Delivery is limited to allowed pin codes. The server creates a Razorpay order at checkout." },
          { actor: "System", icon: "calc", title: "Split the sale", desc: "Each order item stores its full price breakdown: selling price, discount, GST, gateway fee, making cost, final MRP and delivery. The commission is a percentage of the item's selling price." },
          { actor: "System", icon: "sheet", title: "Book the money", desc: "Inside one database transaction the order is saved, GST is recorded as a government charge, the gateway fee is booked as a company expense, and the commission is distributed up the sponsor chain." },
          { actor: "System", icon: "users", title: "Log commission by level", desc: "Each payout is recorded in a commission log with the level and the amount, so every rupee can be traced back to an order." },
          { actor: "Delivery person", icon: "truck", title: "Deliver with a code", desc: "The delivery person triggers a 6-digit code that expires in 10 minutes. The customer gives it at the door, and the order is marked delivered." },
        ],
      },
      {
        title: "Earnings, KYC and payouts",
        intro: "How a member's earnings turn into money.",
        steps: [
          { actor: "System", icon: "calendar", title: "Monthly earnings", desc: "Earnings are summarised per member per month with admin charges and TDS deducted, giving a net amount and a status." },
          { actor: "Member", icon: "key", title: "Complete KYC", desc: "The member uploads documents. A super admin reviews and approves or rejects them." },
          { actor: "Admin", icon: "check", title: "Pay out", desc: "Payouts are made only after KYC is verified, and the wallet and company accounts are updated." },
        ],
      },
    ],
    states: [
      {
        title: "Order life cycle",
        intro: "Orders move through a small number of states.",
        states: [
          { name: "PENDING", note: "Order placed" },
          { name: "PROCESSING", note: "Being prepared" },
          { name: "DELIVERED", note: "Confirmed with code" },
        ],
      },
    ],
    rules: [
      {
        title: "Where the money of a sale goes",
        intro: "Each order is split into separate records so the accounts always reconcile.",
        rows: [
          { when: "GST on the order", then: "Government charge record" },
          { when: "Payment-gateway fee", then: "Company expense" },
          { when: "Commission on the order", then: "Distributed up the sponsor chain, logged per level" },
          { when: "Monthly earnings", then: "Net of admin charge and TDS" },
        ],
      },
    ],
    features: [
      { icon: "package", title: "Full shop", desc: "Catalogue with categories, images, stock, cart, saved addresses and pin-code restricted delivery." },
      { icon: "users", title: "Referral network", desc: "Sponsor tree with the level of every downline, and a paginated team view by level." },
      { icon: "calc", title: "Commission engine", desc: "Commission calculated per order and logged per level, inside the order transaction." },
      { icon: "truck", title: "Delivery workflow", desc: "Delivery staff, assigned orders and a one-time delivery code." },
      { icon: "sheet", title: "Wallet and accounts", desc: "Member wallets, company income and expenses, GST and TDS records." },
      { icon: "shield", title: "KYC", desc: "Document upload and review before any payout." },
      { icon: "chart", title: "Dashboards", desc: "Separate dashboards for members, admins, super admins and delivery staff, with charts." },
      { icon: "layers", title: "Brand variants", desc: "Richway is a binary-network variant with left and right legs, up to 20 levels, a ledger, withdrawals and reward payouts." },
    ],
    architecture: [
      { label: "Browser", icon: "globe", items: ["Public shop", "Member dashboard", "Admin and super admin dashboards", "Delivery dashboard"] },
      { label: "Application", icon: "server", items: ["Next.js app", "Express API with role middleware", "NextAuth and JWT sessions"] },
      { label: "Business logic", icon: "cog", items: ["Order pricing", "Commission distribution", "Delivery OTP", "Monthly earnings", "KYC review"] },
      { label: "Data and services", icon: "db", items: ["MySQL through Prisma (31 models)", "Razorpay", "File uploads", "Email OTP"] },
    ],
    security: [
      { title: "Role-based dashboards", desc: "Members, admins, super admins and delivery staff each see only their own area, and the API checks the role on every request." },
      { title: "Hashed passwords", desc: "Passwords are hashed with bcrypt and accounts are verified by email." },
      { title: "KYC before payout", desc: "No payout is processed until the member's documents are approved." },
      { title: "Server-side payment orders", desc: "Razorpay orders are created on the server, so the amount comes from the server and not the browser." },
      { title: "Transactional accounting", desc: "Orders, tax records, fees and commissions are written together, so a failure cannot leave half an order." },
    ],
    challenges: [
      { title: "Splitting one payment correctly", desc: "A single purchase has to produce a tax record, a fee, a commission chain and an order, and either all of it is saved or none of it is. I put the whole thing in one database transaction." },
      { title: "Reading a deep team quickly", desc: "Walking a referral tree on every page is slow. A downline table stores each ancestor with its level, so a member's team at any level is one paged query." },
      { title: "Several brands, one idea", desc: "Different businesses wanted the same core with different rules, from a shop with five referral levels to a binary tree with twenty. Reusing the structure made each new brand faster." },
    ],
    links: [],
    privateNote: "Built for clients. The source code is private, so this page explains the design instead.",
  },

  // ------------------------------------------------------------ Fraud detector
  {
    slug: "bank-fraud-detector",
    name: "Bank Fraud Detector",
    tagline: "A rule-based fraud detection system that scores every transaction, blocks or flags the risky ones, and asks the account holder to confirm or deny by email.",
    kind: "Client project",
    role: "Solo developer: design, backend, frontend, database and deployment",
    status: "Private client project, demonstrated with sample accounts",
    stack: ["Python 3", "Flask", "SQLAlchemy", "SQLite", "Flask-Login", "Flask-WTF", "Tailwind CSS", "Chart.js", "Brevo email API", "ip-api"],
    stats: [
      { v: "6", l: "Fraud rules" },
      { v: "3", l: "Risk levels" },
      { v: "4", l: "Data models" },
      { v: "~2.3k", l: "Lines of Python" },
    ],
    problem: [
      "A bank has to decide, in the moment a transaction happens, whether it looks like fraud. If it blocks too much, honest customers are locked out. If it blocks too little, money is lost. It also needs a way for the customer to say \"that was me\" or \"that was not me\", and a way for staff to freeze accounts and handle fraud complaints.",
      "This system scores each transaction against six rules, turns the score into a risk level, approves, flags or blocks the transaction, emails the account holder when a transaction is blocked, and gives staff a dashboard to freeze accounts and work through complaints.",
    ],
    audience: "Customers (who test transactions, report fraud and confirm or deny alerts) and the bank's fraud team (the admin dashboard).",
    roles: [
      { name: "Customer", tag: "Public user", icon: "users", can: ["Tests a transaction and sees the risk result", "Reports a fraud complaint", "Sees fraud statistics", "Confirms or denies a blocked transaction from an email link"] },
      { name: "Admin", tag: "Fraud team", icon: "usercog", can: ["Sees the dashboard with key metrics and charts", "Adds, edits, freezes, unfreezes and deletes customers", "Reviews complaints, updates status and adds remarks", "Reviews which blocked transactions customers confirmed or denied"] },
    ],
    flows: [
      {
        title: "Analysing one transaction",
        intro: "What happens between a customer entering an amount and seeing a result.",
        steps: [
          { actor: "Customer", icon: "clipboard", title: "Submit a transaction", desc: "Enter the account number, amount and transaction type." },
          { actor: "System", icon: "lock", title: "Check the account", desc: "If the account is frozen, the transaction stops immediately and the customer is told." },
          { actor: "System", icon: "map", title: "Locate the request", desc: "The caller's IP address is looked up and the location is compared with the customer's registered location." },
          { actor: "System", icon: "calc", title: "Score it", desc: "Six rules each add points to a risk score, shown below." },
          { actor: "System", icon: "shield", title: "Decide", desc: "A low score is approved. A medium score is allowed but flagged. A high score is blocked, so the money is not moved." },
          { actor: "System", icon: "mail", title: "Alert the account holder", desc: "For a blocked transaction, a unique one-time token is stored and an email with Yes and No links is sent to the customer." },
          { actor: "Customer", icon: "check", title: "Confirm or deny", desc: "The customer clicks a link. Each link works once and the answer is recorded for the fraud team to review." },
        ],
      },
      {
        title: "Reporting fraud that already happened",
        intro: "For fraud that was not caught in time.",
        steps: [
          { actor: "Customer", icon: "file", title: "Submit a complaint", desc: "Account, bank, balance, money lost, transaction type and a description." },
          { actor: "Admin", icon: "eye", title: "Review", desc: "The admin opens the complaint, changes its status, adds remarks and records who handled it." },
          { actor: "Admin", icon: "ban", title: "Freeze if needed", desc: "The related account can be frozen straight from the complaint." },
        ],
      },
    ],
    states: [
      {
        title: "Risk level and outcome",
        intro: "The total score decides what happens to the transaction.",
        states: [
          { name: "LOW (0)", note: "Approved" },
          { name: "MEDIUM (1–2)", note: "Allowed, flagged" },
          { name: "HIGH (3+)", note: "Blocked, customer emailed" },
        ],
      },
    ],
    rules: [
      {
        title: "The six fraud rules and their points",
        intro: "Every rule that applies adds its points, and the total is the risk score.",
        rows: [
          { when: "Amount is more than the balance", then: "+3" },
          { when: "Amount is more than 70% of the balance", then: "+2" },
          { when: "Customer is over 60 and the amount is over half the balance", then: "+2" },
          { when: "The IP location does not match the customer's location", then: "+2" },
          { when: "Daily transaction limit exceeded", then: "+1" },
          { when: "High-risk transaction type", then: "+1" },
        ],
      },
    ],
    features: [
      { icon: "gauge", title: "Explainable scoring", desc: "Each decision shows which rules fired, not just a verdict." },
      { icon: "map", title: "IP location check", desc: "The request's location is compared with the customer's registered location." },
      { icon: "mail", title: "Email confirmation", desc: "Single-use links let the account holder confirm or deny a blocked transaction." },
      { icon: "ban", title: "Account freezing", desc: "Frozen accounts are stopped before any scoring happens." },
      { icon: "chart", title: "Statistics", desc: "Transactions, fraud count, money saved and lost, risk distribution and daily trends." },
      { icon: "file", title: "Complaint handling", desc: "A queue with status filters, remarks and handler tracking." },
    ],
    architecture: [
      { label: "Browser", icon: "globe", items: ["Fraud analysis page", "Complaint form", "Statistics", "Admin dashboard"] },
      { label: "Flask application", icon: "server", items: ["Public, auth and admin blueprints", "Flask-Login sessions", "Form validation with CSRF"] },
      { label: "Services", icon: "cog", items: ["Fraud engine", "IP geolocation", "Email service"] },
      { label: "Data", icon: "db", items: ["SQLite through SQLAlchemy", "Customers, transactions, complaints, admins"] },
    ],
    security: [
      { title: "Admin authentication", desc: "Admin pages require a login through Flask-Login, with bcrypt-hashed passwords." },
      { title: "CSRF protection", desc: "Forms are protected with Flask-WTF tokens." },
      { title: "Single-use confirmation links", desc: "Each alert email carries a unique token that can only be answered once." },
      { title: "Fail early on frozen accounts", desc: "A frozen account is checked first, before any other logic runs." },
    ],
    challenges: [
      { title: "A rule engine that can be explained", desc: "Each rule is a small method that adds points and records a reason, so the result always shows why a transaction was flagged." },
      { title: "Counting the money correctly", desc: "A blocked transaction leaves the balance unchanged and counts as money saved, while an allowed one changes the balance. Getting before and after balances right in every case took careful testing." },
      { title: "Involving the account holder", desc: "A rule-based system will sometimes be wrong. The email confirmation lets the real customer settle it, and the fraud team can see the answer." },
    ],
    links: [],
    privateNote: "Built for a client. The source code is private, so this page explains the design instead.",
  },
];
