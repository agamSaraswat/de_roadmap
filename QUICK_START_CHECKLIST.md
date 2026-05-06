# Quick Start Checklist — 12-Week Data Engineering Bootcamp

Print this. Check off each item. Put it on your wall.

---

## BEFORE YOU START (Day 0: 2 hours)

### Accounts & Setup
- [ ] Create GitHub account (github.com) or update existing
- [ ] Create AWS free tier account (aws.amazon.com/free) — 12 months free + $200 credit
- [ ] Create DataLemur account (datalemur.com) — free tier
- [ ] Create Pramp account (pramp.com) — free mock interviews
- [ ] Install Jupyter Notebook (`pip install jupyter`) or use Kaggle Notebooks (free)
- [ ] Install Python 3.9+ (python.org)
- [ ] Clone/create GitHub repo for your bootcamp projects

### Resources Bookmarked (Save These Links)
- [ ] DataLemur (https://datalemur.com) — SQL problems
- [ ] Databricks Academy (https://academy.databricks.com) — Free PySpark training
- [ ] Mode Analytics (https://mode.com/sql-tutorial/) — SQL conceptual foundation
- [ ] Frank Kane Udemy Spark (https://www.udemy.com/course/spark-python/) — $15
- [ ] Marc Lamberti Airflow (https://www.udemy.com/course/the-complete-hands-on-introduction-to-apache-airflow/) — $15
- [ ] Stephane Maarek AWS (https://www.udemy.com/course/aws-certified-data-engineer-associate/) — $15
- [ ] Pramp (https://www.pramp.com) — Mock interviews
- [ ] Exponent (https://www.tryexponent.com) — System design + behavioral

### Study Setup
- [ ] Create study schedule in your calendar (6-8h daily, 7 days/week for 12 weeks)
- [ ] Create GitHub folder for projects (mkdir ~/GitHub/data-engineering)
- [ ] Create notes document (Google Docs or Notion) for tracking weak areas
- [ ] Print or save this checklist to your desk

### Mindset
- [ ] Tell 1 person your goal (accountability)
- [ ] Set reminder: "Week 1, Day 1 starts with SQL fundamentals"
- [ ] Accept that Week 1-2 will feel slow; momentum builds

---

## WEEK 1: SQL Foundation

**Goal**: Comfortable with JOINs, GROUP BY, and window functions

- [ ] **Day 1-2**: Solve 4 DataLemur Medium SQL problems using JOINs (timed: 12 min each)
- [ ] **Day 1-2**: Read Mode Analytics SQL Tutorial (JOINs section) — 1 hour
- [ ] **Day 3-4**: Solve 5 window function problems (ROW_NUMBER, RANK, DENSE_RANK)
- [ ] **Day 3-4**: Read Analytics Vidhya Window Functions Guide — 2 hours
- [ ] **Day 5-6**: Solve 3 "2nd highest salary" type problems
- [ ] **Day 7**: Timed mock — 4 SQL problems in 45 min. Record accuracy + speed.
- [ ] **End of Week**: Can you explain JOINs, GROUP BY, and ROW_NUMBER in 90 seconds each?

---

## WEEK 2: SQL Business Patterns

**Goal**: Master CTEs, retention, funnels, date logic

- [ ] **Day 1-2**: Learn CTEs. Solve 4 DataLemur CTE problems.
- [ ] **Day 3-4**: Design "day-7 retention" query from scratch (no template)
- [ ] **Day 3-4**: Design "3-step funnel" query (visit → signup → purchase)
- [ ] **Day 5-6**: Master DATE_TRUNC, DATEDIFF, LAG/LEAD. Solve 3 date-heavy problems.
- [ ] **Day 7**: Timed mock — 3 Medium SQL + 1 Hard problem in 60 min
- [ ] **End of Week**: Can you code retention + funnel queries without templates?

---

## WEEK 3: Python + Pandas

**Goal**: Python + pandas fluency. First portfolio project.

- [ ] **Day 1-2**: Complete DataCamp 'Introduction to Python' course (2-3 hours)
- [ ] **Day 3-4**: Complete DataCamp 'Data Manipulation with Pandas' course (2-3 hours)
- [ ] **Day 3-4**: Solve 5 StrataScratch pandas problems (Easy level)
- [ ] **Day 5-7**: Build Pandas ETL Project (Week 3):
  - [ ] Download messy Kaggle dataset
  - [ ] Read CSV with pandas
  - [ ] Handle missing data (dropna, fillna)
  - [ ] Create derived features
  - [ ] Write clean CSV output
  - [ ] Push to GitHub with README
- [ ] **End of Week**: GitHub project 1 complete. Can you solve Easy pandas in < 10 min?

---

## WEEK 4: PySpark

**Goal**: Understand Spark. Build scalable transformation job.

- [ ] **Day 1-2**: Complete Databricks Academy 'Apache Spark 3.0 Essential Training' (4 hours)
- [ ] **Day 3-4**: Watch Frank Kane Udemy Spark (Sections 1-3) — 5 hours
- [ ] **Day 3-4**: Code along with Frank Kane (don't just watch)
- [ ] **Day 5-7**: Build Spark ETL Project (Week 4):
  - [ ] Read Parquet/CSV into Spark DataFrame
  - [ ] Implement filter + select
  - [ ] GroupBy + agg operations
  - [ ] Window function (rank within group)
  - [ ] Output to Parquet (partitioned by date)
  - [ ] Document the DAG (which operations cause shuffles?)
  - [ ] Push to GitHub
- [ ] **End of Week**: Understand lazy evaluation, DAG, shuffles. Can you explain cache vs persist?

---

## WEEK 5: Data Modeling

**Goal**: Design 3 complete star schemas. Understand SCD.

- [ ] **Day 1-2**: Watch Udemy 'Design Data Warehouse' (Srinivas Reddy) Sections 1-2 (4 hours)
- [ ] **Day 3-4**: Read Kimball 'Data Warehouse Toolkit' Chapters 1-3 (2 hours)
- [ ] **Day 5-7**: Design Data Warehouse Schema Project (Week 5):
  - [ ] Pick a domain (e-commerce, SaaS, fintech)
  - [ ] Design fact table (identify grain: one row = ?)
  - [ ] Design 4-5 dimension tables
  - [ ] Identify SCD Type 1 vs Type 2 for each attribute
  - [ ] Create ER diagram (Draw.io)
  - [ ] Document: why this grain? Why these dimensions?
  - [ ] Push to GitHub (diagram + documentation)
- [ ] **End of Week**: Can you design a star schema for any domain?

---

## WEEK 6: ETL + Orchestration

**Goal**: Production-ready pipeline with Airflow + data validation.

- [ ] **Day 1-2**: Watch Udemy 'Complete Hands-On Introduction to Apache Airflow' (Marc Lamberti) Sections 1-2 (4 hours)
- [ ] **Day 3-4**: Watch Great Expectations tutorial (2 hours)
- [ ] **Day 5-7**: Build Airflow Pipeline Project (Week 6):
  - [ ] Create Airflow DAG with 4 tasks:
    - Extract (read CSV from S3 or local)
    - Transform (Spark job or SQL)
    - Validate (data quality tests)
    - Load (write to local DB or Redshift)
  - [ ] Implement: retry logic (3x), timeout (30 min), SLA (alert if > 30 min)
  - [ ] Add data quality tests (row count, uniqueness, completeness)
  - [ ] Document: failure modes, backfill strategy, monitoring
  - [ ] Push to GitHub (DAG code + Spark job + tests)
- [ ] **End of Week**: Production Airflow DAG complete. Can you explain failure handling + recovery?

---

## WEEK 7: AWS

**Goal**: Understand S3, Glue, Redshift, Athena. Build medallion architecture.

- [ ] **Day 1-2**: Watch Udemy 'AWS Certified Data Engineer Associate' (Stephane Maarek) Sections 1-2 (4 hours)
- [ ] **Day 3-4**: Watch Sections 3-4 (S3 + Glue) (4 hours)
- [ ] **Day 3-4**: Hands-on: Create S3 bucket → upload Parquet → run Glue Crawler → query with Athena
- [ ] **Day 5-7**: Build AWS Data Lake Project (Week 7):
  - [ ] Create S3 medallion architecture:
    - Bronze: raw data (JSON/CSV as-is)
    - Silver: cleaned data (Parquet, deduplicated, typed)
    - Gold: aggregations (business-ready)
  - [ ] Use Terraform to provision S3 buckets + folder structure
  - [ ] Implement Glue Crawler (auto-discover schema)
  - [ ] Add data quality tests at Silver layer
  - [ ] Query Gold layer with Athena
  - [ ] Document: lifecycle policy (move old to Glacier), encryption, cost
  - [ ] Push to GitHub (Terraform code + documentation)
- [ ] **End of Week**: Can you design S3 partitioning strategy? Understand Glue + Athena?

---

## WEEK 8: Polish + Git + Documentation

**Goal**: All 5 projects have clean code, tests, README. GitHub is "hire-able".

- [ ] **Day 1**: Learn Git (Atlassian tutorial) — 1 hour
- [ ] **Day 1-3**: Polish all 5 projects:
  - [ ] Clean code (remove debug prints, add comments)
  - [ ] Add unit tests (pytest)
  - [ ] Rewrite README using Make a README template
  - [ ] Add data dictionary (document each column)
  - [ ] Ensure projects run in one command (reproducible)
- [ ] **Day 3-5**: GitHub Setup:
  - [ ] Create profile README (markdown file in repo named after your username)
  - [ ] Pin 5 best projects (Week 3, 4, 6, 7 projects + 1 bonus)
  - [ ] Add GitHub Actions (CI/CD that runs tests on every push)
  - [ ] Add badges (build status, license, tech stack)
- [ ] **Day 6-7**: Final Polish:
  - [ ] Review each project's README (recruiter should understand in 2 min)
  - [ ] Ensure code is clean (no passwords, no debug code)
  - [ ] All projects have clear "How to Run" section
  - [ ] Screenshot your GitHub profile (use as portfolio item)
- [ ] **End of Week**: GitHub is a 10/10. Every project is hire-able.

---

## WEEK 9: System Design + Mock Interviews Start

**Goal**: Internalize system design framework. Take 3 mocks.

- [ ] **Day 1-2**: Watch Exponent 'Data Systems Design' (system design framework) — 4 hours
- [ ] **Day 1-2**: Read ByteByteGo 'System Design Interview' Chapters 1-3 — 2 hours
- [ ] **Day 3-4**: Design 2 systems (sketch on paper, then Draw.io):
  - System 1: "Design a pipeline to ingest Stripe payments → analytics warehouse"
  - System 2: "Design real-time fraud detection (1M tx/day, alert within 1 min)"
- [ ] **Day 5-7**: Take 3 mock interviews:
  - [ ] **Mock 1 (Pramp)**: SQL technical interview (45 min, 4 problems)
  - [ ] **Mock 2 (Pramp)**: System design (45 min, 1 system design)
  - [ ] **Mock 3**: Full-loop simulation (SQL + system design + behavioral, 3 hours)
- [ ] **After Mocks**: Document performance:
  - [ ] Accuracy on SQL? Speed?
  - [ ] System design: clarity? Framework usage?
  - [ ] Identify 3 main weak areas for Week 11 focus
- [ ] **End of Week**: Framework internalized. 3 mocks completed. Know your weak spots.

---

## WEEK 10: More Mocks + SQL Speed Drills

**Goal**: 90%+ accuracy on Medium SQL. Weak areas partially addressed.

- [ ] **Day 1-3**: SQL Speed Drills:
  - [ ] Solve 5 Medium problems daily in timed 45-min sessions
  - [ ] Target: < 10 min per problem, 90%+ accuracy
  - [ ] Track: accuracy rate, speed, which topics are slow
- [ ] **Day 3-4**: Design 2 new systems (different scenarios):
  - System: "Netflix video playback event logging (100M users, 5B events/day)"
  - System: "E-commerce warehouse (100GB daily orders)"
- [ ] **Day 5-7**: Additional Mocks:
  - [ ] Take 2 more Pramp mocks (get feedback on weak areas)
  - [ ] Take 1 Exponent system design mock
- [ ] **Feedback Analysis**:
  - [ ] Review all mock feedback
  - [ ] Identify: SQL concepts to reinforce? Explanation clarity? Time management?
  - [ ] Document your 3 biggest weak areas for Week 11
- [ ] **End of Week**: 90%+ on Medium SQL consistently. System design framework solid.

---

## WEEK 11: Targeted Remediation + Applications

**Goal**: Fix weak areas. Send 50+ applications. Prepare for real interviews.

- [ ] **Day 1-3**: Deep-Dive on Weak Area #1:
  - [ ] Identify: What was the gap? (e.g., window functions still slow, system design missing trade-offs)
  - [ ] Find resources: Use Resource Dashboard to find alternative materials
  - [ ] Practice: 20+ problems or 3 additional designs on that topic
  - [ ] Re-do the mock question that stumped you
- [ ] **Day 4-5**: Deep-Dive on Weak Areas #2 & #3 (same approach)
- [ ] **Day 4-7**: Aggressive Applications:
  - [ ] Send 20-25 applications (Tier 1, 2, 3 mix)
  - [ ] Cold outreach: 3-5 LinkedIn messages daily to hiring managers
  - [ ] Research top 5 companies: interview format, tech stack, culture
  - [ ] Create "prep sheet" for each of 5 target companies
- [ ] **Behavioral Prep**:
  - [ ] Write down 5 STAR stories (Situation, Task, Action, Result)
  - [ ] Practice out loud (record yourself, listen back)
  - [ ] Each story: 2-3 minutes, quantified results, consulting focus
- [ ] **Additional Mocks**:
  - [ ] 2-3 more Pramp mocks (focus on specific weak areas)
- [ ] **End of Week**: 50+ applications sent. Weak areas addressed. 5 STAR stories polished.

---

## WEEK 12: Active Interviewing + Iterate

**Goal**: Land interviews. Convert them to offers.

- [ ] **Daily**: Light warm-up (2 SQL problems, timed, no learning)
- [ ] **Before Each Interview**: Review company-specific prep sheet (5-10 min)
- [ ] **During Interviews**: 
  - [ ] Lead with structure ("Here's my approach...")
  - [ ] Explain clearly (both code and design)
  - [ ] Ask good questions (shows interest + thoughtfulness)
- [ ] **After Each Interview**: Document immediately
  - [ ] All questions asked
  - [ ] Your answers (good + bad)
  - [ ] What you'd improve next time
- [ ] **Daily**: Continue applying (15-20 more applications)
- [ ] **Daily**: Cold outreach (3-5 more LinkedIn messages)
- [ ] **Weekly Iteration**:
  - [ ] Review interview performance (pattern matching)
  - [ ] Identify: are there topics that keep coming up?
  - [ ] Adjust prep for next interviews
- [ ] **By End of Week**:
  - [ ] 3-5 real interviews completed
  - [ ] 70+ total applications sent
  - [ ] 40+ cold outreach messages sent
  - [ ] Performance improving (fewer stumbles, better explanations)

---

## Final Checklist (Before You Start Interviews)

### Knowledge
- [ ] SQL: Solve Medium in < 10 min, 90% accuracy
- [ ] PySpark: Can write full ETL job without Googling common operations
- [ ] System Design: Can answer "Design pipeline for X" end-to-end in 45 min
- [ ] Data Modeling: Can design star schema for any domain
- [ ] AWS: Know S3, Glue, Redshift, Athena and when to use each

### Portfolio
- [ ] 5 GitHub projects complete + polished
- [ ] GitHub profile optimized (profile README, pinned projects)
- [ ] All projects have: working code, tests, comprehensive README
- [ ] All projects linked to resume/LinkedIn

### Soft Skills
- [ ] 5 STAR stories fully prepared + practiced
- [ ] Can explain your projects in 2 minutes each
- [ ] Can walk through system design with confidence
- [ ] Ready to discuss failures + learnings (shows maturity)

### Logistics
- [ ] Resume tailored per company tier
- [ ] LinkedIn profile updated with project links
- [ ] 50+ applications sent
- [ ] 3-5 target companies identified (high priority)
- [ ] Prep sheets created for each target company

---

## Success Metrics (You're Done When...)

✅ SQL speed: Solve Medium problems in < 10 min, 90%+ accuracy  
✅ PySpark: Write production code without constant Googling  
✅ System Design: Complete design in 45 min with clear trade-offs  
✅ Portfolio: 5 GitHub projects, all polished, recruiters understand them immediately  
✅ Interviews: 3-5 real interviews scheduled or completed  
✅ Applications: 70+ sent, getting responses (20% callback rate = 14 interviews)  
✅ Confidence: You know what you know. You can teach others.  
✅ Offers: 1-2 offers by end of Week 12 or first 2 weeks after

---

## Emergency Contact (If You Get Stuck)

1. **"I don't understand [concept]"** → Search Resource Dashboard, try different resource
2. **"I'm too slow on [problem type]"** → Spend 2x time on that type, use DataLemur contests
3. **"Mock went poorly"** → Document mistakes, identify pattern, do extra 2-3 mocks on that type
4. **"Not getting interview callbacks"** → Revise resume, improve cold outreach messaging, ensure GitHub is clean
5. **"System design doesn't click"** → Re-read Exponent + ByteByteGo, do 3 more design problems, watch video explanations

---

## Print This. Check Off. Execute.

**You have 12 weeks, 50+ resources, and a proven roadmap.**

**Stop planning. Start building.**

**Go.**

---

Last Updated: 2025  
Total Time Investment: 504 hours (6h × 7 days × 12 weeks)  
Expected Outcome: Data Engineer job offer, 60-80K+ entry level  
Your Effort: Everything. Your success depends on execution, not planning.

**See you on the other side. 🚀**
