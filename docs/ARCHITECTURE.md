# Architecture — Trustwake

## System shape
A multi-tenant B2B SaaS with strict tenant isolation, document intake, workflow generation, reminders, proof collection, and analytics.

## Recommended stack
- Frontend: Next.js / React with server components for authenticated dashboard.
- Backend: Postgres + row-level security, TypeScript service layer.
- Auth: Clerk/Auth0 or enterprise-ready equivalent with firm-level orgs.
- Storage: S3-compatible encrypted object storage for trust documents and proof uploads.
- Queue: background jobs for reminders, extraction, stale-file scoring.
- Email: Postmark/SendGrid with firm-branded domains later.
- Audit: append-only audit_events table with immutable event records.

## Data model sketch
- firms(id, name, plan, settings, branding)
- users(id, firm_id, role, email, mfa_enabled)
- clients(id, firm_id, name, email, risk_notes)
- matters(id, firm_id, client_id, signing_date, attorney_id, status)
- assets(id, matter_id, type, institution, description, estimated_value, status)
- funding_tasks(id, asset_id, template_id, owner_type, due_at, status, blocked_reason, approved_by)
- reminders(id, task_id, channel, scheduled_at, sent_at, result)
- proof_artifacts(id, task_id, file_uri, submitted_by, reviewed_by, review_status)
- advisors(id, firm_id, name, email, company)
- audit_events(id, firm_id, actor_id, entity_type, entity_id, action, before_hash, after_hash, created_at)

## Workflow
1. Firm creates matter after signing.
2. Asset inventory is entered manually or extracted from documents.
3. Trustwake proposes funding tasks from asset type + firm rules.
4. Paralegal/attorney reviews and approves the plan.
5. Client/advisor reminders begin.
6. Proof is uploaded and reviewed.
7. Dashboard updates risk and completion metrics.

## AI boundaries
AI services can:
- parse uploaded trust/funding letters for asset mentions;
- suggest task templates;
- summarize blocked reasons;
- draft attorney-approved reminder copy.

AI services cannot:
- send legal instructions without approval;
- modify records silently;
- determine legal sufficiency of funding;
- invent institution-specific requirements.

## Security and compliance posture
- Encryption at rest and in transit.
- Tenant-level access controls.
- MFA for firm admins.
- Least-privilege file URLs.
- Full audit trail for document access, task edits, reminder sends, and proof reviews.
- Data retention controls per firm.
- Clear disclaimer: tool supports attorney-supervised workflow, not independent legal advice.

## Observability
Operational metrics:
- extraction success/failure;
- task approval edit rate;
- reminder delivery/open/click/upload;
- stale tasks by reason;
- completion rate by asset type;
- proof review SLA;
- support tickets by workflow template.

## Integration path
Phase 1: CSV/manual import and email.
Phase 2: Clio/MyCase/PracticePanther matter sync.
Phase 3: advisor portal and institution-specific instruction packs.
Phase 4: benchmark analytics and CLE-ready reporting.
