---
title: Projects
hide:
  - navigation
---

# Projects

A collection of hands-on projects demonstrating my work with cloud infrastructure, Infrastructure as Code, containerization, and AI-powered applications.

## Featured Projects

<div class="ys-grid-2 ys-reveal">

  <div class="ys-card">
    <div class="ys-project-top">
      <div class="ys-card-icon">🤖</div>
      <span class="ys-status-badge ys-badge-ai">AI Application</span>
    </div>
    <h3>Cloud Native RAG Document Assistant</h3>
    <p>Built a document-based question-answering application using Retrieval-Augmented Generation (RAG). Users can upload documents and ask questions, with relevant document context retrieved to support AI-generated responses.</p>
    <div class="ys-pill-row" style="margin-bottom: 1rem;">
      <span class="ys-tag">Python</span>
      <span class="ys-tag">Streamlit</span>
      <span class="ys-tag">LangChain</span>
      <span class="ys-tag">Groq</span>
      <span class="ys-tag">ChromaDB</span>
      <span class="ys-tag">Docker</span>
    </div>
    <p><strong>Key implementation:</strong></p>
    <ul>
      <li>Document loading and text chunking</li>
      <li>Hugging Face embeddings</li>
      <li>Vector storage and semantic retrieval using ChromaDB</li>
      <li>LLM-powered contextual responses</li>
      <li>Docker containerization</li>
    </ul>
    <a href="https://github.com/Yashh-DevOps/Cloud-Native-RAG-Document-Assistant.git" class="ys-card-link">GitHub Repository &rarr;</a>
    <br>
    <a href="https://document-rag-assistant-v1.streamlit.app/" class="ys-card-link">Live Demo &rarr;</a>
  </div>

  <div class="ys-card">
    <div class="ys-project-top">
      <div class="ys-card-icon">🌐</div>
      <span class="ys-status-badge">Cloud Infrastructure</span>
    </div>
    <h3>Static Website Hosting with Terraform Remote Backend</h3>
    <p>Developed an AWS static website hosting setup using Terraform. The project uses a remote Terraform backend to store infrastructure state outside the local development environment.</p>
    <div class="ys-pill-row" style="margin-bottom: 1rem;">
      <span class="ys-tag">AWS</span>
      <span class="ys-tag">Terraform</span>
      <span class="ys-tag">S3</span>
      <span class="ys-tag">DynamoDB</span>
      <span class="ys-tag">IaC</span>
    </div>
    <p><strong>Key implementation:</strong></p>
    <ul>
      <li>Infrastructure provisioning with Terraform</li>
      <li>S3 static website hosting</li>
      <li>Remote state storage using S3</li>
      <li>State locking using DynamoDB</li>
      <li>State versioning and encryption configuration</li>
    </ul>
    <a href="https://github.com/Yashh-DevOps/static-website-with-remote-backend" class="ys-card-link">GitHub Repository &rarr;</a>
  </div>

  <div class="ys-card">
    <div class="ys-project-top">
      <div class="ys-card-icon">☁️</div>
      <span class="ys-status-badge">Infrastructure as Code</span>
    </div>
    <h3>AWS VPC Setup using Terraform</h3>
    <p>Provisioned an AWS network environment using Terraform, with separate public and private subnets to demonstrate network isolation and controlled access between application and database infrastructure.</p>
    <div class="ys-pill-row" style="margin-bottom: 1rem;">
      <span class="ys-tag">AWS</span>
      <span class="ys-tag">Terraform</span>
      <span class="ys-tag">VPC</span>
      <span class="ys-tag">EC2</span>
      <span class="ys-tag">Linux</span>
    </div>
    <p><strong>Key implementation:</strong></p>
    <ul>
      <li>VPC and subnet provisioning</li>
      <li>Public and private network segmentation</li>
      <li>Internet Gateway and NAT Gateway</li>
      <li>EC2 instances in different subnets</li>
      <li>Security groups and automated instance setup</li>
    </ul>
    <a href="https://github.com/Yashh-DevOps/terraform-VPC-Setup" class="ys-card-link">GitHub Repository &rarr;</a>
  </div>

  <div class="ys-card">
    <div class="ys-project-top">
      <div class="ys-card-icon">🐳</div>
      <span class="ys-status-badge">Containerization</span>
    </div>
    <h3>WordPress Setup using Docker Compose</h3>
    <p>Containerized a WordPress application with a separate database service using Docker Compose. The project demonstrates how multiple containers work together as a single application stack.</p>
    <div class="ys-pill-row" style="margin-bottom: 1rem;">
      <span class="ys-tag">Docker</span>
      <span class="ys-tag">Docker Compose</span>
      <span class="ys-tag">WordPress</span>
      <span class="ys-tag">MySQL</span>
      <span class="ys-tag">Linux</span>
    </div>
    <p><strong>Key implementation:</strong></p>
    <ul>
      <li>Separate WordPress and database services</li>
      <li>Service configuration using Compose YAML</li>
      <li>Container networking and service connectivity</li>
      <li>Environment-based configuration</li>
      <li>Persistent data using Docker volumes</li>
    </ul>
    <a href="https://github.com/Yashh-DevOps/Wordpress_Setup-using-docker-compose" class="ys-card-link">GitHub Repository &rarr;</a>
  </div>

</div>

## Technologies Across My Projects

| Area | Technologies |
| --- | --- |
| Cloud Platform | AWS |
| Infrastructure as Code | Terraform |
| Cloud Networking | VPC, Subnets, Internet Gateway, NAT Gateway |
| Storage & State Management | S3, DynamoDB |
| Containerization | Docker, Docker Compose |
| AI & RAG | Python, LangChain, Groq, Hugging Face, ChromaDB |
| Application Interface | Streamlit |
| Operating System | Linux |

## What I Learned

- **Cloud infrastructure:** Provisioning AWS resources and understanding network architecture.
- **Infrastructure as Code:** Managing cloud resources and Terraform state through configurations.
- **Containerization:** Connecting multiple services and managing persistent data with Docker Compose.
- **AI application development:** Understanding document processing, embeddings, vector databases, retrieval, and LLM integration.
- **Practical troubleshooting:** Working through configuration, networking, deployment, and application issues.

<div class="ys-cta-row" style="margin-top: 2rem;">
  <a href="https://github.com/Yashh-DevOps" class="ys-btn ys-btn-primary">Explore My GitHub &rarr;</a>
  <a href="../contact/" class="ys-btn ys-btn-ghost">Connect With Me</a>
</div>