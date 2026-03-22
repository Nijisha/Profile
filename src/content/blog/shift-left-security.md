---
title: "Shift-Left Security: Making Developers Your First Line of Defence"
description: "How to embed security into the development process without creating friction — practical patterns for SAST, secret scanning, and secure code review at scale."
date: 2025-10-15
tags: ["DevSecOps", "AppSec", "Developer Experience"]
draft: false
---

Security is often treated as a gate at the end of the delivery pipeline — a checkbox before deployment. This approach doesn't scale, creates bottlenecks, and misses the most cost-effective moment to fix issues: when the code is being written.

Shift-left security means moving security feedback as early as possible in the development lifecycle. Here's how to do it without making developers hate you.

## 1. Start with Developer-First SAST Tooling

The best SAST tool is the one developers will actually use. IDE integrations (Semgrep, SonarLint) provide real-time feedback before code even leaves a developer's machine. This is the fastest possible feedback loop.

```yaml
# .semgrep.yml — checked into the repo
rules:
  - id: hardcoded-credentials
    patterns:
      - pattern: password = "..."
    message: "Hardcoded credential detected"
    severity: ERROR
    languages: [python, javascript]
```

## 2. Secret Scanning in Pre-Commit

Secrets committed to git are compromised secrets — even if you rotate them, the history exists. Use pre-commit hooks:

```bash
# Install gitleaks pre-commit hook
pip install pre-commit
cat > .pre-commit-config.yaml << EOF
repos:
  - repo: https://github.com/gitleaks/gitleaks
    rev: v8.18.0
    hooks:
      - id: gitleaks
EOF
pre-commit install
```

## 3. Security as Code in CI/CD

Once developers trust the local tooling, enforce the same checks in CI — but with a critical difference: **fast feedback**. A security scan that takes 20 minutes will be bypassed. Target under 5 minutes for the critical path.

## The Culture Shift

Shift-left only works when security is a shared responsibility. Celebrate developers who find and fix issues. Create runbooks. Hold office hours. The goal is a security-aware engineering culture, not a security police force.
