---
socialImage: assets/og-card.png
title: Resume
description: Résumé of Davian Wright, Linux / Infrastructure Engineer. Application operations at Bank of America, a production-style RHEL 10 lab, and RHCSA in progress.
---

<div class="resume-header">
<div class="rh-role">Linux / Infrastructure Engineer</div>
<div class="rh-meta">RHCSA in progress · Charlotte, NC · Open to relocation</div>
<div class="rh-actions">
<a class="rh-download" href="./assets/davian-wright-resume.pdf" download="Davian-Wright-Resume.pdf">Download PDF</a>
<a class="rh-link" href="mailto:dwright2198@gmail.com">Email</a>
<a class="rh-link" href="https://www.linkedin.com/in/davianw">LinkedIn</a>
<a class="rh-link" href="https://github.com/davewright10">GitHub</a>
</div>
</div>

## Summary

I own two enterprise applications at Bank of America that serve 220,000+ employees, and I'm accountable for keeping them patched, upgraded, recoverable, and compliant. For the RHEL-hosted application, I coordinate OS upgrades and patch cycles with infrastructure teams. Across both, I drive vulnerability remediation and coordinate after-hours production failovers and disaster recovery tests. Most recently, I led the migration of five on-premises database servers to Database-as-a-Service (DBaaS).

Outside of work, I run a two-node RHEL 10 lab where I practice the hands-on side of what I coordinate at work: SSH key authentication, sudo administration, dnf patching, and snapshot-based rollback, with every change tested on dev before it reaches prod. It's also how I'm preparing for the RHCSA. I hold CompTIA Security+ and ISC2 CC, and I'm working toward an M.S. in Cybersecurity and Information Assurance at WGU.

I'm looking for Linux systems administration roles with defense employers that sponsor security clearances. I'm a U.S. citizen, clearance-eligible, and open to relocation.

**Focus areas:** Linux (RHEL) · Patch & Vulnerability Management · Change Management · Disaster Recovery · Application Operations

## Experience

### Bank of America

*Analyst II (AVP), Technology Delivery · Charlotte, NC · Feb 2025 – Present*

- Own operations, delivery, and compliance for two enterprise applications serving 220,000+ employees
- Coordinate after-hours production failovers, patching, and major version upgrades for both applications
- Oversaw RHEL OS upgrades, patching, and EFS mount decommissioning for the RHEL-hosted application, validating the environment after each change
- Led the migration of five on-premises database servers to cloud Database-as-a-Service (DBaaS) through completion, and documented its LDAP group and service account setup
- Coordinated and documented three disaster recovery tests, validating recovery readiness for 220,000+ users
- Own 38 service accounts with zero lapses, coordinating annual password rotations and recertifications and enforcing least privilege
- Triage, resolve, and escalate incident and support tickets; drive certificate renewals and vulnerability remediation
- Run quarterly user and database access reviews, producing the audit evidence behind both applications' compliance
- Documented every application in the organization and its technical capabilities as capability manager for the technology blueprint

*Analyst I (Officer), Technology Delivery · Charlotte, NC · Jul 2023 – Feb 2025*

- Tested and documented 200+ Windows 11 readiness remediation actions, over 40% of the team's total
- Ran the Windows 11 readiness Kanban board during a teammate's absence with no handoff gap
- Tested 20 biweekly releases of an enterprise IT support portal, catching defects before production

---

## Home Lab

### RHEL 10 Production-Style Lab

*Sep 2026 – Present*

- Built a two-node RHEL 10 environment (dev and prod) in VMware Fusion with LVM/XFS storage
- Run every change like production: acceptance criteria, rollback plan, snapshots, build on dev, verify with a reboot test, promote to prod
- Configured key-only SSH with passphrase-protected Ed25519 keys and a non-root sudo admin account
- Document each lab (requirement, commands, root cause, verification) in a public GitHub repo, [rhel10-labs](https://github.com/davewright10/rhel10-labs)

Full setup and change rules: [Lab Environment](./lab-environment).

---

## Certifications

| Certification | Status |
|---|---|
| Red Hat Certified System Administrator (RHCSA, RHEL 10) | In Progress, Exam Jan 2027 |
| CompTIA Security+ | Earned |
| ISC2 Certified in Cybersecurity (CC) | Earned |

---

## Education

**Western Governors University**  
M.S., Cybersecurity and Information Assurance (In Progress)

**Johnson C. Smith University**  
B.S., Computer Science; Minor in Cybersecurity (May 2023)

---

## Skills

**Linux & Virtualization:** RHEL 10 · VMware Fusion (Provisioning, Cloning, Snapshots) · LVM/XFS · SSH Key Authentication · sudo · DNF Patching · Windows 10/11

**Operations:** Change and Rollback Planning · Production Failovers · Disaster Recovery Testing · Incident Triage · Certificate Renewals · Vulnerability Remediation · Access Reviews · Service Account Management

**Tools:** Git · GitHub · JIRA · Confluence · Kanban


---

[← Home](./)
