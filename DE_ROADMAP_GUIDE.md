# 12-Week Data Engineering Interview Prep — Complete Guide
## Entry-Level Associate Data Engineer (IBM CIC, Accenture, Deloitte, EY)

---

## Quick Start
1. **Import the roadmap component** (`de-roadmap.jsx`) into your study tool or run it locally
2. **Week 1-4**: Master SQL, Python, PySpark fundamentals
3. **Week 5-8**: Build 3 portfolio projects and learn AWS/data modeling
4. **Week 9-12**: Mock interviews, system design, and aggressive job applications

**Timeline**: 6–8 hours daily, 7 days a week. Non-negotiable.

---

## The 5 SQL Patterns You MUST Master

### 1. Window Functions (70% of SQL screens)
```sql
-- ROW_NUMBER / RANK / DENSE_RANK
SELECT user_id, product, price,
  ROW_NUMBER() OVER (PARTITION BY user_id ORDER BY price DESC) AS rank_in_user
FROM purchases;

-- LAG / LEAD (previous/next row)
SELECT date, revenue,
  LAG(revenue) OVER (ORDER BY date) AS prev_revenue,
  revenue - LAG(revenue) OVER (ORDER BY date) AS day_change
FROM daily_sales;

-- Running total
SELECT date, revenue,
  SUM(revenue) OVER (ORDER BY date ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW) AS cumulative_revenue
FROM daily_sales;
```

**Where it appears**: "2nd highest salary", "top 3 per group", "consecutive active days", "running totals"

### 2. CTEs (Clean, readable queries)
```sql
WITH monthly_sales AS (
  SELECT DATE_TRUNC(order_date, 'MONTH') AS month, SUM(amount) AS revenue
  FROM orders
  GROUP BY 1
),
yoy_comparison AS (
  SELECT 
    month,
    revenue,
    LAG(revenue) OVER (ORDER BY month) AS prev_month_revenue,
    (revenue - LAG(revenue) OVER (ORDER BY month)) / LAG(revenue) OVER (ORDER BY month) AS mom_growth
  FROM monthly_sales
)
SELECT * FROM yoy_comparison WHERE mom_growth > 0.1;
```

**Why**: Interviewers explicitly prefer CTEs over subqueries. It signals seniority.

### 3. Funnel & Conversion Analysis
```sql
WITH events AS (
  SELECT user_id, event_type, created_at FROM events WHERE created_at >= CURRENT_DATE - 30
),
step1 AS (
  SELECT COUNT(DISTINCT user_id) AS users_viewed
  FROM events WHERE event_type = 'page_view'
),
step2 AS (
  SELECT COUNT(DISTINCT user_id) AS users_added_to_cart
  FROM events WHERE event_type = 'add_to_cart'
),
step3 AS (
  SELECT COUNT(DISTINCT user_id) AS users_purchased
  FROM events WHERE event_type = 'purchase'
)
SELECT 
  (SELECT users_added_to_cart FROM step2) / (SELECT users_viewed FROM step1) AS view_to_cart_rate,
  (SELECT users_purchased FROM step3) / (SELECT users_added_to_cart FROM step2) AS cart_to_purchase_rate;
```

### 4. Cohort Retention
```sql
WITH user_first_activity AS (
  SELECT user_id, MIN(DATE(created_at)) AS first_activity_date
  FROM user_activity
  GROUP BY user_id
),
cohort_data AS (
  SELECT 
    ufa.user_id,
    ufa.first_activity_date,
    DATE(ua.created_at) AS activity_date,
    DATE_DIFF(DATE(ua.created_at), ufa.first_activity_date, DAY) / 7 AS week_number
  FROM user_activity ua
  JOIN user_first_activity ufa ON ua.user_id = ufa.user_id
)
SELECT 
  DATE_TRUNC(first_activity_date, 'WEEK') AS cohort_week,
  week_number,
  COUNT(DISTINCT user_id) AS users_active
FROM cohort_data
GROUP BY cohort_week, week_number
ORDER BY cohort_week, week_number;
```

### 5. Multi-Step Aggregations with Conditions
```sql
-- CASE WHEN inside aggregates
SELECT 
  DATE_TRUNC(order_date, 'MONTH') AS month,
  COUNT(CASE WHEN status = 'completed' THEN 1 END) AS completed_orders,
  COUNT(CASE WHEN status = 'cancelled' THEN 1 END) AS cancelled_orders,
  SUM(CASE WHEN status = 'completed' THEN amount ELSE 0 END) AS completed_revenue
FROM orders
GROUP BY 1;
```

---

## The 7 PySpark Patterns You MUST Know

### 1. Read + Filter + Select
```python
from pyspark.sql import SparkSession
from pyspark.sql.functions import col, when

spark = SparkSession.builder.appName("ETL").getOrCreate()
df = spark.read.parquet("s3://bucket/data/")
df_filtered = df.filter((col("revenue") > 100) & (col("region") == "US"))
df_selected = df_filtered.select("user_id", "product", "revenue")
df_selected.write.mode("overwrite").parquet("s3://bucket/processed/")
```

### 2. GroupBy + Agg
```python
from pyspark.sql.functions import sum, count, mean, max

df.groupBy("category", "region") \
  .agg(
    count("order_id").alias("order_count"),
    sum("revenue").alias("total_revenue"),
    mean("revenue").alias("avg_order_value"),
    max("revenue").alias("max_order_value")
  ) \
  .orderBy(col("total_revenue").desc()) \
  .show()
```

### 3. Window Functions (Top-N per Group)
```python
from pyspark.sql.window import Window
from pyspark.sql.functions import row_number, rank, dense_rank

w = Window.partitionBy("category").orderBy(col("revenue").desc())
df_ranked = df.withColumn("rank", row_number().over(w))
top3_per_category = df_ranked.filter(col("rank") <= 3)
```

### 4. Join Operations
```python
orders = spark.read.parquet("s3://bucket/orders/")
customers = spark.read.parquet("s3://bucket/customers/")

# Left join
orders.join(customers, on="customer_id", how="left") \
  .select("order_id", "customer_name", "order_amount")

# Broadcast join (customers table < 2GB)
orders.join(broadcast(customers), on="customer_id", how="left")
```

### 5. Deduplication
```python
# Method 1: row_number
w = Window.partitionBy("email").orderBy(col("created_at"))
df_dedup = df.withColumn("rn", row_number().over(w)).filter(col("rn") == 1)

# Method 2: dropDuplicates
df_dedup = df.dropDuplicates(["email"])
```

### 6. Date Operations
```python
from pyspark.sql.functions import date_format, year, month, dayofweek, datediff, unix_timestamp

df_with_features = df.withColumn(
    "year", year(col("created_at"))
  ).withColumn(
    "month", month(col("created_at"))
  ).withColumn(
    "day_of_week", dayofweek(col("created_at"))
  ).withColumn(
    "days_since_created", datediff(col("current_date"), col("created_at"))
  )
```

### 7. Cache + Persist (Performance Optimization)
```python
# Cache (MEMORY_ONLY): fast, but spills to disk if needed
df_large = spark.read.parquet("huge_file.parquet")
df_large.cache()  # equivalent to .persist(StorageLevel.MEMORY_ONLY)

# Then use df_large multiple times without re-reading

# Persist (other storage levels)
df_large.persist(StorageLevel.MEMORY_AND_DISK)  # spill to disk if out of memory
df_large.persist(StorageLevel.DISK_ONLY)  # for very large datasets

# Always unpersist when done
df_large.unpersist()
```

---

## The 5 Portfolio Projects (Required for Offers)

### Project 1: Pandas ETL Pipeline (Week 3)
**What**: Ingest messy data → clean → transform → output

**Stack**: Python, pandas, numpy, CSV

**Spec**:
- Download a Kaggle dataset (Telco Churn, E-commerce Orders, or similar)
- Write Python script that:
  1. Reads CSV with `pd.read_csv()`
  2. Handles missing data (dropna/fillna with strategy)
  3. Creates derived features (e.g., tenure_months from tenure_days)
  4. Handles dates (parse, extract month/year)
  5. Outputs clean CSV
- Add data quality checks: row count, missing value counts, data type validation
- Push to GitHub with README explaining each transformation

**Interview talking point**: "I built a Python ETL that cleaned 100K rows, validating data quality at each step."

---

### Project 2: Spark ETL Pipeline (Week 4)
**What**: Scale the pandas pipeline to distributed computing with PySpark

**Stack**: PySpark, Spark SQL, S3, Parquet, Docker

**Spec**:
- Build Spark job that reads Parquet from S3 (or local)
- Apply transformations:
  1. Filter invalid records
  2. Create window-function aggregations (e.g., rank within groups)
  3. Broadcast-join with a dimension table
  4. Output to Parquet with partitioning by date
- Include: schema definition, explicit column selection, cache optimization
- Document: why you chose Parquet over CSV, how partitioning works, where shuffles happen
- Time the job: measure execution time, document bottlenecks

**Interview talking point**: "I built a Spark pipeline handling 1GB datasets in < 5 min using broadcast joins and smart partitioning."

---

### Project 3: Airflow ETL + Data Validation (Week 6)
**What**: Production-grade pipeline with orchestration and quality gates

**Stack**: Apache Airflow, AWS S3/Glue/Redshift (or local equivalent), dbt tests, Great Expectations

**Spec**:
- Build Airflow DAG with 4 tasks:
  1. Extract (read from API or S3)
  2. Transform (Spark job or SQL)
  3. Validate (dbt tests or Great Expectations)
  4. Load (write to Redshift or local DB)
- Include failure handling:
  - Retry failed tasks (3x with exponential backoff)
  - Alert on SLA miss (Slack notification)
  - Implement idempotency (same task run 2x = same result)
- Data quality tests:
  - Row count validation (did we get expected rows?)
  - Uniqueness check (no duplicates in ID field)
  - Completeness check (critical columns populated)
  - Referential integrity (foreign keys exist)
- Document: how to backfill if pipeline fails, failure modes, monitoring approach

**Interview talking point**: "I built a production Airflow pipeline with data quality gates that processes 1M rows daily with zero failures in last 30 days."

---

### Project 4: Data Warehouse Schema Design (Week 5)
**What**: Design a complete star schema for a real business domain

**Stack**: SQL, Redshift/Postgres, documentation

**Spec**:
- Pick a domain: e-commerce, SaaS, fintech, HR
- Design star schema:
  1. Fact table (grain = one row per transaction/event)
  2. Dimension tables (users, products, dates, geography)
  3. Correctly identify surrogate keys vs natural keys
- Include SCD strategy:
  - SCD Type 1 for fast-changing attributes (price)
  - SCD Type 2 for slowly changing attributes (address, status) with effective dating
- Document:
  - Why this grain?
  - Why these dimensions?
  - How does partitioning support queries?
  - What queries does this design enable efficiently?
- Optional: implement actual schema in Postgres, load sample data, write 5 analytical queries

**Interview talking point**: "I designed a star schema supporting 100M+ fact rows with SCD Type 2 for historical analysis."

---

### Project 5: AWS Data Lake with Medallion Architecture (Week 7)
**What**: Complete data lake on S3 following medallion (Bronze/Silver/Gold) pattern

**Stack**: AWS S3, Glue, Athena, IAM, Terraform

**Spec**:
- Architecture:
  - Bronze layer: raw data (JSON/CSV) ingested as-is
  - Silver layer: cleaned data (deduped, typed, deduplicated) in Parquet
  - Gold layer: business-ready aggregations
- Infrastructure as Code: use Terraform to provision S3 buckets, partitioning structure
- Implement: Glue Crawlers to auto-discover schema
- Data quality: Great Expectations tests at Silver layer
- Query layer: Athena queries on Gold layer with cost documentation
- Document: lifecycle policy (move old data to Glacier after 90 days), encryption (KMS), access control (IAM roles)

**Interview talking point**: "I designed a scalable data lake on S3 with Bronze/Silver/Gold layers, reducing analytics query costs by 60% through partitioning and format optimization."

---

## The 4 AWS Services You MUST Know

### 1. S3 — Data Lake Foundation
- **When**: Store any data, at any scale, cheaply
- **Cost**: $0.023/GB/month storage, ~$0.0007/GB retrieval
- **Key concepts**:
  - Partitioning: `s3://bucket/year=2025/month=01/day=15/data.parquet` prevents full-table scans
  - Lifecycle: transition old data to Glacier after 90 days
  - Encryption: SSE-S3 (default), SSE-KMS (for compliance)
- **Interview Q**: "How would you optimize costs for an 1TB daily data lake?"
  - Answer: "Partition by date, use Parquet (columnar, compressed), transition 90-day-old data to Glacier"

### 2. AWS Glue — Serverless ETL
- **When**: Need to transform data without managing Spark cluster
- **Key concepts**:
  - Crawlers auto-discover schema from S3
  - Glue ETL jobs = serverless Spark
  - Data Catalog = Hive metastore (Athena/Redshift Spectrum use it for queries)
  - Job bookmarks = automatic incremental load tracking
- **Interview Q**: "How would you implement incremental loads?"
  - Answer: "Use Glue job bookmarks to track processed files, only transform new files since last run"

### 3. Redshift — Analytics Data Warehouse
- **When**: Need SQL interface for analytics queries on 100GB+
- **Key concepts**:
  - Distribution keys: minimize shuffle cost (e.g., distribute by customer_id)
  - Sort keys: if queries always filter by date, make date a sort key
  - COPY from S3: load Parquet/CSV with parallelization
- **Interview Q**: "Design a Redshift schema for e-commerce analytics"
  - Answer: "Fact table (grain=order_line), distributed by customer_id, sorted by order_date. Dimensions: customers, products, dates. Query: 'sales by product_id' uses sort key, no shuffle"

### 4. Athena — Serverless SQL on S3
- **When**: Ad-hoc queries without loading data into warehouse
- **Cost**: $6.25 per TB scanned (optimize by partitioning, columnar format, column selection)
- **Use case**: "We have 100TB in S3. Can we query it without buying a Redshift cluster?"
  - Answer: "Yes, use Athena. Query S3 directly via Hive SQL. Partition by date + use Parquet for cost-efficiency"

---

## The System Design Framework (45-minute rounds)

### Step 1: Clarify Requirements (5 min)
- **Volume**: GB/day? Queries per second?
- **Velocity**: Batch or streaming? SLA (must finish by 9 AM)?
- **Variety**: CSV, JSON, Parquet, API?
- **Retention**: Keep data 1 year or 7 days?
- **Budget**: Cost-optimized or performance-optimized?
- **Compliance**: GDPR, HIPAA, or none?

### Step 2: Estimate Scale (5 min)
Example: "100GB daily JSON logs"
- 100 GB/day = 100,000 MB/day
- If ingest 8 hours: 100,000 MB / (8 × 60 min) = ~208 MB/min = ~3.5 MB/sec
- If partition by date: 1 day of queries only scan 1 day of data (vs all data)

### Step 3: Propose Architecture (20 min)
```
Source API → Ingestion → Storage → Processing → Serving → Monitoring
   ↓             ↓          ↓          ↓           ↓          ↓
 Stripe      Firehose     S3       Glue/Spark  Redshift   CloudWatch
 Kafka       Kinesis    Iceberg    PySpark    Athena     DataDog
             Lambda                Flink      BigQuery   Prometheus
```

### Step 4: Discuss Trade-offs (10 min)
**Why Spark over Flink?**
- Spark: batch + streaming, easier to use, slower latency (mini-batch)
- Flink: pure streaming, lower latency, steeper learning curve

**Why Parquet over CSV?**
- Parquet: columnar (90% storage savings), compressed, query subset of columns
- CSV: human-readable, easier to debug, 10x larger

**Why Redshift over Athena?**
- Redshift: pre-loaded, high concurrency, expensive ($1-5K/month)
- Athena: pay-per-query, low concurrency, cheap for ad-hoc

### Step 5: Failure Modes (5 min)
- **Network outage**: retry with exponential backoff, alert after 3 failures
- **Schema drift**: validate schema, fail loudly, don't corrupt downstream
- **Late data**: accept data 24 hours late, reprocess partitions
- **Out of memory**: reduce batch size, increase partitions, add executors

---

## The 20 SQL Interview Questions (Practice These)

1. **2nd highest salary** (DENSE_RANK)
2. **Top 3 products per category** (ROW_NUMBER, window function)
3. **Customer churn** (LEFT JOIN to find users never active again)
4. **Monthly retention cohort** (self-join on user_id with date ranges)
5. **Funnel conversion** (CTEs for each step, calculate conversion %)
6. **Day-7 retention** (users active on day 1 AND day 7)
7. **Consecutive active days** (LAG + date arithmetic)
8. **Month-over-month growth** (LAG with window function)
9. **Duplicate detection** (GROUP BY with HAVING COUNT > 1)
10. **Last-touch attribution** (window function to rank events by time)
11. **Running total** (SUM over window with ORDER BY and ROWS frame)
12. **Users who did event A then event B within 7 days** (self-join on events + date filter)
13. **Overlapping date ranges** (complex join + case logic)
14. **Median without built-in** (PERCENTILE_CONT or manual sorting)
15. **Active users per day** (COUNT(DISTINCT) with date grouping)
16. **Revenue per customer segment** (GROUP BY + CASE WHEN)
17. **Churn rate by cohort** (retention cohort + calculate %)
18. **Customer lifetime value** (SUM of all orders per customer, window function for ranking)
19. **Product with most ratings** (GROUP BY + aggregation + ORDER BY DESC LIMIT 1)
20. **Users who never made a purchase** (LEFT ANTI JOIN)

---

## Application Strategy (Weeks 10-12)

### Tier 1 (Dream Companies) — 2-3 applications
- FAANG (Facebook/Meta, Google, Amazon, Microsoft, Apple)
- Top tech (Airbnb, DoorDash, Uber, Stripe, Figma)

### Tier 2 (Strong Fit) — 5-7 applications
- IBM Consulting, Accenture, Deloitte, EY
- Mid-size tech (Databricks, Wiz, Figma, Rippling)
- Analytics-focused startups

### Tier 3 (Safety) — 3-5 applications
- Local companies, slower-growth startups
- These are your "guaranteed interview" slots

### Cold Outreach Template
```
Subject: Data Engineer at [Company] — [Your GitHub link]

Hi [Name],

I'm [your name], preparing for a data engineering role. I've built [specific project: 
Airflow pipeline processing 1M rows daily with data validation]. 

I'd value a 15-min chat about [Company]'s data stack:
→ GitHub: github.com/[yourname]/[project]
→ Brief demo: [Loom link, 2 min]

Would you have 15 min next week?

Thanks,
[Name]
```

---

## Resume Checklist (Before Sending)

- [ ] Include GitHub project links in header or Featured section
- [ ] Quantify every accomplishment: "Reduced query latency by 40%" not "optimized query"
- [ ] Use consulting language: "data lake design that supports 100M daily events" vs "worked on data stuff"
- [ ] Include: SQL, Python, PySpark, Airflow, AWS/Azure/GCP, data modeling
- [ ] Highlight one portfolio project prominently: "Built Airflow pipeline (GitHub link)"
- [ ] Tailor per company: emphasize consulting projects for Deloitte, ML data for startups

---

## Interview Prep Checklist (Before Each Interview)

- [ ] Review company-specific prep sheet (5 min)
- [ ] Review your 5 STAR stories (5 min)
- [ ] Solve 1 SQL problem (10 min, to warm up)
- [ ] Take a walk, hydrate, sleep well night before
- [ ] Have pen + paper for sketching architecture or SQL
- [ ] Know: company's tech stack, recent product launches, why you want the role

---

## Common Interview Questions You WILL Get

### SQL Round
- "Solve this funnel problem" (CTEs + conversion rate)
- "Write a query to find [X]" (mostly window functions)
- "How would you optimize this slow query?" (add index, prune with partition)

### PySpark Round
- "Build a Spark job to [transform data]" (read → filter → groupBy → agg → write)
- "Explain cache vs persist" (memory vs disk, implications)
- "Design a join strategy for skewed data" (broadcast if small dimension)

### System Design Round
- "Design a data pipeline for [company's use case]" (e.g., "Stripe payment analytics")
- "How would you handle late-arriving data?" (SCD Type 2, partition by day)
- "What would you do if this job fails?" (retry, backfill, alert)

### Behavioral Round
- "Tell me about a project you led" (STAR: Situation, Task, Action, Result)
- "How do you handle ambiguous requirements?" (clarify, propose, iterate)
- "Describe a time you disagreed with someone" (respectful, data-driven, outcome)

---

## What Passes vs Fails at Each Level

### Beginner (No Hire)
- SQL: Can't write a window function correctly
- Python: Loops over large datasets (no vectorization)
- Spark: Doesn't understand DAG or shuffles
- Design: Guesses at architecture (no framework)
- Behavioral: Vague stories, no quantified results

### Intermediate (Conditional Pass)
- SQL: Solves Medium correctly, struggles on Hard
- Python: Writes working code, not optimal
- Spark: Understands DataFrame API, doesn't optimize
- Design: Has architecture, missing failure modes
- Behavioral: Clear stories with some quantification

### Advanced (Strong Pass)
- SQL: Solves Hard quickly, explains trade-offs
- Python: Vectorized, memory-efficient, clean code
- Spark: Understands shuffles, partitioning, broadcast joins
- Design: Complete architecture, failure modes, monitoring, cost
- Behavioral: Polished STAR stories with business impact

---

## Final Reminders

1. **Effort compounds**: Week 1 feels slow. By Week 8, you're 100x faster.
2. **Projects matter more than tutorials**: One complete project > 10 hours of watching videos.
3. **Speed is a skill**: Practice timed (not just accuracy, but speed under pressure).
4. **Talking out loud**: You learn 3x faster when you explain to someone (or rubber duck).
5. **Consistency > intensity**: 6 hours daily for 84 days beats 12 hours for 42 days.
6. **Embrace rejections**: First 5 interviews are your learning lab. Treat them as mocks.
7. **The offer is in the funnel**: Send 50 applications, get 5 interviews, land 1 offer (typical rate).

---

## Your Success Metrics

| Week | SQL | PySpark | Portfolio | System Design | Mock Interviews |
|------|-----|---------|-----------|---------------|-----------------|
| 1-4 | Medium <10min | Read/filter/agg | 1 pandas ETL | — | — |
| 5-8 | Hard <20min | Window/join/cache | 3 complete projects | 3 designs | 1 mock |
| 9-12 | 90% accuracy | Production code | GitHub + README | Full-loop design | 5+ mocks |

**You're ready to apply when**:
- [ ] Solve Medium SQL <10 min, 90%+ accuracy
- [ ] Write production PySpark without Googling
- [ ] 3 GitHub projects with polished READMEs
- [ ] System design framework internalized (5-min clarify, architecture in 20 min)
- [ ] 5 polished STAR stories
- [ ] 2-3 full-loop mock interviews completed

Go build. You've got this.
