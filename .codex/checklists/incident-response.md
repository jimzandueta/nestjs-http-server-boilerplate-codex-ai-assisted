# Checklist: Incident Response

Run through this when diagnosing and resolving a production incident.

## Triage (First 5 Minutes)

- [ ] Identify the symptom: what is broken from the user's perspective?
- [ ] Check monitoring/alerting: what triggered the alert?
- [ ] Determine blast radius: how many users/services are affected?
- [ ] Check recent deployments: was anything deployed in the last 24 hours?
- [ ] Check external dependencies: are third-party services reporting issues?
- [ ] Communicate status to stakeholders (Slack, status page, etc.).

## Diagnosis

- [ ] Review error logs — filter by the affected service and time window.
- [ ] Check application metrics: error rates, latency, throughput.
- [ ] Check infrastructure metrics: CPU, memory, disk, network.
- [ ] Check configuration: did any environment variables or feature flags change recently?
- [ ] Reproduce the issue in a non-production environment if possible.
- [ ] Identify the root cause (or best hypothesis) before applying a fix.

## Resolution

- [ ] **Rollback first** if a recent deployment is the likely cause — fix forward only if rollback is riskier.
- [ ] Apply the smallest possible fix — do not refactor during an incident.
- [ ] Verify the fix resolves the symptom.
- [ ] Monitor for recurrence for at least 30 minutes after fix.
- [ ] Communicate resolution to stakeholders.

## Post-Incident

- [ ] Write a brief incident summary: what happened, root cause, timeline, resolution.
- [ ] Record in `memory/decisions.md` if the fix involved an architectural change.
- [ ] Append to `memory/learned-patterns.md` if a new pattern was discovered.
- [ ] Append to `anti-patterns/general.md` if the root cause was an anti-pattern.
- [ ] Create follow-up tasks for permanent fixes if the resolution was a workaround.
- [ ] Update monitoring/alerting to catch this class of issue earlier.

## Communication Template

```
**Incident**: [Brief description]
**Impact**: [Who/what was affected, for how long]
**Root Cause**: [What happened and why]
**Resolution**: [What was done to fix it]
**Follow-ups**: [Tasks to prevent recurrence]
```
