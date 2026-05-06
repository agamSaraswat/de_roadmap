import { useState, useMemo } from "react";
import { Search, ExternalLink, Clock, TrendingUp, Star } from "lucide-react";

const RESOURCES = [
  // SQL LEARNING
  {
    id: "sql_datalemur",
    category: "SQL",
    skill: "Window Functions & Real Problems",
    platform: "DataLemur",
    url: "https://datalemur.com",
    difficulty: "Medium → Hard",
    timeToMastery: "3-4 weeks",
    weeks: [1, 2, 7],
    whyBest: "Real company interview questions (Amazon, Meta, Google). Structured difficulty progression. Instant feedback.",
    cost: "Free tier sufficient (10 problems/month); $20/mo for unlimited",
    howToUse: "Start with Medium SQL, 1-2 problems daily. Graduate to Hard by Week 2. Focus on window functions first.",
    ratingOutOf5: 5,
    testimonial: "Better than LeetCode for interviews. Exact question patterns from real screens.",
    alternativesIfBlocked: "StrataScratch (very similar, slightly easier), HackerRank SQL",
    topicsCovered: ["Window Functions", "CTEs", "JOINs", "Aggregations", "Date Logic"]
  },
  {
    id: "sql_stratascatch",
    category: "SQL",
    skill: "Comprehensive SQL Practice",
    platform: "StrataScratch",
    url: "https://www.stratascratch.com",
    difficulty: "Easy → Hard",
    timeToMastery: "4-6 weeks",
    weeks: [1, 2, 7],
    whyBest: "1000+ problems. Better explanations than DataLemur. Video walkthroughs. Slightly easier progression.",
    cost: "Free tier (20 problems); $20/mo for unlimited + solutions",
    howToUse: "Use as backup to DataLemur. Good for patterns you're weak on. Watch video solutions to learn multiple approaches.",
    ratingOutOf5: 4.8,
    testimonial: "Comprehensive. Great for building speed. Video solutions are gold.",
    alternativesIfBlocked: "HackerRank, LeetCode (database section)",
    topicsCovered: ["Window Functions", "CTEs", "JOINs", "Aggregations", "Cohorts", "Funnels"]
  },
  {
    id: "sql_mode_analytics",
    category: "SQL",
    skill: "SQL Tutorial (Conceptual Foundation)",
    platform: "Mode Analytics SQL Tutorial",
    url: "https://mode.com/sql-tutorial/",
    difficulty: "Beginner → Intermediate",
    timeToMastery: "2-3 weeks",
    weeks: [1],
    whyBest: "Free, interactive SQL tutorial. Runs queries in browser. Teaches concepts, not just patterns. Best for absolute beginners.",
    cost: "Free",
    howToUse: "Do Weeks 1-5 (basic tutorial) in parallel with DataLemur problems. Helps build conceptual foundation.",
    ratingOutOf5: 4.7,
    testimonial: "Best free SQL tutorial. Explanations are crystal clear.",
    alternativesIfBlocked: "SQLZoo (older, but solid), Codecademy SQL",
    topicsCovered: ["SELECT", "WHERE", "JOINs", "Aggregation", "Subqueries", "Window Functions"]
  },
  {
    id: "sql_window_functions_guide",
    category: "SQL",
    skill: "Window Functions (Deep Dive)",
    platform: "Analytics Vidhya + Mode Analytics",
    url: "https://www.analyticsvidhya.com/blog/2021/10/sql-window-functions-a-comprehensive-guide/",
    difficulty: "Intermediate → Advanced",
    timeToMastery: "1-2 weeks",
    weeks: [1, 2, 7],
    whyBest: "Best written explanation of window functions. Concrete examples. Covers all use cases.",
    cost: "Free",
    howToUse: "Read this article once (2 hours). Reference it during problem-solving. Clarifies concepts DataLemur assumes you know.",
    ratingOutOf5: 4.9,
    testimonial: "Clearest explanation I found. After this, window functions finally clicked.",
    alternativesIfBlocked: "Mode Analytics window functions section (equally good)",
    topicsCovered: ["ROW_NUMBER", "RANK", "DENSE_RANK", "LAG/LEAD", "Running Totals", "Frames"]
  },

  // PYTHON LEARNING
  {
    id: "python_datacamp",
    category: "Python",
    skill: "Python for Data Engineers",
    platform: "DataCamp",
    url: "https://www.datacamp.com",
    difficulty: "Beginner → Intermediate",
    timeToMastery: "3-4 weeks",
    weeks: [2, 3],
    whyBest: "Interactive coding environment. Structured courses. Data-focused Python (not generic).",
    cost: "$35/mo (monthly subscription), often has $15/mo promos",
    howToUse: "Do 'Introduction to Python' + 'Data Manipulation with pandas' courses. 2-3 hours/day, 2 weeks.",
    ratingOutOf5: 4.6,
    testimonial: "Interactive format means you actually learn, not just watch. Pandas course is solid.",
    alternativesIfBlocked: "Real Python (written guides), Codecademy Python + Pandas",
    topicsCovered: ["Python Basics", "Pandas", "NumPy", "Data Types", "Functions"]
  },
  {
    id: "python_statquest",
    category: "Python & Stats",
    skill: "Statistics for Data Engineering",
    platform: "StatQuest (YouTube)",
    url: "https://www.youtube.com/c/joshstarmer",
    difficulty: "Beginner → Intermediate",
    timeToMastery: "2-3 weeks",
    weeks: [3],
    whyBest: "Best stats explanations on YouTube. Visual, intuitive, not formula-heavy. Josh Starmer is a legend.",
    cost: "Free",
    howToUse: "Watch 'A/B Testing' series (5 videos, ~30 min total). Then 'Hypothesis Testing' series. Reference during Week 3.",
    ratingOutOf5: 5,
    testimonial: "Finally understand p-values and hypothesis testing. Josh is amazing.",
    alternativesIfBlocked: "3Blue1Brown (more visual/theoretical), Coursera Statistics for Everyone",
    topicsCovered: ["P-values", "Hypothesis Testing", "Confidence Intervals", "Normal Distribution"]
  },
  {
    id: "python_stratascatch_coding",
    category: "Python",
    skill: "Python Coding Problems",
    platform: "StrataScratch",
    url: "https://www.stratascratch.com",
    difficulty: "Easy → Medium",
    timeToMastery: "2-3 weeks",
    weeks: [2, 3],
    whyBest: "1000+ Python data manipulation problems. Teach Pandas/NumPy in context of real data tasks.",
    cost: "Free tier (20 problems); $20/mo for unlimited",
    howToUse: "Start Week 2. Do 2-3 Easy pandas problems daily. Graduate to Medium by Week 3.",
    ratingOutOf5: 4.8,
    testimonial: "Great for building pandas fluency. Video solutions show multiple approaches.",
    alternativesIfBlocked: "HackerRank Python section, DataLemur Python",
    topicsCovered: ["Pandas", "NumPy", "Data Cleaning", "Groupby", "Merge"]
  },

  // PYSPARK LEARNING
  {
    id: "spark_databricks_academy",
    category: "PySpark",
    skill: "PySpark Fundamentals",
    platform: "Databricks Academy",
    url: "https://academy.databricks.com",
    difficulty: "Beginner → Intermediate",
    timeToMastery: "2-3 weeks",
    weeks: [4, 5],
    whyBest: "Free official training from Databricks (creators of Spark). Covers RDD, DataFrame, SQL. Up-to-date with Spark 3.x.",
    cost: "Free",
    howToUse: "Do 'Apache Spark 3.0 Essential Training' path (10-12 hours). Code along in Databricks notebook environment.",
    ratingOutOf5: 5,
    testimonial: "Official training. Best resource. Free and comprehensive.",
    alternativesIfBlocked: "Udemy 'Complete Hands-On Introduction to Apache Spark' by Frank Kane",
    topicsCovered: ["RDD vs DataFrame", "Transformations", "Actions", "SQL", "Performance Tuning"]
  },
  {
    id: "spark_projectpro",
    category: "PySpark",
    skill: "PySpark Real-World Projects",
    platform: "ProjectPro",
    url: "https://www.projectpro.io",
    difficulty: "Intermediate → Advanced",
    timeToMastery: "4-6 weeks",
    weeks: [4, 5, 6],
    whyBest: "Real-world Spark projects end-to-end. Learn by building, not tutorials. Projects are interview-ready.",
    cost: "$39/mo (monthly), $349/year",
    howToUse: "Do 2-3 projects during Weeks 4-5. Build, push to GitHub, use as portfolio pieces.",
    ratingOutOf5: 4.7,
    testimonial: "Projects are legit. Great portfolio pieces. Instruction could be clearer but projects are solid.",
    alternativesIfBlocked: "YouTube 'PySpark Projects' channels, Udacity Data Engineering Nanodegree",
    topicsCovered: ["ETL Pipelines", "Data Cleaning", "Window Functions", "Optimization"]
  },
  {
    id: "spark_udemy_kane",
    category: "PySpark",
    skill: "Complete Hands-On PySpark",
    platform: "Udemy (Frank Kane)",
    url: "https://www.udemy.com/course/spark-python/",
    difficulty: "Beginner → Advanced",
    timeToMastery: "3-4 weeks",
    weeks: [4, 5, 6],
    whyBest: "Most comprehensive PySpark course. Frank Kane is excellent teacher. Covers RDD, DataFrame, SQL, Streaming.",
    cost: "$15-50 (usually $15 on sale)",
    howToUse: "Watch Sections 1-5 (20 hours). Code along. Focus on DataFrame + SQL sections.",
    ratingOutOf5: 4.8,
    testimonial: "Comprehensive and well-taught. Best PySpark course overall.",
    alternativesIfBlocked: "Databricks Academy (free), DataCamp Spark courses",
    topicsCovered: ["RDD Basics", "DataFrame API", "Spark SQL", "Machine Learning", "Streaming", "Performance"]
  },

  // AWS LEARNING
  {
    id: "aws_stephane_udemy",
    category: "AWS",
    skill: "AWS for Data Engineering",
    platform: "Udemy (Stephane Maarek)",
    url: "https://www.udemy.com/course/aws-certified-data-engineer-associate/",
    difficulty: "Beginner → Intermediate",
    timeToMastery: "4-6 weeks",
    weeks: [7, 8],
    whyBest: "Best AWS Data Engineer course. Covers S3, Glue, Redshift, Kinesis, Athena. Aligns with AWS certification.",
    cost: "$15-50 (usually $15 on sale)",
    howToUse: "Watch Sections 1-10 (30 hours). Do hands-on labs in AWS free tier. Build Project Week 7.",
    ratingOutOf5: 4.9,
    testimonial: "Comprehensive, well-structured, hands-on. Passed AWS cert after this.",
    alternativesIfBlocked: "Linux Academy (now via A Cloud Guru), Coursera AWS Data Engineering",
    topicsCovered: ["S3", "Glue", "Redshift", "Athena", "Kinesis", "Lambda", "Lake Formation"]
  },
  {
    id: "aws_free_tier",
    category: "AWS",
    skill: "Hands-On AWS Practice",
    platform: "AWS Free Tier + Console",
    url: "https://aws.amazon.com/free",
    difficulty: "Beginner → Intermediate",
    timeToMastery: "Ongoing",
    weeks: [7, 8, 9, 10, 11, 12],
    whyBest: "12-month free AWS account with $200 credits. Build real projects without spending money.",
    cost: "Free (first 12 months), $200 credit",
    howToUse: "Create S3 bucket → upload Parquet data → query with Athena. Build projects in free tier.",
    ratingOutOf5: 5,
    testimonial: "Essential. Practicing on real AWS is 10x better than simulations.",
    alternativesIfBlocked: "LocalStack (local AWS simulation), Terraform for IaC",
    topicsCovered: ["S3", "Glue", "Athena", "Redshift", "Kinesis"]
  },
  {
    id: "aws_official_docs",
    category: "AWS",
    skill: "AWS Documentation & Whitepapers",
    platform: "AWS Official Docs",
    url: "https://docs.aws.amazon.com",
    difficulty: "Intermediate → Advanced",
    timeToMastery: "Reference resource",
    weeks: [7, 8, 9, 10, 11, 12],
    whyBest: "Official source of truth. Use for specific service details (S3 partitioning, Glue job bookmarks, etc.)",
    cost: "Free",
    howToUse: "Google 'AWS [service] [concept]' during project-building. Read specific sections as needed.",
    ratingOutOf5: 5,
    testimonial: "Boring but accurate. Use when you need exact details.",
    alternativesIfBlocked: "A Cloud Guru labs, Linux Academy",
    topicsCovered: ["All AWS services", "Best practices", "Architecture"]
  },

  // DATA MODELING & WAREHOUSE
  {
    id: "dw_kimball_book",
    category: "Data Modeling",
    skill: "Data Warehouse Design (Star Schema)",
    platform: "Book: 'The Data Warehouse Toolkit' by Ralph Kimball",
    url: "https://www.amazon.com/Data-Warehouse-Toolkit-Definitive-Multidimensional/dp/0471200247",
    difficulty: "Intermediate → Advanced",
    timeToMastery: "4-6 weeks",
    weeks: [5, 6],
    whyBest: "THE authoritative book on dimensional modeling. Industry standard. Written by the inventor of star schema.",
    cost: "$40-80 (buy used ~$30)",
    howToUse: "Read Chapters 1-5 (foundation). Reference Chapters 6-8 during project design. Skim others.",
    ratingOutOf5: 5,
    testimonial: "Industry bible. Essential for understanding data warehousing. Dry but authoritative.",
    alternativesIfBlocked: "YouTube 'Star Schema Design' tutorials, Analytics Vidhya articles",
    topicsCovered: ["Star Schema", "Dimensions", "Facts", "Grain", "Normalization vs Denormalization"]
  },
  {
    id: "dw_udemy_srinivas",
    category: "Data Modeling",
    skill: "Practical Data Warehouse Design",
    platform: "Udemy (Srinivas Reddy)",
    url: "https://www.udemy.com/course/design-data-warehouse-dimensional-modeling-olap-cubes/",
    difficulty: "Beginner → Intermediate",
    timeToMastery: "2-3 weeks",
    weeks: [5, 6],
    whyBest: "Practical approach to star schema design. Real-world examples. Less dry than Kimball book.",
    cost: "$15 (usually on sale)",
    howToUse: "Watch 15 hours over 2 weeks. Practice designing schemas for e-commerce, SaaS, healthcare domains.",
    ratingOutOf5: 4.7,
    testimonial: "Practical and visual. Better for learning by doing than Kimball.",
    alternativesIfBlocked: "DataCamp 'Designing Data Warehouses' course, YouTube tutorials",
    topicsCovered: ["Star Schema", "Dimension Design", "Fact Table Grain", "SCD Type 1/2"]
  },

  // ETL & ORCHESTRATION
  {
    id: "etl_airflow_udemy",
    category: "Orchestration",
    skill: "Apache Airflow for ETL",
    platform: "Udemy (Marc Lamberti)",
    url: "https://www.udemy.com/course/the-complete-hands-on-introduction-to-apache-airflow/",
    difficulty: "Beginner → Intermediate",
    timeToMastery: "3-4 weeks",
    weeks: [6, 8],
    whyBest: "Best Airflow course. Marc Lamberti is expert. Real production examples. Hands-on with Docker.",
    cost: "$15 (usually on sale)",
    howToUse: "Watch 20 hours. Build Airflow DAGs Week 6 alongside. Docker + Airflow setup.",
    ratingOutOf5: 4.9,
    testimonial: "Comprehensive, practical, production-ready. Marc is excellent teacher.",
    alternativesIfBlocked: "Official Airflow docs + YouTube tutorials, DataCamp Airflow course",
    topicsCovered: ["DAG Definition", "Operators", "Sensors", "XComs", "Task Dependencies", "Error Handling"]
  },
  {
    id: "etl_dbt_tutorial",
    category: "Transformation",
    skill: "dbt (Data Build Tool)",
    platform: "dbt Docs + Learning Hub",
    url: "https://docs.getdbt.com/docs/get-started/what-is-dbt",
    difficulty: "Beginner → Intermediate",
    timeToMastery: "1-2 weeks",
    weeks: [6, 8],
    whyBest: "Official dbt tutorial. Modern ELT tool (instead of ETL). Works with Airflow. Industry standard for analytics engineering.",
    cost: "Free (open source)",
    howToUse: "Do 'Getting Started' tutorial (2 hours). Build one dbt project with Snowflake/Postgres local.",
    ratingOutOf5: 5,
    testimonial: "Well-written. dbt is industry standard now. Must-know for modern DE.",
    alternativesIfBlocked: "Udemy dbt courses, Analytics Vidhya dbt tutorials",
    topicsCcovered: ["Models", "Tests", "Macros", "Jinja", "CI/CD with dbt"]
  },
  {
    id: "etl_greatexpectations",
    category: "Data Quality",
    skill: "Data Quality Testing (Great Expectations)",
    platform: "Great Expectations Docs",
    url: "https://docs.greatexpectations.io",
    difficulty: "Beginner → Intermediate",
    timeToMastery: "1-2 weeks",
    weeks: [6, 8],
    whyBest: "Industry-standard data validation tool. Catches bugs early. Integrates with Airflow.",
    cost: "Free (open source)",
    howToUse: "Read getting started (1 hour). Build validation suite for your Week 6 project.",
    ratingOutOf5: 4.8,
    testimonial: "Saves hours of debugging. Essential for production pipelines.",
    alternativesIfBlocked: "Soda Core (similar), custom Spark validation jobs",
    topicsCovered: ["Expectations", "Validation", "Profiling", "Integration with Pipelines"]
  },

  // SYSTEM DESIGN & ARCHITECTURE
  {
    id: "design_exponent",
    category: "System Design",
    skill: "Data System Design Interview Prep",
    platform: "Exponent",
    url: "https://www.tryexponent.com/courses/data-systems-design",
    difficulty: "Intermediate → Advanced",
    timeToMastery: "2-3 weeks",
    weeks: [9, 10],
    whyBest: "Best system design interview prep for data engineers. Real interview questions. Structured framework.",
    cost: "$20-30/mo (Exponent membership)",
    howToUse: "Watch 10-12 hours of videos. Practice 3 interview simulations.",
    ratingOutOf5: 4.9,
    testimonial: "Nailed my system design round using this. Framework is game-changer.",
    alternativesIfBlocked: "Designing Machine Learning Systems book, YouTube 'System Design for Data Engineers'",
    topicsCovered: ["Requirements Clarification", "Estimation", "Architecture Design", "Trade-offs", "Failure Modes"]
  },
  {
    id: "design_bytebytego",
    category: "System Design",
    skill: "System Design Fundamentals",
    platform: "ByteByteGo (Alex Xu)",
    url: "https://bytebytego.com",
    difficulty: "Intermediate → Advanced",
    timeToMastery: "3-4 weeks",
    weeks: [9, 10],
    whyBest: "Best system design resource for backend engineers. Alex Xu is expert. Visual explanations.",
    cost: "$79/year (Premium), free articles",
    howToUse: "Read 'System Design Interview' chapters 1-5. Use framework for Week 9 exercises.",
    ratingOutOf5: 4.9,
    testimonial: "Alex Xu is the system design guru. Visuals make concepts click.",
    alternativesIfBlocked: "Grokking System Design Interview (similar), YouTube 'System Design Interview'",
    topicsCovered: ["Scalability", "Load Balancing", "Databases", "Caching", "Message Queues"]
  },

  // INTERVIEW PRACTICE
  {
    id: "interview_pramp",
    category: "Interview Practice",
    skill: "Peer-to-Peer Mock Interviews",
    platform: "Pramp",
    url: "https://www.pramp.com",
    difficulty: "Intermediate → Advanced",
    timeToMastery: "Ongoing (4-5 mocks, 2-3 weeks)",
    weeks: [9, 10, 11, 12],
    whyBest: "Real mock interviews with engineers. Free for users (pay-what-you-want model). Feedback from real people.",
    cost: "Free (freemium model)",
    howToUse: "Schedule 4-5 mocks starting Week 9. SQL round, Spark round, system design round.",
    ratingOutOf5: 4.8,
    testimonial: "Real interviewer feedback is invaluable. Better than self-study alone.",
    alternativesIfBlocked: "Interviewing.io, LeetCode's Mock Interview, hiring friends",
    topicsCovered: ["SQL Technical", "Coding", "System Design", "Behavioral"]
  },
  {
    id: "interview_interviewingdotio",
    category: "Interview Practice",
    skill: "Live Coding with Anonymity",
    platform: "Interviewing.io",
    url: "https://interviewing.io",
    difficulty: "Intermediate → Advanced",
    timeToMastery: "Ongoing",
    weeks: [9, 10, 11, 12],
    whyBest: "Live mock interviews with real engineers from top companies. Anonymous (less pressure). Feedback on technique.",
    cost: "$20/interview for feedback; practice mocks free",
    howToUse: "Start with 2 free practice mocks (no feedback). Pay for 2-3 feedback mocks in Week 10-11.",
    ratingOutOf5: 4.9,
    testimonial: "Feedback from practicing engineers is gold. Helped me identify weak spots.",
    alternativesIfBlocked: "Pramp (free), hiring engineer friends, coding bootcamp partners",
    topicsCcovered: ["SQL", "Coding", "System Design"]
  },
  {
    id: "interview_datalemur_contests",
    category: "Interview Practice",
    skill: "Timed SQL Contests",
    platform: "DataLemur Contests",
    url: "https://datalemur.com/contests",
    difficulty: "Intermediate → Hard",
    timeToMastery: "Ongoing",
    weeks: [9, 10, 11, 12],
    whyBest: "Weekly SQL contests. Real-time competition. See how you rank nationally. Identifies weak areas.",
    cost: "Free",
    howToUse: "Compete in 4-6 contests during Weeks 9-11. Target top 20% score.",
    ratingOutOf5: 4.7,
    testimonial: "Fun way to practice speed. Real competition energy.",
    alternativesIfBlocked: "StrataScratch contests, LeetCode contests",
    topicsCcovered: ["SQL Speed", "Problem-Solving Under Pressure"]
  },

  // GIT & PORTFOLIO
  {
    id: "git_atlassian_tutorial",
    category: "Tools & Portfolio",
    skill: "Git & GitHub Basics",
    platform: "Atlassian Git Tutorials",
    url: "https://www.atlassian.com/git/tutorials",
    difficulty: "Beginner",
    timeToMastery: "1-2 days",
    weeks: [8],
    whyBest: "Free, comprehensive Git tutorials. Covers everything from basics to advanced. Authoritative source.",
    cost: "Free",
    howToUse: "Read 'Getting Started' + 'Collaborating' sections (2 hours). Apply immediately to your projects.",
    ratingOutOf5: 5,
    testimonial: "Best Git resource. Clear, concise, practical.",
    alternativesIfBlocked: "GitHub's 'Hello World' guide, Pro Git book (free online)",
    topicsCovered: ["Basics", "Branching", "Merging", "Pull Requests", "Collaboration"]
  },
  {
    id: "portfolio_github_readme",
    category: "Tools & Portfolio",
    skill: "GitHub Portfolio & README Best Practices",
    platform: "Make a README + GitHub Guide",
    url: "https://www.makeareadme.com",
    difficulty: "Beginner → Intermediate",
    timeToMastery: "1 week",
    weeks: [8, 9],
    whyBest: "Guide to writing professional READMEs. Covers structure, formatting, best practices. Critical for hiring.",
    cost: "Free",
    howToUse: "Read guide (1 hour). Apply to all 5 projects. Use templates for consistency.",
    ratingOutOf5: 4.9,
    testimonial: "Game-changer for portfolio. Good README = 10x more likely to get interview.",
    alternativesIfBlocked: "Awesome README GitHub repos, Medium 'How to Write Good READMEs'",
    topicsCovered: ["README Structure", "Formatting", "Documentation", "Examples"]
  },
  {
    id: "portfolio_github_tips",
    category: "Tools & Portfolio",
    skill: "GitHub Profile Optimization",
    platform: "GitHub Guides + Best Practices Articles",
    url: "https://guides.github.com",
    difficulty: "Beginner",
    timeToMastery: "1 week",
    weeks: [8, 9],
    whyBest: "Official GitHub guides on profile setup, showcasing projects, GitHub Actions CI/CD.",
    cost: "Free",
    howToUse: "Create profile README. Pin 3-5 best projects. Enable GitHub Actions for CI/CD on projects.",
    ratingOutOf5: 4.8,
    testimonial: "Good GitHub profile is your resume now. Recruiters spend 30 seconds scanning it.",
    alternativesIfBlocked: "Medium articles on GitHub portfolio, Dev.to guides",
    topicsCcovered: ["Profile Setup", "Pinning Projects", "GitHub Actions", "Badges"]
  },

  // JOB SEARCH & BEHAVIORAL
  {
    id: "job_search_strategy",
    category: "Job Search",
    skill: "Job Search Strategy & Cold Outreach",
    platform: "YouTube + Medium guides",
    url: "https://www.youtube.com/results?search_query=data+engineering+job+search+strategy",
    difficulty: "Beginner → Intermediate",
    timeToMastery: "1 week",
    weeks: [10, 11],
    whyBest: "Real strategies from people who landed offers. Cover resume tailoring, cold outreach, timeline expectations.",
    cost: "Free",
    howToUse: "Watch 3-5 videos Week 10. Take notes on cold outreach templates. Apply Week 11-12.",
    ratingOutOf5: 4.6,
    testimonial: "Actual advice from people who got hired. More practical than generic job search guides.",
    alternativesIfBlocked: "LinkedIn articles by hiring managers, Medium 'Getting Your First Data Engineering Job'",
    topicsCovered: ["Resume Tailoring", "Cold Outreach", "Interview Pipeline", "Negotiation"]
  },
  {
    id: "behavioral_exponent",
    category: "Behavioral Interview",
    skill: "Behavioral Interview Prep (STAR Format)",
    platform: "Exponent",
    url: "https://www.tryexponent.com/courses/behavioral-interview",
    difficulty: "Beginner → Intermediate",
    timeToMastery: "1-2 weeks",
    weeks: [10, 11],
    whyBest: "Best behavioral interview course. Covers STAR format, consulting-specific questions, storytelling techniques.",
    cost: "$20-30/mo",
    howToUse: "Watch 5-6 hours. Write down 5 STAR stories (Week 10). Practice out loud (Week 11).",
    ratingOutOf5: 4.9,
    testimonial: "Behavioral interviews aren't as important for tech, but this course makes them painless.",
    alternativesIfBlocked: "YouTube 'STAR Interview Format', Practice with friends",
    topicsCovered: ["STAR Format", "Leadership Questions", "Consulting Fit", "Storytelling"]
  },

  // BONUS / REFERENCE MATERIALS
  {
    id: "reference_sql_cheatsheet",
    category: "Reference",
    skill: "SQL Cheatsheet",
    platform: "DataCamp SQL Cheatsheet",
    url: "https://www.datacamp.com/cheat-sheet/sql-basics-cheat-sheet",
    difficulty: "Reference",
    timeToMastery: "Quick lookup",
    weeks: [1, 2, 7, 9, 10, 11, 12],
    whyBest: "1-page SQL syntax reference. Print it out. Use during practice.",
    cost: "Free",
    howToUse: "Download, print, keep next to desk during problem-solving. Reference when syntax fails.",
    ratingOutOf5: 4.8,
    testimonial: "Saved me hours of Googling syntax. Just have this nearby.",
    alternativesIfBlocked: "GitHub SQL cheatsheets, SQLZoo syntax guide",
    topicsCovered: ["All SQL syntax", "Window functions", "Joins", "Aggregations"]
  },
  {
    id: "reference_pyspark_cheatsheet",
    category: "Reference",
    skill: "PySpark Cheatsheet",
    platform: "Databricks Cheatsheet + GitHub Gists",
    url: "https://github.com/topics/pyspark-cheatsheet",
    difficulty: "Reference",
    timeToMastery: "Quick lookup",
    weeks: [4, 5, 6, 9, 10, 11, 12],
    whyBest: "2-3 page PySpark API reference. Covers DataFrame operations, SQL, ML. Keep on desk.",
    cost: "Free",
    howToUse: "Download from GitHub. Bookmark. Reference during coding practice.",
    ratingOutOf5: 4.7,
    testimonial: "Great for quick API lookups without Googling.",
    alternativesIfBlocked: "Official Spark docs API section, PySpark documentation",
    topicsCovered: ["DataFrame API", "SQL", "Streaming", "ML"]
  },
  {
    id: "reference_aws_diagram_tool",
    category: "Reference",
    skill: "AWS Architecture Diagrams (Draw.io)",
    platform: "Draw.io",
    url: "https://draw.io",
    difficulty: "Beginner",
    timeToMastery: "1-2 hours",
    weeks: [7, 8, 9, 10],
    whyBest: "Free diagramming tool. AWS shapes built-in. Create architecture diagrams for projects and interviews.",
    cost: "Free",
    howToUse: "Create architecture diagrams for Weeks 7-8 projects. Use in system design interviews.",
    ratingOutOf5: 4.9,
    testimonial: "Free and powerful. AWS templates are perfect.",
    alternativesIfBlocked: "Lucidchart (paid), Miro (paid), AWS whiteboard",
    topicsCovered: ["Diagramming", "Architecture Visualization"]
  },

  // COURSES & BUNDLES
  {
    id: "bundle_datacamp",
    category: "Course Bundle",
    skill: "Complete Data Engineering Path",
    platform: "DataCamp",
    url: "https://www.datacamp.com/career-tracks/data-engineer",
    difficulty: "Beginner → Intermediate",
    timeToMastery: "8-10 weeks (full path)",
    weeks: [1, 2, 3, 4, 5, 6, 7, 8],
    whyBest: "Comprehensive curriculum. Covers Python, SQL, PySpark, cloud, orchestration. Structured progression.",
    cost: "$35/mo (monthly subscription)",
    howToUse: "Use as supplement to roadmap. Pick relevant courses by week.",
    ratingOutOf5: 4.6,
    testimonial: "Good curriculum but don't rely on it alone. Use as reference + supplement.",
    alternativesIfBlocked: "Coursera Data Engineering specialization, Udacity Nanodegree",
    topicsCovered: ["Python", "SQL", "PySpark", "Cloud", "Orchestration", "Databases"]
  },
  {
    id: "course_dataquest",
    category: "Course Bundle",
    skill: "Data Engineering Fundamentals",
    platform: "Dataquest",
    url: "https://www.dataquest.io/path/data-engineer/",
    difficulty: "Beginner → Intermediate",
    timeToMastery: "6-8 weeks",
    weeks: [1, 2, 3, 4, 5, 6],
    whyBest: "Browser-based learning. Interactive data + SQL environment. More hands-on than video courses.",
    cost: "$25/mo",
    howToUse: "Weeks 1-6: use Dataquest for interactive SQL + Python. Skip video lectures.",
    ratingOutOf5: 4.5,
    testimonial: "Good for beginners. Interactive environment is better than watching videos.",
    alternativesIfBlocked: "DataCamp, Coursera, Udacity",
    topicsCovered: ["Python", "SQL", "Git", "APIs", "Databases"]
  }
];

const CATEGORIES = ["All", "SQL", "Python", "PySpark", "AWS", "Data Modeling", "Orchestration", "Transformation", "Data Quality", "System Design", "Interview Practice", "Tools & Portfolio", "Job Search", "Behavioral Interview", "Reference", "Course Bundle"];

function ResourceCard({ resource }) {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div
      onClick={() => setIsExpanded(!isExpanded)}
      style={{
        background: "color-mix(in srgb, currentColor 4%, transparent)",
        border: "1px solid color-mix(in srgb, currentColor 10%, transparent)",
        borderRadius: 12,
        padding: "18px",
        marginBottom: 12,
        cursor: "pointer",
        transition: "all 0.2s ease",
        borderLeft: `4px solid #3B82F6`
      }}
    >
      {/* Header */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 12 }}>
        <div style={{ flex: 1 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4 }}>
            <span style={{
              background: "#3B82F6",
              color: "#fff",
              padding: "2px 8px",
              borderRadius: 4,
              fontSize: 11,
              fontWeight: 700
            }}>
              {resource.category}
            </span>
            <span style={{
              display: "flex",
              alignItems: "center",
              gap: 4,
              fontSize: 12,
              color: "#FCD34D",
              fontWeight: 600
            }}>
              <Star size={14} fill="#FCD34D" />
              {resource.ratingOutOf5}/5
            </span>
          </div>
          <h3 style={{ margin: "0 0 4px 0", fontSize: 16, fontWeight: 700 }}>
            {resource.platform}
          </h3>
          <p style={{ margin: "0 0 8px 0", fontSize: 13, color: "color-mix(in srgb, currentColor 55%, transparent)" }}>
            {resource.skill}
          </p>
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap", fontSize: 12 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
              <TrendingUp size={14} />
              <span>{resource.difficulty}</span>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
              <Clock size={14} />
              <span>{resource.timeToMastery}</span>
            </div>
            {resource.cost && (
              <span style={{ fontWeight: 600, color: "#8B5CF6" }}>
                {resource.cost}
              </span>
            )}
          </div>
        </div>
        <a
          href={resource.url}
          target="_blank"
          rel="noopener noreferrer"
          onClick={(e) => e.stopPropagation()}
          style={{
            display: "flex",
            alignItems: "center",
            gap: 6,
            padding: "6px 12px",
            background: "#3B82F6",
            color: "#fff",
            borderRadius: 6,
            textDecoration: "none",
            fontSize: 12,
            fontWeight: 600,
            whiteSpace: "nowrap",
            transition: "opacity 0.2s"
          }}
        >
          Visit <ExternalLink size={14} />
        </a>
      </div>

      {/* Expanded content */}
      {isExpanded && (
        <div style={{
          marginTop: 16,
          paddingTop: 16,
          borderTop: "1px solid color-mix(in srgb, currentColor 10%, transparent)"
        }}>
          <div style={{ marginBottom: 12 }}>
            <div style={{ fontSize: 12, fontWeight: 700, color: "#3B82F6", marginBottom: 4, textTransform: "uppercase" }}>
              Why It's The Best
            </div>
            <p style={{ margin: 0, fontSize: 13, lineHeight: 1.6 }}>
              {resource.whyBest}
            </p>
          </div>

          <div style={{ marginBottom: 12 }}>
            <div style={{ fontSize: 12, fontWeight: 700, color: "#3B82F6", marginBottom: 4, textTransform: "uppercase" }}>
              How to Use It
            </div>
            <p style={{ margin: 0, fontSize: 13, lineHeight: 1.6 }}>
              {resource.howToUse}
            </p>
          </div>

          <div style={{ marginBottom: 12 }}>
            <div style={{ fontSize: 12, fontWeight: 700, color: "#3B82F6", marginBottom: 4, textTransform: "uppercase" }}>
              Community Testimonial
            </div>
            <p style={{ margin: 0, fontSize: 13, lineHeight: 1.6, fontStyle: "italic", color: "color-mix(in srgb, currentColor 70%, transparent)" }}>
              "{resource.testimonial}"
            </p>
          </div>

          <div style={{ marginBottom: 12 }}>
            <div style={{ fontSize: 12, fontWeight: 700, color: "#3B82F6", marginBottom: 4, textTransform: "uppercase" }}>
              If Blocked
            </div>
            <p style={{ margin: 0, fontSize: 13 }}>
              {resource.alternativesIfBlocked}
            </p>
          </div>

          <div>
            <div style={{ fontSize: 12, fontWeight: 700, color: "#3B82F6", marginBottom: 6, textTransform: "uppercase" }}>
              Topics Covered
            </div>
            <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
              {resource.topicsCovered.map((topic, i) => (
                <span key={i} style={{
                  background: "color-mix(in srgb, #3B82F6 20%, transparent)",
                  color: "#3B82F6",
                  padding: "4px 10px",
                  borderRadius: 6,
                  fontSize: 12,
                  fontWeight: 500
                }}>
                  {topic}
                </span>
              ))}
            </div>
          </div>

          <div style={{ marginTop: 12, paddingTop: 12, borderTop: "1px solid color-mix(in srgb, currentColor 10%, transparent)", fontSize: 11, color: "color-mix(in srgb, currentColor 55%, transparent)" }}>
            Recommended for Weeks: {resource.weeks.join(", ")}
          </div>
        </div>
      )}
    </div>
  );
}

export default function ResourceDashboard() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredResources = useMemo(() => {
    return RESOURCES.filter(r => {
      const matchesCategory = selectedCategory === "All" || r.category === selectedCategory;
      const matchesSearch = r.skill.toLowerCase().includes(searchQuery.toLowerCase()) ||
                           r.platform.toLowerCase().includes(searchQuery.toLowerCase()) ||
                           r.whyBest.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [searchQuery, selectedCategory]);

  return (
    <div style={{
      fontFamily: "'DM Sans', 'Segoe UI', system-ui, sans-serif",
      maxWidth: 1000,
      margin: "0 auto",
      padding: "24px 16px",
      minHeight: "100vh"
    }}>
      {/* Header */}
      <div style={{ marginBottom: 32, textAlign: "center" }}>
        <h1 style={{
          fontSize: 28,
          fontWeight: 800,
          marginBottom: 8,
          letterSpacing: -0.5
        }}>
          Data Engineering Resource Dashboard
        </h1>
        <p style={{
          fontSize: 14,
          color: "color-mix(in srgb, currentColor 55%, transparent)",
          margin: 0,
          maxWidth: 600,
          marginLeft: "auto",
          marginRight: "auto"
        }}>
          Curated, battle-tested resources for the 12-week roadmap. Click each card to see how to use it.
        </p>
      </div>

      {/* Search Bar */}
      <div style={{
        display: "flex",
        gap: 12,
        marginBottom: 24,
        flexWrap: "wrap"
      }}>
        <div style={{
          flex: "1 1 250px",
          position: "relative"
        }}>
          <Search size={18} style={{
            position: "absolute",
            left: 12,
            top: "50%",
            transform: "translateY(-50%)",
            color: "color-mix(in srgb, currentColor 55%, transparent)",
            pointerEvents: "none"
          }} />
          <input
            type="text"
            placeholder="Search resources (e.g., 'Spark', 'AWS', 'interview')..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            style={{
              width: "100%",
              padding: "10px 12px 10px 40px",
              border: "1px solid color-mix(in srgb, currentColor 10%, transparent)",
              borderRadius: 8,
              fontSize: 14,
              background: "color-mix(in srgb, currentColor 2%, transparent)"
            }}
          />
        </div>
      </div>

      {/* Category Filter */}
      <div style={{ marginBottom: 24 }}>
        <div style={{
          fontSize: 12,
          fontWeight: 700,
          textTransform: "uppercase",
          letterSpacing: 1.5,
          color: "color-mix(in srgb, currentColor 55%, transparent)",
          marginBottom: 10
        }}>
          Filter by Skill Area
        </div>
        <div style={{
          display: "flex",
          gap: 8,
          flexWrap: "wrap"
        }}>
          {CATEGORIES.map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              style={{
                padding: "8px 14px",
                borderRadius: 6,
                border: selectedCategory === cat ? "2px solid #3B82F6" : "1px solid color-mix(in srgb, currentColor 10%, transparent)",
                background: selectedCategory === cat ? "color-mix(in srgb, #3B82F6 10%, transparent)" : "color-mix(in srgb, currentColor 4%, transparent)",
                color: selectedCategory === cat ? "#3B82F6" : "currentColor",
                cursor: "pointer",
                fontSize: 12,
                fontWeight: 600,
                transition: "all 0.2s"
              }}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Results Count */}
      <div style={{
        fontSize: 13,
        color: "color-mix(in srgb, currentColor 55%, transparent)",
        marginBottom: 16,
        fontWeight: 600
      }}>
        {filteredResources.length} resource{filteredResources.length !== 1 ? "s" : ""} found
      </div>

      {/* Resource Cards */}
      {filteredResources.length > 0 ? (
        filteredResources.map((resource, i) => (
          <ResourceCard key={resource.id} resource={resource} />
        ))
      ) : (
        <div style={{
          textAlign: "center",
          padding: "40px 20px",
          color: "color-mix(in srgb, currentColor 55%, transparent)"
        }}>
          <p style={{ fontSize: 16, fontWeight: 600 }}>No resources found</p>
          <p style={{ fontSize: 14, margin: "8px 0 0 0" }}>Try different search terms or filters</p>
        </div>
      )}

      {/* Footer */}
      <div style={{
        marginTop: 40,
        paddingTop: 20,
        borderTop: "1px solid color-mix(in srgb, currentColor 10%, transparent)",
        fontSize: 12,
        color: "color-mix(in srgb, currentColor 55%, transparent)",
        textAlign: "center"
      }}>
        <p style={{ margin: 0 }}>
          Total: {RESOURCES.length} curated resources across all skill areas
        </p>
        <p style={{ margin: "8px 0 0 0" }}>
          💡 Tip: Start with resources marked for Week 1-2. Build momentum early.
        </p>
      </div>
    </div>
  );
}
