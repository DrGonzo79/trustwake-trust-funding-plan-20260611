# Source Implementation Notes

This repo currently contains a static prototype and build plan. A production implementation should start with:

```text
src/
  app/                 # authenticated app routes
  components/          # dashboard, file workspace, task cards
  lib/                 # auth, db, mail, storage, audit helpers
  jobs/                # reminder scheduler and extraction workers
  templates/           # firm-approved task/reminder templates
  tests/               # workflow and permission tests
```

Build order:
1. Firm/client/matter/task schema.
2. Manual asset entry and task templates.
3. Attorney approval workflow.
4. Reminder scheduler.
5. Proof upload and review.
6. Dashboard analytics.
7. AI extraction behind approval gates.
