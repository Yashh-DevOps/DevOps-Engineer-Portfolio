---
title: Skills
hide:
  - navigation
---

# Skills &amp; Tech Stack

A breakdown of the tools, platforms, and concepts I work with to design, automate, deploy, and observe cloud-native systems — plus the AI fundamentals I'm exploring.

## Core DevOps &amp; Cloud Stack

<div class="ys-grid-3 ys-reveal">
  <div class="ys-card ys-skill-card">
    <div class="ys-card-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"/></svg></div>
    <h3>Cloud Platform</h3>
    <p>Building and managing scalable cloud environments and core networking, compute, and storage foundations.</p>
    <div class="ys-pill-row">
      <span class="ys-pill">AWS</span>
    </div>
  </div>

  <div class="ys-card ys-skill-card">
    <div class="ys-card-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/></svg></div>
    <h3>Containers &amp; Orchestration</h3>
    <p>Packaging applications into portable images and managing multi-container workloads reliably at scale.</p>
    <div class="ys-pill-row">
      <span class="ys-pill">Docker</span>
      <span class="ys-pill">Kubernetes</span>
    </div>
  </div>

  <div class="ys-card ys-skill-card">
    <div class="ys-card-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="6" y1="3" x2="6" y2="15"/><circle cx="18" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M18 9a9 9 0 0 1-9 9"/></svg></div>
    <h3>CI/CD Pipelines</h3>
    <p>Automating build, test, and deployment stages to ship changes consistently and reduce manual toil.</p>
    <div class="ys-pill-row">
      <span class="ys-pill">Jenkins</span>
    </div>
  </div>

  <div class="ys-card ys-skill-card">
    <div class="ys-card-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg></div>
    <h3>IaC &amp; Config Management</h3>
    <p>Defining cloud infrastructure declaratively and automating server setup and software configuration.</p>
    <div class="ys-pill-row">
      <span class="ys-pill">Terraform</span>
      <span class="ys-pill">Ansible</span>
    </div>
  </div>

  <div class="ys-card ys-skill-card">
    <div class="ys-card-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg></div>
    <h3>Monitoring &amp; Observability</h3>
    <p>Collecting metrics, visualizing system performance, and building visibility into running services.</p>
    <div class="ys-pill-row">
      <span class="ys-pill">Prometheus</span>
      <span class="ys-pill">Grafana</span>
    </div>
  </div>

  <div class="ys-card ys-skill-card">
    <div class="ys-card-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="4 17 10 11 4 5"/><line x1="12" y1="19" x2="20" y2="19"/></svg></div>
    <h3>Scripting &amp; OS</h3>
    <p>Writing practical automation scripts and administering Linux-based servers and development environments.</p>
    <div class="ys-pill-row">
      <span class="ys-pill">Python</span>
      <span class="ys-pill">Bash</span>
      <span class="ys-pill">Linux</span>
    </div>
  </div>
</div>

## Additional AI Knowledge (Foundational)

<div class="ys-card ys-reveal" style="margin-bottom: 2rem;">
  <div class="ys-project-top">
    <div class="ys-card-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a3 3 0 0 0-3 3v12a3 3 0 0 0 3 3 3 3 0 0 0 3-3V6a3 3 0 0 0-3-3z"/><path d="M5 10a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3v4a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3v-4z"/></svg></div>
    <span class="ys-status-badge ys-badge-ai">Basic Knowledge</span>
  </div>
  <h3>AI &amp; Agentic Workflows</h3>
  <p>
    Alongside DevOps and cloud engineering, I have foundational understanding of modern generative AI
    building blocks and how they connect together into tool-using systems.
  </p>
  <div class="ys-pill-row">
    <span class="ys-pill">LLM</span>
    <span class="ys-pill">RAG</span>
    <span class="ys-pill">AI Agents</span>
    <span class="ys-pill">Tools</span>
    <span class="ys-pill">Agentic AI</span>
  </div>
</div>

## How My Stack Connects

=== "Provision & Configure"

    **Terraform** defines AWS resources as versioned code, while **Ansible** handles configuration management on **Linux** hosts for consistent, reproducible setups.

=== "Build & Ship"

    **Jenkins** orchestrates automated CI/CD pipelines, packaging applications into **Docker** images ready for deployment across environments.

=== "Run & Scale"

    **Kubernetes** manages containerized workloads, handling deployment updates, service discovery, and resource orchestration.

=== "Observe"

    **Prometheus** scrapes metrics from infrastructure and workloads, and **Grafana** turns them into clear operational dashboards.

=== "Automate & Explore AI"

    **Python** and **Bash** power day-to-day automation scripts, while foundational **LLM, RAG, AI Agents, and Tool-calling** concepts open the door to intelligent automation.

## Quick Reference Matrix

| Domain | Technologies |
| --- | --- |
| **Cloud** | AWS |
| **Containerization** | Docker |
| **Orchestration** | Kubernetes |
| **CI/CD** | Jenkins |
| **Infrastructure as Code** | Terraform |
| **Configuration Management** | Ansible |
| **Monitoring & Observability** | Prometheus, Grafana |
| **Scripting** | Python, Bash |
| **Operating Systems** | Linux |
| **AI Fundamentals (Basic)** | LLM, RAG, AI Agents, Tools, Agentic AI |

<div class="ys-cta-row" style="margin-top: 2rem;">
  <a href="../projects/" class="ys-btn ys-btn-primary">See Projects Using This Stack &rarr;</a>
  <a href="../about/" class="ys-btn ys-btn-ghost">Back to About Me</a>
</div>
