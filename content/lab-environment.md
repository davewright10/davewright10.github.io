---
socialImage: assets/og-card.png
title: Lab Environment
---

My lab is a small, two-node RHEL 10 environment that runs like production. Changes are tested on a dev node, verified, and only then promoted to a "prod" node. Every change is snapshotted first and documented afterward.

## Topology

```mermaid
flowchart LR
  subgraph HOST["MacBook Air · 16 GB · VMware Fusion"]
    TERM["Admin terminal<br/>SSH · Ed25519 keys"]
    DEV["rhel-dev<br/>RHEL 10 · aarch64<br/>Dev / admin node"]
    PROD["rhel-cont<br/>RHEL 10 · aarch64<br/>Prod node"]
  end
  TERM -->|SSH| DEV
  TERM -->|SSH| PROD
  DEV -->|"Verified change promoted"| PROD
```

## Nodes

| Node | Role | OS | Purpose |
|---|---|---|---|
| `rhel-dev` | Dev / admin | RHEL 10 (aarch64) | Every change is built and tested here first. |
| `rhel-cont` | Prod | RHEL 10 (aarch64) | Receives a change only after it passes on dev. |

Both nodes are registered through a Red Hat developer subscription and run the Server installation profile.

## Access
- **Key-only SSH:** Ed25519 keys protected by a passphrase.
- **Host aliases:** Each node has its own alias in `~/.ssh/config`, so connections are short and consistent.
- **Least privilege:** Day-to-day work is done as a regular user with `sudo`, not as root.

## Change and Rollback Rules
1. **Baseline first:** Both nodes keep a clean, fully updated baseline snapshot.
2. **Snapshot before every change:** No change starts without a fresh snapshot of both nodes.
3. **Dev before prod:** A change reaches `rhel-cont` only after it passes every acceptance check on `rhel-dev`.
4. **Rollback is a snapshot revert:** If verification fails, the node goes back to its last snapshot and the failure gets documented.
5. **Nothing is done until it is written up:** Every change ends with a write-up in [rhel10-labs](https://github.com/davewright10/rhel10-labs).

## What Comes Next
After the RHCSA, the plan is to add configuration management with Ansible and centralized identity with FreeIPA.

---

[← Home](./)
