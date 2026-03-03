const resumeData = {
  name: "Aashutosh Rai",
  title: "Data Analyst | Python Developer",
  location: "Delhi, India",
  email: "aashutoshrai85@gmail.com",
  phone: "+91 8810615468",
  linkedin: "https://linkedin.com/in/aashutosh-rai85",

  summary:
    "Data Analyst and Python developer with 2+ years of experience building end-to-end data solutions, " +
    "automation tools, and analytical systems. Proficient in writing production-level Python code, complex " +
    "SQL queries, and applying Machine Learning techniques to solve real business problems. Proven track " +
    "record of building full-stack data products from scratch — from data extraction and pipeline automation " +
    "to dashboard delivery and predictive analytics.",

  skills: {
    Programming: [
      "Python",
      "Pandas",
      "NumPy",
      "Scikit-learn",
      "OpenPyXL",
      "Requests",
      "BeautifulSoup",
      "Selenium",
      "SQL (MySQL, PostgreSQL)",
    ],
    "Machine Learning": [
      "Regression",
      "Classification",
      "Clustering",
      "NLP",
      "Feature Engineering",
      "Model Evaluation",
    ],
    "Data & Visualization": [
      "Data Analysis",
      "Power BI",
      "MS Excel (Advanced)",
      "Data Cleaning",
      "Statistical Analysis",
      "EDA",
    ],
    "Tools & Frameworks": [
      "Git",
      "REST APIs",
      "Web Scraping",
      "Jupyter Notebook",
      "VS Code",
    ],
    Other: [
      "Market Intelligence",
      "Data Pipeline Automation",
      "ETL",
      "SMTP Automation",
      "Microsoft Office",
    ],
  },

  experience: [
    {
      company: "Inside The Box",
      role: "Data Analyst",
      type: "Full Time",
      period: "Apr 2025 - Present",
      bullets: [
        "Architected an end-to-end automated data pipeline in Python to collect, clean, and analyze market performance data across multiple brands.",
        "Wrote complex SQL queries to extract large-scale datasets (100K+ records) covering order trends, payouts, and revenue metrics.",
        "Built Python automation using Pandas and OpenPyXL to generate strategic dashboards, and an SMTP-based email system for automated report delivery.",
        "Reduced manual data processing time by ~80% through Python automation, ensuring 100% data accuracy.",
      ],
    },
    {
      company: "QBits Marketing Research",
      role: "Research Analyst",
      type: "Internship",
      period: "Feb 2025 - Apr 2025",
      bullets: [
        "Built Python scripts to automate data extraction from survey responses and market databases, reducing manual data entry by 60%.",
        "Performed statistical analysis and trend identification using Python (Pandas, NumPy) and Excel to generate insights for client marketing strategies.",
        "Delivered data-driven research reports with visualizations that directly informed campaign decisions for 3+ client projects.",
      ],
    },
    {
      company: "Accounting Offers",
      role: "Data Analyst",
      type: "Full Time",
      period: "Aug 2023 - Feb 2025",
      bullets: [
        "Developed and shipped the company's flagship SaaS reconciliation product in Python, automating settlement verification for 50+ clients.",
        "Coded the core reconciliation engine using Pandas to compare expected vs actual settlements, detecting missing payouts and discrepancies.",
        "Built automated data extraction modules using Python (Requests, BeautifulSoup, REST APIs) from multiple third-party platforms.",
        "Wrote optimized SQL queries and Python ETL pipelines, reducing client reconciliation from 3-4 hours to under 10 minutes with 95%+ accuracy.",
      ],
    },
  ],

  education: {
    degree: "Bachelor of Arts (B.A.)",
    university: "Shree Krishna University, MP",
    period: "2020 - 2023",
  },

  certifications: [
    { name: "Power BI", issuer: "Maven Analytics" },
    { name: "SQL for Data Professionals", issuer: "Code Basics" },
    { name: "Python", issuer: "Code Basics" },
    { name: "AI and Machine Learning", issuer: "Udemy" },
  ],
};

export default resumeData;
