---
title: "DevSecOps Pipeline Template"
description: "A reusable GitHub Actions pipeline with integrated SAST, DAST, dependency scanning, secret detection, and container image signing. Drop-in template for any Node.js or Python project."
tags: ["DevSecOps", "GitHub Actions", "Security", "Open Source"]
github: "https://github.com/nijisha/devsecops-pipeline"
featured: true
order: 1
---

A production-ready GitHub Actions workflow template that embeds security scanning at every stage of the CI/CD pipeline — without slowing down delivery.

## Features

- SAST with Semgrep
- Dependency scanning with Snyk / OWASP Dependency Check
- Secret detection with Gitleaks
- Container image scanning with Trivy
- DAST against staging with OWASP ZAP
- Signed builds with cosign
