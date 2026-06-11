# PRD — Trustwake MVP

## Product vision
Trustwake makes trust funding operationally visible. It helps estate-planning firms convert signed estate plans into completed asset transfers with task logic, reminders, handoffs, proof collection, and risk dashboards.

## ICP
3-20 attorney estate-planning firms that produce recurring revocable trust volume and rely on paralegals or coordinators for follow-up.

## Jobs to be Done
- When a trust is signed, create a clear asset-by-asset funding plan so clients know exactly what to do.
- When a client stalls, escalate before the file goes cold.
- When an advisor or institution is involved, send the right handoff instructions.
- When a task is complete, collect proof and preserve the audit trail.
- When the managing partner asks "are our trusts funded?", show the truth immediately.

## MVP scope
### Firm onboarding
- Firm profile, attorney users, paralegal users, branding, default reminder cadence.
- Matter import by CSV/manual entry.
- Client portal invite.

### Trust file workspace
- Client profile and signed-date tracking.
- Asset inventory: bank, brokerage, retirement account, real estate, rental property, business interest, life insurance, personal property, other.
- Task plan generator with attorney approval step.
- Statuses: draft, approved, sent, in progress, blocked, proof submitted, complete, waived.

### Task engine
- Asset-specific templates.
- Due dates based on signing date and firm policy.
- Owner assignment: client, paralegal, attorney, advisor, institution.
- Blocked reason taxonomy.
- Escalation rules for stale tasks.

### Client/advisor workflows
- Attorney-branded email reminders.
- Secure proof upload.
- Advisor instruction packets.
- Simple client checklist with percent completion.

### Dashboard
- Active files by risk band.
- Completion rate by firm, attorney, asset type.
- Dormant files needing action.
- Proof submitted but unreviewed.
- Average days to funding completion.

## Non-goals
- Drafting trusts or legal documents.
- Giving legal advice directly to consumers.
- Replacing law firm case-management systems.
- Fully autonomous instructions without attorney approval.

## AI/model strategy
Use AI for extraction, summarization, and draft workflow suggestions only. Required controls:
- every generated task cites source document section or firm template;
- attorney/paralegal approval before external send;
- confidence score and "needs review" flags;
- no legal advice phrasing without firm-approved template;
- deterministic reminders and audit logs.

## Data model
Core entities:
- Firm, User, Role, Client, Matter, TrustPlan, Asset, FundingTask, TaskTemplate, Reminder, ProofArtifact, Advisor, Institution, AuditEvent, RiskScore.

## Success metrics
- 3 paid pilot firms.
- 30 active client files onboarded.
- 70% of assets assigned owner + next action within 7 days.
- 30% reduction in stale files in 30 days.
- 25% reduction in paralegal follow-up time.
- 90% of generated tasks approved with minor edits after template tuning.

## Launch constraints
Security, confidentiality, attorney review, and auditability are P0. A pretty dashboard without defensible workflow history is not shippable.
