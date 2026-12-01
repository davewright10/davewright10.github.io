---
title: Davian Wright
---

```text
[dave@rhel-prod ~]$ whoami
Linux / Infrastructure Engineer · RHEL 10 · RHCSA in Progress
```

<img class="headshot" src="./assets/headshot.jpg" alt="Photo of Davian Wright" width="144" height="144">

I keep enterprise systems running and compliant. As an AVP at Bank of America, I own two enterprise applications used by more than 220,000 employees and am accountable for their operations, delivery, access governance, and compliance. My work sits where operations meets risk: keeping critical systems available while proving they meet the controls that govern them. I hold the CompTIA Security+ and ISC2 CC certifications and a B.S. in Computer Science from Johnson C. Smith University.

My next step is a role in Linux systems administration or infrastructure engineering. Owning applications taught me that every system is only as reliable as the infrastructure underneath it, and I want to work on that layer directly. To get there, I am preparing for the RHCSA and running a two-node RHEL 10 lab like production: every change is planned, snapshotted, tested in dev, verified, promoted, and written up.

*Learn it. Break it. Document it.*

## Currently Focused On
- **RHCSA (EX200):** Preparing for the exam, scheduled for January 2027.
- **Production-style lab:** Running every change through dev, verification, and prod, with a snapshot before and a write-up after.
- **Core Linux administration:** Building depth in users and permissions, storage, SELinux, and systemd.

<small>Last updated: November 2026</small>

## How I Work
Every change in my lab follows the same path a production change would. No step gets skipped, even for a one-line config edit.

`Request` → `Plan` → `Snapshot` → `Dev` → `Verify` → `Prod` → `Document`

1. **Request:** Define what is needed and why, with acceptance criteria I can test.
2. **Plan:** Write out the exact commands, the expected result, and the rollback steps.
3. **Snapshot:** Snapshot both nodes so any change can be undone in minutes.
4. **Dev:** Make the change on `rhel-dev` first.
5. **Verify:** Prove each acceptance criterion with command output, and confirm the change survives a reboot.
6. **Prod:** Promote the same change to `rhel-cont` and verify it again.
7. **Document:** Write it up: what was done, what broke, the root cause, and the fix.

## Labs
Each write-up covers the requirement, the commands and configuration, what broke, the root cause, and how I verified the fix.

| Lab | Status |
|---|---|
| [RHEL-001: Fundamentals File Server](https://github.com/davewright10/rhel10-labs) | In Progress |

All labs are available on [GitHub](https://github.com/davewright10/rhel10-labs).

---

<small>This is a personal site. The views and work shared here are my own and do not represent any current or former employer.</small>
