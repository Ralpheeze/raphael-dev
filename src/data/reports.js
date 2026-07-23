export const categories = [
  {
    slug: "it-operations",
    label: "IT Operations",
    description: "Endpoint recovery, servicing, and enterprise software deployment.",
  },
  {
    slug: "application-support",
    label: "Application Support",
    description: "Source control administration, dependency management, and platform support.",
  },
  {
    slug: "systems-product",
    label: "Systems & Product Support",
    description: "Network diagnostics and production application support.",
  },
];

export const reports = [
  {
    slug: "windows-endpoint-repair-sop",
    docId: "SOP-WIN-2025-003",
    category: "it-operations",
    title: "Windows Endpoint Operating System Repair Procedure",
    type: "Standard Operating Procedure",
    date: "07 – 09 Nov 2025",
    status: "Resolved",
    priority: "Critical",
    summary:
      "A Windows 10 Pro endpoint (HP laptop, Intel i5 8th Gen) was experiencing repeated Blue Screen crashes, failed servicing operations, and eventual boot failure. This procedure documents the phased diagnosis and repair — preserving user data and applications throughout.",
    symptoms: [
      "Random BSOD — SYSTEM_SERVICE_EXCEPTION, faulting driver FLTMGR.SYS",
      "DISM servicing failures — Error 3017, then 0x800F081F",
      "Subsequent black-screen boot failure",
    ],
    steps: [
      { title: "Initial assessment", detail: "Reviewed BSOD stop codes and recurrence pattern to rule hardware in or out before touching the OS." },
      { title: "System file validation", detail: "Ran sfc /scannow to check Windows protected files for integrity violations." },
      { title: "Component store repair", detail: "Ran DISM /Online /Cleanup-Image /RestoreHealth. First pass returned Error 3017 (pending rollback); second pass returned 0x800F081F (missing source files)." },
      { title: "Recovery planning", detail: "Escalated to offline repair — mounted official Windows installation media and planned an in-place repair that preserves apps, profiles, and files." },
      { title: "Boot failure triage", detail: "When a black-screen boot issue appeared later, evaluated Safe Mode, Startup Repair, and in-place upgrade paths against a documented decision matrix." },
    ],
    rootCause:
      "Corruption in the Windows Component Store (WinSxS) blocked servicing operations, which propagated into kernel-level filesystem driver exceptions (FLTMGR.SYS).",
    outcome:
      "System fully restored via in-place repair with zero data loss. No further BSOD events recorded post-repair. The phased SFC → DISM → offline-repair sequence is now a reusable playbook for future endpoint corruption incidents.",
    tools: ["SFC", "DISM", "Windows Recovery Environment", "Event Viewer", "PowerShell"],
  },
  {
    slug: "office-ltsc-odt-deployment",
    docId: "SIM-ODT-2025-001",
    category: "it-operations",
    title: "Microsoft Office LTSC Deployment via Office Deployment Tool",
    type: "System Implementation Report",
    date: "06 Dec 2025",
    status: "Implemented",
    priority: "High",
    summary:
      "Deployed Microsoft Office LTSC Professional Plus 2019 using Microsoft's Office Deployment Tool (ODT) and an XML configuration file — enterprise Click-to-Run deployment rather than a manual installer — and traced a deployment failure back to underlying OS corruption rather than the Office configuration itself.",
    symptoms: [
      "setup.exe /configure ruth.xml failed immediately with a Bad Image error",
      "Faulting component: CRYPTBASE.dll — Error 0x000012F",
    ],
    steps: [
      { title: "Configuration build", detail: "Authored the XML deployment config — product ID, language, silent display level, EULA acceptance, and update channel." },
      { title: "Deployment attempt", detail: "Executed setup.exe /configure ruth.xml from an elevated prompt. Deployment terminated before Office initialization." },
      { title: "Isolation", detail: "Validated XML syntax, file placement, and administrative permissions — all correct — narrowing the fault to a Windows-level dependency." },
      { title: "Root cause tracing", detail: "Identified that CRYPTBASE.dll, which Click-to-Run depends on for digital signature and trust validation, was corrupted at the OS level." },
      { title: "Remediation plan", detail: "Recommended and sequenced a Windows in-place repair before re-attempting the Office deployment." },
    ],
    rootCause:
      "Windows system libraries responsible for cryptographic trust validation were corrupted, so the Click-to-Run engine could not verify Office's installer before running — an OS problem masquerading as a deployment problem.",
    outcome:
      "Correctly distinguished an application-deployment issue from an operating-system issue, avoiding wasted troubleshooting time on the Office configuration itself. The XML configuration was validated as correct and ready to re-run once the endpoint was repaired.",
    tools: ["Office Deployment Tool", "XML Configuration", "Click-to-Run", "Command Prompt (Admin)"],
  },
  {
    slug: "github-cli-authentication",
    docId: "SCM-GH-2025-004",
    category: "application-support",
    title: "GitHub CLI Authentication & Private Repository Administration",
    type: "System Implementation Report",
    date: "16 – 17 Nov 2025",
    status: "Implemented",
    priority: "Medium",
    summary:
      "Standard HTTPS and Personal Access Token authentication couldn't get past a private organization repository. Migrated the workflow to GitHub CLI's OAuth authentication, which resolved access and left a more secure, more maintainable setup in place.",
    symptoms: [
      "git clone over HTTPS returned 'Repository not found'",
      "Clone with a Personal Access Token returned 403 Forbidden — write access not granted",
    ],
    steps: [
      { title: "Technical assessment", detail: "Confirmed the repository existed, connectivity was fine, and Git itself worked — narrowing the fault to authorization, not connectivity." },
      { title: "Root cause analysis", detail: "Determined the PAT was either insufficiently scoped or superseded by GitHub's OAuth model for organization access." },
      { title: "CLI installation & auth", detail: "Installed GitHub CLI, ran gh auth login with browser-based OAuth, and verified with gh auth status." },
      { title: "Repository access", detail: "Cloned via gh repo clone and verified branch structure and remote configuration." },
      { title: "Environment provisioning", detail: "Ran npm install inside the cloned repo and confirmed the project ran cleanly end to end." },
    ],
    rootCause:
      "The organization repository required GitHub's modern OAuth-based authentication; the legacy PAT/HTTPS approach was not sufficient for organization-level authorization.",
    outcome:
      "Reduced credential exposure (no more tokens embedded in URLs), simplified re-authentication for future sessions, and established a repeatable onboarding pattern for accessing private organizational repositories.",
    tools: ["GitHub CLI", "OAuth 2.0", "Git", "npm"],
  },
  {
    slug: "npm-dependency-management",
    docId: "APP-NPM-2025-005",
    category: "application-support",
    title: "npm Dependency Management & Environment Provisioning",
    type: "Application Support Report",
    date: "17 Nov 2025",
    status: "Implemented",
    priority: "Medium",
    summary:
      "After cloning a React project, restored the full dependency tree via npm and worked through the resulting audit — 796 packages installed, several deprecated packages flagged, and 12 known vulnerabilities across severity levels — deciding what to fix now versus defer.",
    symptoms: [
      "npm audit reported 1 low / 7 moderate / 3 high / 1 critical vulnerability",
      "Deprecated packages flagged across the Babel and ESLint toolchains",
    ],
    steps: [
      { title: "Repository validation", detail: "Confirmed package.json and package-lock.json were present and intact before installing." },
      { title: "Dependency install", detail: "Ran npm install — 796 packages installed, 797 audited, no fatal errors." },
      { title: "Audit review", detail: "Reviewed the vulnerability report by severity rather than running an automatic fix blind." },
      { title: "Deprecation triage", detail: "Checked which deprecated packages were transitive (pulled in by other dependencies) versus direct, and confirmed none blocked the app from running." },
      { title: "Remediation decision", detail: "Deferred npm audit fix until compatibility could be reviewed, to avoid introducing breaking changes." },
    ],
    rootCause:
      "The dependency graph carried legacy transitive packages from upstream libraries — expected drift in any actively developed JavaScript project, not a defect in the project itself.",
    outcome:
      "Delivered a fully operational development environment with a clear, prioritized view of security debt — instead of either ignoring the audit or blindly auto-fixing and risking breakage.",
    tools: ["npm", "Node.js", "package-lock.json", "npm audit"],
  },
  {
    slug: "network-troubleshooting-playbook",
    docId: "NET-PLB-2025-008",
    category: "systems-product",
    title: "Network Troubleshooting Playbook",
    type: "Standard Operating Procedure",
    date: "Jun 2025 (last updated Jan 2026)",
    status: "Operational",
    priority: "Reference",
    summary:
      "A layer-by-layer connectivity diagnostic framework, built from recurring real incidents — console connectivity, repository access, browser access to cloud portals, and general Wi-Fi/DNS issues — consolidated into one repeatable playbook rather than solved as one-off tickets.",
    symptoms: [
      "Recurring pattern across unrelated incidents: connectivity looked fine but a specific service was still unreachable",
    ],
    steps: [
      { title: "Physical & link layer", detail: "Verify adapter, cable/Wi-Fi status, and signal before touching software." },
      { title: "IP configuration", detail: "ipconfig /all — confirm a valid address, gateway, and DNS servers were actually assigned." },
      { title: "Connectivity testing", detail: "Ping localhost → gateway → public IP → hostname, in that order, to isolate exactly which layer is failing." },
      { title: "DNS diagnostics", detail: "nslookup against known-good domains to separate 'internet is down' from 'name resolution is down.'" },
      { title: "Application-layer validation", detail: "Once base connectivity is confirmed, check the specific service — auth state, SSL, browser compatibility — since the failure is often the application, not the network." },
    ],
    rootCause:
      "Most 'network' tickets aren't actually network failures — they're DNS, authentication/session, or application-layer issues that look like connectivity problems until you isolate the layer.",
    outcome:
      "A reusable, ordered framework (physical → IP → DNS → application) that cuts down guesswork and repeated troubleshooting steps across unrelated incident types.",
    tools: ["ipconfig", "ping", "nslookup", "tracert", "Browser DevTools"],
  },
  {
    slug: "bettarest-hbs-support",
    docId: "APP-HBS-2025-007",
    category: "systems-product",
    title: "Bettarest Hotel Booking System — Deployment & Application Support",
    type: "System Implementation & Application Support Report",
    date: "Jul 2025 — Present",
    status: "In Production",
    priority: "High",
    summary:
      "Ongoing deployment validation and production support for HavenHive's customer-facing booking platform — covering release validation, incident investigation, and keeping the booking system's inventory in sync with the internal hotel management system.",
    symptoms: [
      "Recurring support themes: reservation-sync delays, room-availability mismatches, and booking workflow interruptions",
    ],
    steps: [
      { title: "Environment & integration validation", detail: "Confirmed API endpoints, environment variables, and database connectivity before each release." },
      { title: "Customer journey validation", detail: "Walked the full flow — search, hotel discovery, availability, reservation, confirmation — on every deployment." },
      { title: "Incident lifecycle", detail: "Report → reproduce → root cause → fix → regression test → production validation → close, applied consistently across incidents." },
      { title: "Release process", detail: "Requirement → design → build → functional testing → UAT → deployment approval → release → post-release validation." },
      { title: "Operational monitoring", detail: "Tracked booking completion rate, API latency, and reservation-sync accuracy between the booking platform and the management system." },
    ],
    rootCause:
      "As a two-system architecture (customer booking platform + internal management system), most production issues trace back to synchronization timing between the two rather than either system in isolation.",
    outcome:
      "Reservation-sync accuracy and booking completion are tracked as ongoing KPIs rather than assumed; the structured incident and release process has kept production defects low as the platform has grown.",
    tools: ["React", "Next.js", "PostgreSQL", "Supabase", "Redis", "Vercel"],
  },
];

export const getReportBySlug = (slug) => reports.find((r) => r.slug === slug);
export const getReportsByCategory = (slug) => reports.filter((r) => r.category === slug);
