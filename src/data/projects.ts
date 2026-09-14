import type { Project } from "./types";

export const projects: Project[] = [
  {
    name: "AI Travel Recommendation System",
    tagline: "Recommender system built with CRISP-DM",
    description:
      "An intelligent travel recommendation system developed using the CRISP-DM methodology, comparing collaborative filtering and tree-based regression models before selecting the best performer for production.",
    stack: ["Python", "Scikit-learn", "Flask", "Machine Learning"],
    highlight: "KNN · Decision Tree · Random Forest — evaluated and compared",
    domain: "ai",
  },
  {
    name: "Exam Planner",
    tagline: "University exam scheduling platform",
    description:
      "A full-stack web application for university exam scheduling with admin, teacher and exam-coordinator roles, supporting both automatic planning generation and manual schedule adjustments.",
    stack: ["Angular", "Spring Boot", "PostgreSQL", "Docker", "GraphQL"],
    highlight: "First Spring Boot project — REST APIs with role-based access",
    domain: "web",
  },
  {
    name: "Tomato Disease Classification",
    tagline: "CNN-based plant health detection",
    description:
      "A deep learning image-classification application detecting four tomato disease classes from leaf images, wrapped in an interactive Streamlit interface for quick testing.",
    stack: ["Python", "CNN", "Deep Learning", "Streamlit"],
    highlight: "~94–95% model accuracy",
    domain: "ai",
  },
  {
    name: "Travel GraphQL API",
    tagline: "GraphQL backend with a React client",
    description:
      "A travel-oriented GraphQL API built with Apollo Server and MongoDB, paired with a React frontend and authentication for secure, structured data access.",
    stack: ["Node.js", "Apollo Server", "MongoDB", "React"],
    domain: "web",
  },
  {
    name: "Anomaly Detection",
    tagline: "Outlier detection with optimized ML pipelines",
    description:
      "A machine learning project focused on anomaly detection, using Optuna for hyperparameter optimization and UMAP for dimensionality reduction to visualize and isolate outliers.",
    stack: ["Python", "Optuna", "UMAP", "Machine Learning"],
    domain: "data",
  },
  {
    name: "NoSQL Travel Data Project",
    tagline: "Comparing NoSQL models on travel data",
    description:
      "An academic project exploring how document, wide-column and graph databases model the same travel dataset differently, including hands-on work with Neo4j.",
    stack: ["MongoDB", "Cassandra", "Neo4j"],
    domain: "data",
  },
];
