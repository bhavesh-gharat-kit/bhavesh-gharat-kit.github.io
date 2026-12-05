import type { CaseStudy } from "./caseStudies";

// In development: this page describes the design, not shipped results.
export const agentCaseStudies: CaseStudy[] = [
  {
    slug: "security-log-triage-agent",
    name: "Security Log Triage Agent",
    tagline: "A LangGraph agent that runs on a Linux server, reads its logs, spots suspicious activity and resource spikes, and emails the right person, with weekly or monthly summaries.",
    kind: "Personal project",
    role: "Solo developer: design, backend and deployment",
    status: "In development",
    inDevelopment: true,
    stack: ["Python", "LangGraph", "LangChain", "Pydantic", "LLM API", "Email delivery", "Linux"],
    stats: [
      { v: "90%", l: "CPU and RAM alert threshold" },
      { v: "3", l: "Email types: alert, resource, summary" },
      { v: "2", l: "Summary schedules: weekly or monthly" },
      { v: "LangGraph", l: "Agent framework" },
    ],
    problem: [
      "I set up and run more than ten Linux servers. When the React2Shell attack hit five of them, I only found out because the live projects went down, and then I spent hours reading processes, services and logs by hand. The evidence was on the servers, but nobody was reading it. People do not read logs all day, and a plain CPU alarm cannot tell a harmless spike from a real intrusion.",
      "This agent watches a server for me. It reads the logs, decides which events matter, explains them in plain language and emails the owner. It also warns when CPU or RAM passes 90%, and sends a weekly or monthly summary, so the owner gets readable warnings without reading raw logs.",
    ],
    audience: "Developers and small teams who run their own Linux servers and want early, readable warnings without setting up a full monitoring platform.",
    roles: [
      { name: "Server owner", tag: "Configures and decides", icon: "usercog", can: ["Sets the email recipients, the thresholds and the summary schedule", "Receives alerts and summaries", "Decides what action to take"] },
      { name: "The agent", tag: "Runs on the server", icon: "cog", can: ["Reads logs and system metrics on a schedule", "Classifies what it finds and explains it", "Sends the emails and remembers past events"] },
    ],
    flows: [
      {
        title: "Watching for suspicious activity",
        intro: "How a batch of log lines becomes either nothing, a recorded note or an email.",
        steps: [
          { actor: "Agent", icon: "list", title: "Collect new log lines", desc: "Read only the entries added since the last run from the server's logs, such as authentication, web server and firewall logs." },
          { actor: "Agent", icon: "search", title: "Filter the noise", desc: "A rule-based pre-filter keeps only potentially relevant lines, so the model sees a small, focused batch and not the whole log." },
          { actor: "Agent", icon: "cog", title: "Triage with the model", desc: "The language model groups related lines and classifies each group as normal, suspicious or critical, with a short reason. The answer comes back as structured output validated with Pydantic." },
          { actor: "Agent", icon: "shield", title: "Decide", desc: "A conditional step in the graph chooses what to do: ignore it, record it, or alert the owner." },
          { actor: "Agent", icon: "mail", title: "Send the email", desc: "The alert goes to the configured address and explains what happened, why it matters, the evidence lines and a suggested next step." },
          { actor: "Agent", icon: "db", title: "Remember", desc: "The event is stored so repeat alerts can be grouped and so the summary reports can include it." },
        ],
      },
      {
        title: "Resource alerts",
        intro: "A separate, simpler path for CPU and memory.",
        steps: [
          { actor: "Agent", icon: "gauge", title: "Sample CPU and RAM", desc: "Check usage on a regular interval." },
          { actor: "Agent", icon: "check", title: "Compare with the threshold", desc: "If either goes above 90%, an alert is raised." },
          { actor: "Agent", icon: "search", title: "Add context", desc: "Include which processes are using the most, so the email says what is wrong and not just that something is." },
          { actor: "Agent", icon: "mail", title: "Email the owner", desc: "One alert per incident, not one per check." },
        ],
      },
      {
        title: "Weekly and monthly summaries",
        intro: "A regular report so the owner sees the trend and not only the emergencies.",
        steps: [
          { actor: "Scheduler", icon: "calendar", title: "Trigger on the schedule", desc: "Weekly or monthly, as configured." },
          { actor: "Agent", icon: "db", title: "Gather the period", desc: "Collect the stored events and resource readings for the period." },
          { actor: "Agent", icon: "cog", title: "Write the summary", desc: "The model produces a short report: the main events, any trend and anything that needs attention." },
          { actor: "Agent", icon: "mail", title: "Send the report", desc: "Email it to the configured recipients." },
        ],
      },
    ],
    states: [
      {
        title: "The agent graph (LangGraph)",
        intro: "Each stage is a node in a LangGraph workflow, and the decision is a conditional edge.",
        states: [
          { name: "COLLECT", note: "Read new data" },
          { name: "FILTER", note: "Drop the noise" },
          { name: "TRIAGE", note: "Model classifies" },
          { name: "DECIDE", note: "Ignore, record or alert" },
          { name: "NOTIFY", note: "Send the email" },
          { name: "RECORD", note: "Store the event" },
        ],
        extra: "If there is nothing to report, the graph skips NOTIFY and goes straight to RECORD.",
      },
    ],
    rules: [
      {
        title: "Alert rules (all configurable)",
        intro: "What triggers an email, and what does not.",
        rows: [
          { when: "CPU above 90%", then: "Email alert" },
          { when: "RAM above 90%", then: "Email alert" },
          { when: "Suspicious or critical activity found in the logs", then: "Email alert with explanation" },
          { when: "Weekly or monthly schedule reached", then: "Summary email" },
          { when: "Nothing unusual", then: "No email, event recorded" },
        ],
      },
    ],
    features: [
      { icon: "search", title: "Log analysis with an LLM", desc: "Turns thousands of log lines into a few explained findings." },
      { icon: "gauge", title: "Resource alerts", desc: "CPU and RAM above 90% trigger an email with the top processes." },
      { icon: "calendar", title: "Scheduled summaries", desc: "Weekly or monthly reports of what happened on the server." },
      { icon: "cog", title: "Configurable", desc: "Recipients, thresholds and schedule come from a configuration file." },
      { icon: "list", title: "Structured, explainable output", desc: "Every finding has a severity, a reason and the evidence, validated with Pydantic." },
      { icon: "bell", title: "Noise control", desc: "Related events are grouped so the owner does not get ten emails for one problem." },
      { icon: "server", title: "Runs on the server", desc: "An unattended service on the machine it protects." },
      { icon: "shield", title: "Born from a real incident", desc: "Designed around what I wished I had seen during the React2Shell attack." },
    ],
    architecture: [
      { label: "The server", icon: "server", items: ["System and authentication logs", "Web server logs", "CPU and memory metrics"] },
      { label: "Agent service (Python)", icon: "cog", items: ["LangGraph workflow", "Scheduler", "Configuration file", "Event store"] },
      { label: "Language model", icon: "cloud", items: ["LLM API (provider configurable)", "Structured output with Pydantic"] },
      { label: "Delivery", icon: "mail", items: ["Email to the configured recipients", "Alerts and summaries"] },
    ],
    security: [
      { title: "Alerts only, no automatic fixes", desc: "The agent never changes the server. It tells a human, and a human decides." },
      { title: "Logs are untrusted input", desc: "An attacker can write text into logs. The model only classifies and describes what it reads, and never follows instructions found inside a log line." },
      { title: "Least privilege", desc: "It runs as a dedicated unprivileged user with read-only access to the logs it needs." },
      { title: "Keep sensitive data out of prompts", desc: "Filtering and masking happen before anything is sent to a model, so passwords, tokens and personal data are not shared." },
      { title: "Secrets outside the code", desc: "The model key and mail credentials come from the environment, never from the source." },
    ],
    challenges: [
      { title: "Real threats against noise", desc: "A server produces endless harmless warnings. Deciding what is worth an email, without missing real attacks, is the core problem." },
      { title: "Cost and privacy", desc: "Sending whole logs to a model is expensive and risky. The pre-filter and local masking exist to keep the model's input small and safe." },
      { title: "Prompt injection through logs", desc: "Because logs can contain attacker-written text, the design treats every line as data and keeps the model away from any action." },
      { title: "Running unattended", desc: "A watcher that crashes is worse than none. I plan to use LangGraph's persistence and recovery, which I have been practising in my learning notebooks." },
    ],
    links: [],
    privateNote: "In development. This page describes the design, and I will update it with the code and results as it is built.",
  },
];
