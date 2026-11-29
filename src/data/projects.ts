import type { Project } from "./types";

export const projects: Project[] = [
  {
    name: "Foyer Universitaire — Microservices",
    tagline: "Spring Cloud · resilience · CQRS",
    description:
      "Split a Spring Boot monolith into independent microservices (one database each) behind an API Gateway with API-key filtering, service discovery and centralized configuration. Student and Reservation services communicate through OpenFeign, protected by Resilience4j (Retry, Circuit Breaker, Rate Limiter). The Student service also implements CQRS with event sourcing on Axon.",
    stack: [
      "Java 17",
      "Spring Cloud",
      "Eureka",
      "API Gateway",
      "Resilience4j",
      "Axon / CQRS",
      "Zipkin",
      "Prometheus",
      "Grafana",
      "Docker",
      "MySQL",
    ],
    highlight:
      "5 failure scenarios tested · load balancing on 2 instances · distributed tracing",
    domain: "backend",
    featured: true,
    // github: "https://github.com/SalimaKhabou/<repo-name>",
  },
  {
    name: "AWS Highly Available 3-Tier Architecture",
    tagline: "Secure, scalable web infrastructure on AWS",
    description:
      "Deployed a secure 3-tier architecture (VPC, ALB, Auto Scaling, RDS MySQL, S3/CloudFront, Route 53) with segmented security groups, a bastion host and IAM, monitored with CloudWatch, CloudTrail and SNS. Containerized the app and migrated it from EC2 to ECS Fargate via Amazon ECR.",
    stack: ["AWS", "Docker", "ECS Fargate", "VPC", "RDS", "CloudWatch"],
    highlight: "EC2 → ECS Fargate migration",
    domain: "cloud",
    featured: true,
  },
  {
    name: "CI/CD Pipeline & Kubernetes Deployment",
    tagline: "From commit to production on AWS EKS",
    description:
      "Jenkins pipeline for a Spring Boot application integrating Maven, JUnit, SonarQube and Nexus. Docker images are built automatically and deployed to AWS EKS across 2 nodes with Terraform and Kubernetes, with Prometheus and Grafana for monitoring.",
    stack: ["Jenkins", "Docker", "Terraform", "Kubernetes", "SonarQube", "AWS EKS"],
    highlight: "45 tests · 52.6% coverage · Quality Gate passed",
    domain: "cloud",
    featured: true,
  },
  {
    name: "ECG Anomaly Detection",
    tagline: "Semi-supervised deep learning",
    description:
      "Semi-supervised anomaly detection using Dense and Convolutional Autoencoders, tuned with Optuna and compared against an Isolation Forest baseline.",
    stack: ["Python", "Autoencoders", "Optuna", "Deep Learning"],
    highlight: "97.14% F1-score — beats the Isolation Forest baseline",
    domain: "ai",
  },
  {
    name: "Tomato Disease Classification",
    tagline: "CNN-based plant health detection",
    description:
      "CNN classifying leaf images into 4 tomato disease classes, deployed behind a Streamlit interface for real-time predictions.",
    stack: ["Python", "CNN", "Computer Vision", "Streamlit"],
    highlight: "95% accuracy",
    domain: "ai",
  },
  {
    name: "Data Analysis & Visualization with Power BI",
    tagline: "From raw data to interactive dashboards",
    description:
      "Cleaned and transformed data with Power Query (missing values, duplicates, custom columns). Designed a star-schema data model, created DAX measures and KPIs, and built interactive dashboards with filters and slicers.",
    stack: ["Power BI", "Power Query", "DAX", "Excel"],
    highlight: "Star schema · DAX KPIs · interactive dashboards",
    domain: "data",
  },
  {
    name: "Travel API (GraphQL)",
    tagline: "Secured GraphQL backend",
    description:
      "GraphQL API built with Apollo Server and MongoDB, with DataLoader to fix the N+1 problem. Secured with Keycloak, OAuth2 and JWT, and extended with filtering, pagination and GraphDoc documentation.",
    stack: ["Node.js", "Apollo Server", "MongoDB", "Keycloak", "OAuth2"],
    domain: "backend",
  },
    {
    name: "Intelligent Exam Scheduling System",
    tagline: "Automated exam planning platform",
    description:
      "Full-stack exam management platform with automated exam scheduling and resource allocation. Implements a Best-Fit Decreasing algorithm for room allocation, with REST APIs secured by authentication and role-based access control.",
    stack: ["Angular", "Spring Boot", "PostgreSQL", "REST APIs"],
    highlight: "Best-Fit Decreasing room allocation · role-based access",
    domain: "fullstack",
  },
  {
    name: "Sweetly: E-commerce Platform",
    tagline: "Pastry shop with custom orders",
    description:
      "Full-stack pastry e-commerce platform with product customization, ordering, reviews and order tracking. Built on RESTful APIs with JWT authentication, and managed in Agile Scrum with Jira.",
    stack: ["Next.js", "React", "Node.js", "MongoDB", "JWT", "Tailwind CSS"],
    highlight: "Customization · reviews · order tracking",
    domain: "fullstack",
  },
  {
    name: "Planifi: Project Management Platform",
    tagline: "Project and task management",
    description:
      "MERN application for project and task management with role-based authorization, data encryption and progress dashboards. APIs tested with Postman, project managed in Agile Scrum with Jira.",
    stack: ["MongoDB", "Express.js", "React", "Node.js", "REST APIs"],
    highlight: "Role-based authorization · encryption · progress dashboards",
    domain: "fullstack",
  },
];