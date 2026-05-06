# Weekly Resource Map — 12-Week Roadmap
## Which resources to use each week + how to sequence them

---

## WEEK 1: SQL Foundation — Joins, Aggregations, Window Functions

### Daily Schedule (6 hours/day)

| Time | Activity | Resource | Duration |
|------|----------|----------|----------|
| 8:00-9:00 AM | Read SQL Concept | Mode Analytics SQL Tutorial (JOINs section) | 1h |
| 9:00-11:30 AM | Practice Problems | DataLemur (4 Medium SQL problems) | 2.5h |
| 11:30 AM-12:00 PM | Review | DataLemur solutions + SQL Cheatsheet | 0.5h |
| 1:00-3:00 PM | Deep Dive | Analytics Vidhya Window Functions Guide | 2h |
| 3:00-5:30 PM | Practice Problems | DataLemur (3 window function problems) | 2.5h |
| 5:30-6:00 PM | Consolidate | Write 2-sentence explanation of each concept | 0.5h |

### Key Deliverables by End of Week 1
- [ ] Understand INNER/LEFT/RIGHT/FULL OUTER JOINs (can explain in 90 seconds)
- [ ] Solve Medium SQL in < 12 min
- [ ] ROW_NUMBER vs RANK vs DENSE_RANK fully internalized
- [ ] Solve 5 window function problems correctly

### Resource Priority
1. **Mode Analytics SQL Tutorial** (conceptual foundation) — 1 hour
2. **DataLemur** (problem practice) — 3 hours/day
3. **SQL Cheatsheet** (reference during practice) — ongoing
4. **Analytics Vidhya Window Functions** (clarity on concepts) — 2 hours mid-week

---

## WEEK 2: SQL Business Patterns — CTEs, Retention, Funnels, Date Logic

### Daily Schedule (6 hours/day)

| Time | Activity | Resource | Duration |
|------|----------|----------|----------|
| 8:00-9:30 AM | Learn CTE Pattern | Mode Analytics CTEs section + Analytics Vidhya CTE guide | 1.5h |
| 9:30 AM-12:30 PM | Practice CTEs | DataLemur (4 CTE problems) | 3h |
| 12:30-1:00 PM | Lunch | — | 0.5h |
| 1:00-3:00 PM | Learn Business Metrics | Mode Analytics Aggregations + custom retention tutorial | 2h |
| 3:00-5:30 PM | Practice Metrics | StrataScratch (3-4 cohort/retention/funnel problems) | 2.5h |
| 5:30-6:00 PM | Timed Mock | 4 problems in 45 min, explain each solution | 0.5h |

### Key Deliverables by End of Week 2
- [ ] Write complex queries using only CTEs (no subqueries)
- [ ] Build retention cohort query from scratch (no looking up pattern)
- [ ] Solve Medium SQL in < 10 min consistently
- [ ] Understand DATE_TRUNC, DATEDIFF, LAG/LEAD for time-series queries

### Resource Priority
1. **Mode Analytics** (CTE + Aggregation sections) — 3 hours
2. **DataLemur** (CTE problems) — 3 hours
3. **StrataScratch** (business pattern problems) — 2.5 hours
4. **SQL Cheatsheet** (reference) — ongoing

---

## WEEK 3: Python + Pandas — Data Transformation Fluency

### Daily Schedule (6 hours/day)

| Time | Activity | Resource | Duration |
|------|----------|----------|----------|
| 8:00-10:00 AM | Learn Python Basics | DataCamp 'Introduction to Python' | 2h |
| 10:00 AM-12:30 PM | Learn Pandas | DataCamp 'Data Manipulation with Pandas' | 2.5h |
| 12:30-1:00 PM | Lunch | — | 0.5h |
| 1:00-3:00 PM | Practice Pandas | StrataScratch (4 Easy pandas problems) | 2h |
| 3:00-5:00 PM | Build Project | Start Week 3 Pandas ETL project (pandas transformations) | 2h |
| 5:00-6:00 PM | Review + Commit | Push code to GitHub, document | 1h |

### Key Deliverables by End of Week 3
- [ ] Complete DataCamp Python + Pandas courses
- [ ] Solve Easy pandas problems in < 10 min
- [ ] Build functional pandas ETL script (read → clean → transform → write)
- [ ] GitHub repo with working code + README

### Resource Priority
1. **DataCamp** (structured Python + Pandas courses) — 4.5 hours
2. **StrataScratch Pandas** (practice problems) — 2 hours/day from Day 3 onwards
3. **Your Jupyter Notebook** (hands-on building) — 2 hours/day
4. **GitHub** (version control + portfolio) — 30 min/day

---

## WEEK 4: PySpark Fundamentals — RDD vs DataFrame, Transformations, Window Functions

### Daily Schedule (6 hours/day)

| Time | Activity | Resource | Duration |
|------|----------|----------|----------|
| 8:00-10:00 AM | PySpark Basics | Databricks Academy (Spark 3.0 Essential Training Intro) | 2h |
| 10:00 AM-12:30 PM | Code Along | Udemy 'Complete Hands-On Introduction to Apache Spark' (Frank Kane) | 2.5h |
| 12:30-1:00 PM | Lunch | — | 0.5h |
| 1:00-3:00 PM | Learn Transformations | Databricks Academy + Frank Kane Course (Sections 2-3) | 2h |
| 3:00-5:30 PM | Build Week 4 Project | Start Spark ETL (read CSV → groupBy → agg → write Parquet) | 2.5h |
| 5:30-6:00 PM | Commit + Document | GitHub push, document DAG | 0.5h |

### Key Deliverables by End of Week 4
- [ ] Understand RDD vs DataFrame (can articulate why DF is better)
- [ ] Spark job that reads data → filters → groupBy → outputs Parquet
- [ ] Can explain: lazy evaluation, DAG, shuffles, caching
- [ ] GitHub project with working Spark job + README

### Resource Priority
1. **Databricks Academy** (free, official training) — 4 hours
2. **Frank Kane Udemy** (Sections 1-3, foundational) — 2.5 hours
3. **Your Jupyter Notebook + Spark** (hands-on) — 2.5 hours/day
4. **PySpark Cheatsheet** (reference during coding) — ongoing

---

## WEEK 5: Data Modeling + Schema Design — Star Schema, Normalization, SCD

### Daily Schedule (6 hours/day)

| Time | Activity | Resource | Duration |
|------|----------|----------|----------|
| 8:00-10:00 AM | Learn Star Schema | Udemy 'Design Data Warehouse' (Srinivas Reddy) Sections 1-2 | 2h |
| 10:00 AM-12:00 PM | Design 3 Schemas | Whiteboard 3 star schemas (e-commerce, SaaS, Healthcare) | 2h |
| 12:00-1:00 PM | Lunch | — | 1h |
| 1:00-3:00 PM | Deep Reading | Kimball Book Chapter 1-3 (dimension design) | 2h |
| 3:00-5:30 PM | Build Project | Design Week 5 schema: Draw ER diagram, document grain + dimensions | 2.5h |
| 5:30-6:00 PM | Commit + Review | Take screenshots, add to GitHub portfolio | 0.5h |

### Key Deliverables by End of Week 5
- [ ] Design 3 complete star schemas from scratch
- [ ] Understand grain, dimensions, fact tables, degenerate dimensions
- [ ] Know SCD Type 1 vs Type 2 (can decide for each attribute)
- [ ] GitHub project with documented schema design

### Resource Priority
1. **Udemy 'Design Data Warehouse' (Srinivas Reddy)** — 4-6 hours
2. **Kimball 'Data Warehouse Toolkit' Book** — 2 hours (Chapters 1-3)
3. **Draw.io** (create ER diagrams) — 2.5 hours
4. **Whiteboard + Paper** (design by hand first) — 2 hours

---

## WEEK 6: ETL/ELT Pipelines + Orchestration — Airflow, Data Quality, Validation

### Daily Schedule (6 hours/day)

| Time | Activity | Resource | Duration |
|------|----------|----------|----------|
| 8:00-10:00 AM | Learn Airflow | Udemy 'Complete Hands-On Introduction to Apache Airflow' (Marc Lamberti) Sections 1-2 | 2h |
| 10:00 AM-12:00 PM | Code Along | Udemy Sections 3-4 (DAG definition, operators) | 2h |
| 12:00-1:00 PM | Lunch | — | 1h |
| 1:00-3:00 PM | Learn Data Quality | Great Expectations official tutorial | 2h |
| 3:00-5:30 PM | Build Week 6 Project | Airflow DAG + Spark job + data quality tests | 2.5h |
| 5:30-6:00 PM | Commit + Document | GitHub push, document DAG structure + failure handling | 0.5h |

### Key Deliverables by End of Week 6
- [ ] Working Airflow DAG with 4 tasks (extract → transform → validate → load)
- [ ] Implement retry logic + SLA alerts
- [ ] Data quality tests (row count, completeness, uniqueness, referential integrity)
- [ ] GitHub project with DAG code, Spark job, README explaining pipeline

### Resource Priority
1. **Udemy Marc Lamberti 'Apache Airflow'** — 4 hours
2. **Great Expectations Tutorial** — 2 hours
3. **Airflow Official Docs** (reference during coding) — ongoing
4. **Your Local Airflow** (hands-on DAG building) — 2.5 hours

---

## WEEK 7: Cloud Services Deep-Dive — AWS (S3, Glue, Redshift, Athena)

### Daily Schedule (6 hours/day)

| Time | Activity | Resource | Duration |
|------|----------|----------|----------|
| 8:00-10:00 AM | Learn AWS | Udemy 'AWS Certified Data Engineer Associate' (Stephane Maarek) Sections 1-2 | 2h |
| 10:00 AM-12:00 PM | S3 + Glue | Stephane Maarek Sections 3-4 | 2h |
| 12:00-1:00 PM | Lunch | — | 1h |
| 1:00-3:00 PM | Hands-On | Create S3 bucket, upload Parquet, run Glue Crawler, query with Athena | 2h |
| 3:00-5:30 PM | Build Week 7 Project | Implement medallion architecture (Bronze/Silver/Gold on S3) | 2.5h |
| 5:30-6:00 PM | Commit + Document | Architecture diagram + cost notes | 0.5h |

### Key Deliverables by End of Week 7
- [ ] AWS free tier account set up
- [ ] Understanding of S3 partitioning, Glue Crawlers, Athena query performance
- [ ] Redshift knowledge (distribution keys, sort keys, COPY command)
- [ ] GitHub project: medallion architecture on S3 with cost documentation

### Resource Priority
1. **Udemy Stephane Maarek** (comprehensive AWS) — 4-6 hours
2. **AWS Free Tier + Console** (hands-on practice) — 2 hours
3. **Draw.io** (architecture diagrams) — 0.5 hours
4. **AWS Official Docs** (reference for service details) — ongoing

---

## WEEK 8: Version Control + Production Best Practices — Git, Testing, Documentation

### Daily Schedule (6 hours/day)

| Time | Activity | Resource | Duration |
|------|----------|----------|----------|
| 8:00-9:00 AM | Learn Git | Atlassian Git Tutorials ('Getting Started' + 'Collaborating') | 1h |
| 9:00 AM-12:00 PM | Polish Projects | Apply Git workflow to all 5 projects (branches, PRs, commits) | 3h |
| 12:00-1:00 PM | Lunch | — | 1h |
| 1:00-3:00 PM | Write Tests | Add pytest + Great Expectations to Week 6 Airflow project | 2h |
| 3:00-5:30 PM | Documentation | Rewrite READMEs for all 5 projects (use Make a README template) | 2.5h |
| 5:30-6:00 PM | GitHub Setup | Create profile README, pin 5 best projects, enable Actions | 0.5h |

### Key Deliverables by End of Week 8
- [ ] All 5 GitHub projects have: clean code, tests, comprehensive README, CI/CD
- [ ] GitHub profile optimized (profile README, pinned projects, badges)
- [ ] Understanding of Git workflow (branches, PRs, commits)
- [ ] Portfolio is "hire-able" (recruiter can understand projects in 2 minutes)

### Resource Priority
1. **Atlassian Git Tutorial** — 1 hour
2. **Make a README guide** — 2 hours (reference)
3. **Your projects** (refactoring + documentation) — 3 hours
4. **GitHub Actions** (enable CI/CD) — 1 hour

---

## WEEK 9: System Design Fundamentals — Framework + Architecture Design

### Daily Schedule (6 hours/day)

| Time | Activity | Resource | Duration |
|------|----------|----------|----------|
| 8:00-10:00 AM | Learn Framework | Exponent 'Data Systems Design' videos (framework intro) | 2h |
| 10:00 AM-12:00 PM | Architecture Patterns | ByteByteGo 'System Design Interview' chapters 1-3 | 2h |
| 12:00-1:00 PM | Lunch | — | 1h |
| 1:00-3:00 PM | Design Practice | Practice 2 systems (Stripe payments pipeline + real-time fraud detection) | 2h |
| 3:00-5:30 PM | Draw Diagrams | Use Draw.io to create architecture diagrams for both systems | 2.5h |
| 5:30-6:00 PM | Retrospective | Write down framework + checklist for system design | 0.5h |

### Key Deliverables by End of Week 9
- [ ] System design framework internalized (clarify → estimate → propose → trade-offs → failure modes)
- [ ] Design 2 complete data pipelines end-to-end
- [ ] Can articulate trade-offs (Spark vs Flink, Parquet vs CSV, Redshift vs Athena)
- [ ] Architecture diagrams for both designs

### Resource Priority
1. **Exponent Data Systems Design** — 2 hours (framework foundation)
2. **ByteByteGo 'System Design'** — 2 hours (patterns + concepts)
3. **Draw.io** (visualizing architectures) — 2.5 hours
4. **AWS/Spark/Airflow Official Docs** (reference during design) — ongoing

---

## WEEK 10: Mock Interviews Begin — SQL + Design + Behavioral

### Daily Schedule (6 hours/day)

| Time | Activity | Resource | Duration |
|------|----------|----------|----------|
| **Day 1-2** | SQL Sprint | DataLemur (5 Medium + 3 Hard in timed 90-min sessions) | 3h/day |
| **Day 1-2** | Review | DataLemur solutions, explain out loud | 1h/day |
| **Day 3-4** | System Design | Exponent practice problems (2 different systems) | 3h/day |
| **Day 3-4** | Diagram | Draw.io architecture for each design | 1h/day |
| **Day 5-6** | Mock Interview | Pramp (2 SQL mock interviews with feedback) | 2h/day |
| **Day 5-6** | Analysis | Analyze mock performance, identify gaps | 1h/day |
| **Day 7** | Full Loop | Full mock interview simulation (SQL + system design + behavioral) | 3h |
| **Day 7** | Retrospective | Document performance, prioritize improvements | 1h |

### Key Deliverables by End of Week 10
- [ ] 90%+ accuracy on Medium SQL problems (timed)
- [ ] 70%+ accuracy on Hard SQL problems
- [ ] 2 complete system design interviews practiced
- [ ] 2 Pramp mocks completed (get feedback)
- [ ] 1 full-loop mock completed
- [ ] Identified 3 main weak areas for Week 11 focus

### Resource Priority
1. **DataLemur Contests** — 3 hours (timed speed building)
2. **Exponent System Design** — 3 hours (practice problems)
3. **Pramp** — 2 hours (real mock interviews)
4. **Your own retrospectives** — 2 hours (identifying gaps)

---

## WEEK 11: Targeted Remediation + Aggressive Applications

### Daily Schedule (6 hours/day)

| Time | Activity | Resource | Duration |
|------|----------|----------|----------|
| **Day 1-3** | Fix Gaps | Deep-dive on 3 weak areas (use specific resources based on gaps) | 2.5h/day |
| **Day 1-3** | Redo Problems | Re-solve mock questions that stumped you | 1h/day |
| **Day 1-3** | Continue Mocks | 1 more Pramp mock per day | 1h/day |
| **Day 4-5** | Applications | 15-20 applications sent (use job search templates) | 2.5h/day |
| **Day 4-5** | Cold Outreach | 3-5 LinkedIn messages daily to hiring managers | 1h/day |
| **Day 4-5** | Resume Tailoring | Customize resume per company tier | 1h/day |
| **Day 6-7** | Research | Deep-dive on top 5 target companies (interview format, tech stack) | 2h/day |
| **Day 6-7** | STAR Stories | Practice 5 behavioral stories out loud (record yourself) | 1h/day |

### Key Deliverables by End of Week 11
- [ ] 50+ applications sent
- [ ] 20+ cold outreach messages sent
- [ ] 5 STAR stories polished and practiced
- [ ] Specific prep sheet created for each of your 5 target companies
- [ ] 3-4 additional mocks completed (specific to weak areas)
- [ ] Resume + portfolio link ready for interviews

### Resource Priority
1. **Specific Resource for Gap #1, #2, #3** (depends on your weak areas from Week 10)
2. **Pramp** — 1 hour/day (continued practice)
3. **Job Search Strategy YouTube/Medium** — 1-2 hours
4. **Behavioral Exponent** — 1 hour (STAR story practice)
5. **Your applications + outreach** — 3 hours/day

---

## WEEK 12: Active Interviewing + Iterate

### Daily Schedule (4-5 hours/day active + applications ongoing)

| Time | Activity | Resource | Duration |
|------|----------|----------|----------|
| **Daily** | Light Warm-Up | 2 Medium SQL problems (timed, no learning) | 0.5h |
| **Daily** | Prep Before Interviews | Review company-specific prep sheet | 0.25h |
| **3-5 Interviews This Week** | Real Interviews | Use what you've learned; explain clearly; ask good questions | 1-1.5h each |
| **After Each Interview** | Document | Write down all questions, your answers, what you'd improve | 0.5h |
| **Daily** | Continue Applications | 15-20 more applications | 2h |
| **Daily** | Cold Outreach | 3-5 more LinkedIn messages | 0.5h |
| **Weekly** | Feedback Loop | Review interview performance, identify patterns, adjust | 1h |

### Key Deliverables by End of Week 12
- [ ] 3-5 real interviews completed
- [ ] 70+ total applications sent
- [ ] 40+ LinkedIn cold outreach messages sent
- [ ] Clear performance trends identified (what's working, what needs fixing)
- [ ] Offers on horizon (typical lag is 2-3 weeks from final interview)

### Resource Priority
1. **Your company-specific prep sheets** (review before each interview)
2. **Your interview reflection notes** (learn from each one)
3. **Job search momentum** (keep applications flowing)
4. **Your GitHub + resume** (if you get interviews, it's already validated)

---

## Resource Quality Tiers (TL;DR)

### Tier 1 — MUST USE (highest ROI)
- **DataLemur** (SQL problems + patterns)
- **Databricks Academy** (free PySpark)
- **Udemy Courses** ($15-50 each, worth it: Frank Kane Spark, Marc Lamberti Airflow, Stephane Maarek AWS)
- **Pramp** (real mock interviews)
- **Your own projects** (GitHub portfolio)

### Tier 2 — STRONGLY RECOMMENDED
- **Mode Analytics SQL Tutorial** (conceptual foundation)
- **StrataScratch** (1000+ problems, great explanations)
- **DataCamp** (structured learning, but expensive if not on sale)
- **Exponent** (system design + behavioral)
- **Great Expectations** (data quality)

### Tier 3 — REFERENCE / BACKUP
- **AWS Official Docs** (reference when needed)
- **Kimball Book** (authoritative but dry)
- **YouTube tutorials** (backup if primary resources are blocked)
- **GitHub cheatsheets** (quick syntax lookup)

---

## How to Optimize Your Learning

### Do This
✅ Follow the weekly resource map strictly (no jumping around)
✅ Spend 70% on practice problems (DataLemur, StrataScratch)
✅ Spend 20% on conceptual learning (tutorials, courses)
✅ Spend 10% on building projects (GitHub portfolio)
✅ Use resources in order of effectiveness (Tier 1 > Tier 2 > Tier 3)

### Don't Do This
❌ Watch 10 hours of YouTube tutorials without solving problems
❌ Jump between platforms (stick with DataLemur for SQL, Databricks for Spark)
❌ Skip writing code (only watching is useless)
❌ Neglect Git + GitHub (portfolio > knowledge)
❌ Cram Week 12 (mocks and interviews are your learning tool Week 9-12)

---

## Resource Budget (Optional — If Paying)

| Resource | Cost | When | ROI |
|----------|------|------|-----|
| Udemy Spark | $15 | Week 4 | 10/10 (best course) |
| Udemy Airflow | $15 | Week 6 | 10/10 (production-ready) |
| Udemy AWS DE | $15 | Week 7 | 10/10 (certification + knowledge) |
| DataLemur Unlimited | $20/mo | Weeks 1-2, 7, 10, 11 | 9/10 (interview prep) |
| StrataScratch Unlimited | $20/mo | Weeks 1-3 | 8/10 (more problems, good explanations) |
| DataCamp Monthly | $35/mo | Weeks 2-3 | 7/10 (good but pricey) |
| Exponent | $25-30/mo | Weeks 9-11 | 9/10 (system design + behavioral) |
| **Total (Full Month)** | **~$145** | Spread across 12 weeks | **9/10 overall** |

**Pro Tip**: Buy Udemy courses only when they're $15 (they go on sale every week). Never pay full price.

---

## Final Checklist — Before You Start

- [ ] Create AWS free tier account (free $200 credit)
- [ ] Create/update GitHub account
- [ ] Install Jupyter, Python 3.9+, Spark 3.x, Airflow locally (or use free online platforms)
- [ ] Bookmark all Tier 1 resources
- [ ] Create a study schedule in your calendar (6-8 hours daily, 7 days/week)
- [ ] Tell someone your goal (accountability matters)
- [ ] Set Week 1 Day 1 task: "Complete Mode Analytics SQL Tutorial + solve 6 DataLemur problems"

**You're ready. Now execute.**
