import { useState, useEffect } from "react";

const WEEKS = [
  {
    week: 1,
    month: 1,
    title: "SQL Foundation — Joins, Aggregations, Window Functions",
    philosophy: "Stop learning SQL in isolation. Solve real interview problems first. Learn the concept because the problem demands it.",
    daily: [
      {
        day: "Day 1–2",
        hours: "6h/day",
        focus: "Multi-Table Joins Under Fire",
        tasks: [
          "DataLemur Medium SQL: solve 4 problems using INNER/LEFT/RIGHT/FULL OUTER JOINs",
          "Pattern: identify the join cardinality (1:1, 1:N, N:N) BEFORE writing code",
          "StrataScratch: 2 problems requiring self-joins (e.g., find emp earning more than their manager)",
          "Timed mock: 6 join problems in 45 min. Track accuracy + speed.",
          "After each: write 2-sentence explanation of the join strategy (will become interview verbal answer)"
        ],
        concepts: "INNER/LEFT/RIGHT/FULL OUTER joins, join cardinality, self-joins, join ordering",
        why: "Joins appear in 100% of SQL technical screens. Speed here is speed everywhere else."
      },
      {
        day: "Day 3–4",
        hours: "6h/day",
        focus: "GROUP BY + HAVING + CASE WHEN Combinations",
        tasks: [
          "Solve 5 DataLemur problems: GROUP BY with multiple aggregations (COUNT, SUM, AVG, MAX)",
          "Learn HAVING the problem way: solve 'find products with >$1000 total sales' then learn HAVING syntax",
          "Practice CASE WHEN inside aggregates: SUM(CASE WHEN status='completed' THEN 1 ELSE 0 END)",
          "Solve 2 StrataScratch problems combining GROUP BY + CASE WHEN + ORDER BY",
          "Time yourself: target <10 min on Medium problems by Day 4 end"
        ],
        concepts: "GROUP BY, HAVING, aggregate functions (COUNT/SUM/AVG/MAX/MIN), CASE WHEN, ORDER BY",
        why: "GROUP BY + aggregations account for ~60% of SQL problems in interviews. This is your bread and butter."
      },
      {
        day: "Day 5–6",
        hours: "6h/day",
        focus: "Window Functions — ROW_NUMBER, RANK, DENSE_RANK, LAG, LEAD",
        tasks: [
          "DataLemur Hard SQL: 3 problems using ROW_NUMBER() / RANK() / DENSE_RANK() OVER (PARTITION BY ... ORDER BY ...)",
          "Solve the '2nd highest salary' problem — this is a classic every interviewer asks",
          "Solve 'top 3 products per category' — window rank pattern shows up constantly",
          "Learn LAG/LEAD by solving a 'consecutive active days' problem",
          "Solve 'running total' using SUM() OVER (PARTITION BY ... ORDER BY ...) — understand window frame",
          "Create a visual cheat sheet comparing ROW_NUMBER vs RANK vs DENSE_RANK (you'll reference this in interviews)"
        ],
        concepts: "ROW_NUMBER, RANK, DENSE_RANK, LAG, LEAD, PARTITION BY, ORDER BY, window frames, running totals",
        why: "Window functions appear in ~70% of SQL screens. This single skill can carry you through Medium rounds."
      },
      {
        day: "Day 7",
        hours: "5h",
        focus: "Week 1 Consolidation — Speed Drill + Timed Mock",
        tasks: [
          "Morning (2.5h): solve 4 Medium SQL problems timed (target: <10 min each, 90%+ accuracy)",
          "Afternoon (2.5h): 30-min timed mock with 3 Medium + 1 Hard SQL problem",
          "After mock: review every mistake — categorize as syntax error, logic error, or concept gap",
          "Write down your 'top 3 weak patterns' → these become Week 2 focus areas",
          "Confirm: can you explain any SQL solution in 90 seconds out loud?"
        ],
        concepts: "All Week 1 under timed pressure",
        why: "Interview simulation from Week 1 forces you to think faster than tutorials ever will."
      }
    ]
  },
  {
    week: 2,
    month: 1,
    title: "SQL Patterns for Data Engineering — CTEs, Date Logic, Business Metrics",
    philosophy: "Learn the 5 SQL patterns that appear in 80% of real-world data engineering work: retention, cohorts, funnels, date calculations, incremental loads.",
    daily: [
      {
        day: "Day 1–2",
        hours: "6h/day",
        focus: "CTEs for Readability + Retention Metrics",
        tasks: [
          "Learn CTEs (Common Table Expressions) by solving 'day-7 retention' end-to-end with CTEs",
          "Pattern: break every complex query into named steps using WITH ... AS",
          "Solve: 'users active on day 1 AND day 7' → WITH users_day1 AS (...), users_day7 AS (...), SELECT ...",
          "Solve 'monthly retention cohort' — users_month_1 cohort → retention_month_2, 3, 4, etc.",
          "Solve 'account churn' — accounts never used in last 30 days (use COALESCE for dates)",
          "Rewrite 2 of your Week 1 queries using CTEs (not subqueries). Compare readability."
        ],
        concepts: "CTEs, recursive CTEs, cohort analysis, retention curves, user lifecycle",
        why: "CTEs are the cornerstone of maintainable data pipelines. Interviewers explicitly value clean CTE logic."
      },
      {
        day: "Day 3–4",
        hours: "6h/day",
        focus: "Funnel Conversions + Event Sequencing",
        tasks: [
          "Build a 3-step conversion funnel from scratch: visit → signup → purchase",
          "Pattern: events table, join view → signup → purchase, COUNT(DISTINCT user_id) per step",
          "Calculate conversion rate: users_at_step_2 / users_at_step_1",
          "Solve 'event sequencing': users who did event A then event B within 7 days",
          "Solve 'last-touch attribution' — which channel led to conversion?",
          "Solve 'multi-channel funnel': did user visit multiple channels before converting?"
        ],
        concepts: "Funnel analysis, conversion rates, event sequencing, attribution, time-window logic",
        why: "Funnel queries are standard in product data engineering. This is the type of work you'll do on client engagements."
      },
      {
        day: "Day 5–6",
        hours: "6h/day",
        focus: "Date Logic + Month-over-Month Growth",
        tasks: [
          "Master DATE_TRUNC, DATEDIFF, DATE_ADD, EXTRACT(MONTH/YEAR FROM date_col)",
          "Solve 'month-over-month revenue growth': LAG(SUM(revenue)) OVER (ORDER BY DATE_TRUNC(date, 'MONTH'))",
          "Solve 'year-over-year comparison': same month last year vs this year",
          "Solve 'consecutive active days' using LAG(date) and date arithmetic",
          "Handle edge cases: leap years, month boundaries, NULL dates",
          "Solve 'days since last event' — users who haven't logged in how many days?"
        ],
        concepts: "DATE_TRUNC, DATEDIFF, LAG/LEAD for time-series, interval arithmetic, YoY/MoM calculations",
        why: "Date-heavy queries are 40% of real data engineering work. Errors here are costly to production."
      },
      {
        day: "Day 7",
        hours: "5h",
        focus: "Week 2 Mock + Python Bridge",
        tasks: [
          "Morning (2.5h): 40-min timed SQL mock covering all Week 2 patterns (retention, funnels, date logic)",
          "Afternoon (2.5h): start Python/pandas — take 2 of your SQL queries, rewrite in pandas",
          "Learn: SQL WHERE → df[df.col > x], GROUP BY → groupby(), JOIN → merge(), aggregates → agg()",
          "Load a CSV, replicate your SQL funnel query in pandas",
          "Review Week 2: are you comfortable explaining all patterns in 90 seconds?"
        ],
        concepts: "CTEs, retention, funnels, date logic, intro to pandas equivalents",
        why: "By converting SQL to pandas, you learn both languages simultaneously. Much faster than learning them separately."
      }
    ]
  },
  {
    week: 3,
    month: 1,
    title: "Python + Pandas for Data Engineering — Data Transformation Fluency",
    philosophy: "Learn pandas as a data transformation tool, not a data science tool. Focus on ETL operations: read, filter, merge, aggregate, transform, write.",
    daily: [
      {
        day: "Day 1–2",
        hours: "6h/day",
        focus: "Pandas Fundamentals — Read, Filter, Select, Transform",
        tasks: [
          "Load CSV with pd.read_csv() and inspect: .head(), .info(), .describe(), .shape, .isnull().sum()",
          "Master filtering: df[df.col > x], df[df.col.isin([a,b,c])], df.query('col > x')",
          "Master selection: df[['col1','col2']], df.loc[rows, cols], df.iloc[rows, cols]",
          "Learn method chaining: df.query().assign(new_col=...).groupby().agg().reset_index().sort_values()",
          "Handle missing data: df.isnull(), .dropna(), .fillna(strategy) — when to drop vs impute",
          "Solve 5 StrataScratch pandas problems (Easy-Medium level)"
        ],
        concepts: "read_csv, filtering, loc/iloc, method chaining, missing data, dtypes, memory efficiency",
        why: "Pandas fundamentals are tested in every take-home assignment. You need this as natural as typing."
      },
      {
        day: "Day 3–4",
        hours: "6h/day",
        focus: "GroupBy + Merge — The ETL Core",
        tasks: [
          "Master groupby() + agg(): df.groupby('col').agg({'col2':'sum', 'col3':'mean'}) — this is 50% of ETL work",
          "Learn multiple aggregations: df.groupby().agg([('new_name', 'sum'), ...])",
          "Master pd.merge(): inner/left/right/outer joins, on='col' or on=['col1','col2']",
          "Learn merge indicators: pd.merge(..., indicator=True) to find unmatched rows (critical for validation)",
          "Practice window-like operations in pandas: df.assign(rank = df.groupby('col').cumcount())",
          "Solve 5 StrataScratch pandas problems combining groupby + merge"
        ],
        concepts: "groupby, agg, pivot_table, pd.merge, indicator, duplicated, drop_duplicates",
        why: "groupby + merge cover ~80% of real ETL transformations. Master these and you can build pipelines."
      },
      {
        day: "Day 5–6",
        hours: "6h/day",
        focus: "Pandas Advanced — Apply, Vectorization, Time-Series",
        tasks: [
          "Learn .apply() for row-wise operations, but prefer vectorized ops: df['col'].apply(lambda x: ...) is slow",
          "Master vectorization: np.where(), pd.cut(), pd.to_datetime(), string methods (df['col'].str.split())",
          "Handle dates in pandas: pd.to_datetime(), dt.year, dt.month, dt.dayofweek, time-series resampling",
          "Learn rolling windows: df.rolling(7).mean() for 7-day moving average",
          "Practice time-series: resample daily data to monthly, handle missing dates",
          "Solve 5 StrataScratch pandas problems with date logic + rolling operations"
        ],
        concepts: "apply, vectorization, np.where, pd.cut, date parsing, rolling windows, resampling, string methods",
        why: "Time-series transformations are common in real data pipelines. Vectorization prevents your code from being 100x too slow."
      },
      {
        day: "Day 7",
        hours: "5h",
        focus: "Week 3 Capstone — End-to-End Pandas ETL",
        tasks: [
          "Download a messy Kaggle dataset (e.g., NYC Taxi, Spotify tracks, e-commerce orders)",
          "Build an ETL pipeline in pandas: read → filter → transform → validate → aggregate → write to CSV",
          "Steps: handle missing data, parse dates, create derived features (day_of_week, revenue_per_transaction)",
          "Output: cleaned CSV + Python script that anyone can run",
          "Document: what you cleaned, what you created, why each transformation matters",
          "Push to GitHub with clean code and comments"
        ],
        concepts: "End-to-end ETL, data quality checks, feature engineering, pipeline reproducibility",
        why: "This is your first portfolio piece showing ETL competency. It proves you can move data through a transformation pipeline."
      }
    ]
  },
  {
    week: 4,
    month: 1,
    title: "PySpark Fundamentals — Scale Your Transformations",
    philosophy: "Learn PySpark by translating pandas operations you already know. Understand why Spark (laziness, distributed execution, optimization).",
    daily: [
      {
        day: "Day 1–2",
        hours: "6h/day",
        focus: "RDD vs DataFrame + Creating Spark DataFrames",
        tasks: [
          "Understand why DataFrame > RDD: Catalyst optimizer, Tungsten, pushdown filters, better performance",
          "Learn: df = spark.createDataFrame([(1, 'a'), (2, 'b')], ['id', 'name'])",
          "Learn: df = spark.read.csv('path', header=True, inferSchema=True)",
          "Master: schema definition with StructType/StructField for production code",
          "Understand lazy evaluation: transformations don't execute until .show(), .collect(), .write()",
          "Solve: 'read 1GB Parquet, filter, select, show 10 rows' — understand the Spark DAG"
        ],
        concepts: "RDD vs DataFrame, Spark schema, lazy evaluation, Catalyst optimizer, Tungsten, Parquet format",
        why: "Understanding lazy evaluation and the DAG is critical for writing efficient Spark jobs that don't timeout."
      },
      {
        day: "Day 3–4",
        hours: "6h/day",
        focus: "PySpark Transformations — Translate SQL/Pandas",
        tasks: [
          "Learn PySpark equivalents of pandas operations you mastered:",
          "  SQL: SELECT col1, col2 → df.select('col1','col2')",
          "  SQL: WHERE condition → df.filter(df.col > 10)",
          "  SQL: GROUP BY + agg → df.groupBy('col').agg(F.sum('col2'), F.mean('col3'))",
          "  SQL: ORDER BY → df.orderBy(df.col.desc())",
          "  SQL: JOIN → df1.join(df2, on='id', how='left')",
          "Solve 5 coding problems translating SQL window functions to PySpark",
          "Get comfortable with F.col(), F.when(), F.lit(), F.coalesce()"
        ],
        concepts: "select, filter, groupBy, agg, join, orderBy, PySpark SQL functions (F.*), aliasing",
        why: "You'll use these operations 100x more than any other PySpark skill. Master them and you can write any ETL job."
      },
      {
        day: "Day 5–6",
        hours: "6h/day",
        focus: "Window Functions + Advanced Operations in Spark",
        tasks: [
          "Learn PySpark Window() + over() for row_number, rank, dense_rank, lead, lag:",
          "  from pyspark.sql.window import Window",
          "  w = Window.partitionBy('category').orderBy(F.col('sales').desc())",
          "  df.withColumn('rank', F.row_number().over(w))",
          "Solve 'top 3 products per category' — the iconic window function pattern",
          "Learn broadcast joins: when one DF is < 2GB, broadcast it to all executors for faster join",
          "Learn cache() vs persist(): when to use each, implications for memory and DAG",
          "Understand shuffles: GROUP BY, JOIN, DISTINCT all cause shuffles — expensive operation"
        ],
        concepts: "Window functions, broadcast joins, cache/persist, shuffle operations, partitioning impact",
        why: "Window functions in Spark are how you scale pandas operations. Understanding shuffles prevents your job from failing at scale."
      },
      {
        day: "Day 7",
        hours: "5h",
        focus: "Week 4 Project — Spark ETL Pipeline",
        tasks: [
          "Build a PySpark ETL: read CSV → transform (filter, create derived columns, aggregations) → write Parquet",
          "Include: window function operation (rank by group), broadcasting for lookup, cache optimization",
          "Document: what each step does, why shuffles happen here, how to partition the output",
          "Time the job: measure execution time, identify bottlenecks",
          "Submit to GitHub: clean, commented, runnable code",
          "Interview talking point: 'This pipeline handles 100GB datasets in < 10 minutes because...'"
        ],
        concepts: "End-to-end Spark ETL, partitioning, caching, performance optimization, Parquet output",
        why: "A working Spark ETL on GitHub is strong portfolio evidence. You can now handle enterprise-scale data."
      }
    ]
  },
  {
    week: 5,
    month: 2,
    title: "Data Modeling + Schema Design — The Architecture Foundation",
    philosophy: "Learn data models through designing schemas for real problems. Understand star/snowflake, slowly changing dimensions, and how they map to queries.",
    daily: [
      {
        day: "Day 1–2",
        hours: "6h/day",
        focus: "Normalization + Dimensional Modeling",
        tasks: [
          "Learn 1NF, 2NF, 3NF by identifying denormalization problems in bad schemas",
          "Understand the tradeoff: normalized = smaller storage + slower queries, denormalized = larger storage + faster queries",
          "Learn star schema: fact table (grain=transaction) + dimension tables (users, products, dates, geography)",
          "Design a star schema for e-commerce: fact_orders (order_id, user_id, product_id, date_id, amount) + dim_users, dim_products, dim_dates",
          "Learn snowflake schema: dimensional tables further normalized (dim_product → dim_category, dim_subcategory)",
          "Draw 5 schemas for different domains: retail, SaaS, fintech, HR. Identify grain of each fact table."
        ],
        concepts: "Normalization (1NF/2NF/3NF), star schema, snowflake schema, fact tables, dimensions, grain, degenerate dimensions",
        why: "Understanding data models is 50% of data engineering. You need to design schemas that support analytics AND handle production data at scale."
      },
      {
        day: "Day 3–4",
        hours: "6h/day",
        focus: "Slowly Changing Dimensions (SCD) + Partitioning Strategy",
        tasks: [
          "Learn SCD Type 1 (overwrite): product_color changes, just update the row",
          "Learn SCD Type 2 (add new row): product_color changes, create new row with effective_date, end_date, is_current flag",
          "Practice: build SCD Type 2 for a customer dimension (address changes over time)",
          "Understand partitioning: partition fact tables by date (daily loads) for query speed and data freshness",
          "Partition dimension tables rarely — they're small and slow-change",
          "Practice: design partitioning for a fact_events table with 1M rows per day (partition by date)"
        ],
        concepts: "SCD Type 1/2, effective dating, slowly changing dimensions, time-variant data, partitioning strategy",
        why: "SCD Type 2 is essential for historical analytics and audit trails. Partitioning prevents your queries from scanning the entire table."
      },
      {
        day: "Day 5–6",
        hours: "6h/day",
        focus: "Relational vs NoSQL Trade-offs + Data Lake Schema Design",
        tasks: [
          "Compare relational (Redshift, PostgreSQL) vs NoSQL (DynamoDB, MongoDB) vs data lake (S3 + Iceberg/Delta/Hudi)",
          "Relational: ACID, joins fast, schema-on-write (rigid). Best for transactional, structured data.",
          "NoSQL: scalable, flexible schema, but no joins. Best for high-volume, semi-structured data.",
          "Data lake: schema-on-read, handles any format, cheap storage. Best for analytics and ML.",
          "Design a data lake: Bronze layer (raw) → Silver layer (cleaned, deduplicated) → Gold layer (business-ready)",
          "Understand medallion architecture: Bronze ingests raw files, Silver applies transformation + validation, Gold is the analytics/ML layer"
        ],
        concepts: "OLTP vs OLAP, relational vs NoSQL vs data lake, medallion architecture (Bronze/Silver/Gold), schema-on-read vs schema-on-write",
        why: "The consultant mindset is 'which storage layer for which use case?' Not all data belongs in a warehouse. This thinking wins deals."
      },
      {
        day: "Day 7",
        hours: "5h",
        focus: "Week 5 Design Capstone",
        tasks: [
          "Scenario: 'E-commerce company wants to analyze orders, customers, products, and shipping'",
          "Design a complete data warehouse schema: star schema with fact_orders + dim_customers, dim_products, dim_dates, dim_shipping",
          "Document grain: one row = one order line item",
          "Design a data lake on S3 with medallion architecture: raw JSON → cleaned Parquet → aggregated by date",
          "Design SCD for customers (address changes, status changes) — which is Type 1 vs Type 2?",
          "Document: why this design, what queries it supports efficiently, how it handles daily loads"
        ],
        concepts: "Complete schema design, grain selection, SCD strategy, data lake architecture, query patterns",
        why: "This capstone demonstrates you can design systems that actually support real analytics use cases. This is what senior data engineers do."
      }
    ]
  },
  {
    week: 6,
    month: 2,
    title: "ETL/ELT Pipelines + Orchestration Concepts",
    philosophy: "Learn orchestration (Airflow, Step Functions) through building a real pipeline. Understand idempotency, retries, SLAs, and incremental loads.",
    daily: [
      {
        day: "Day 1–2",
        hours: "6h/day",
        focus: "ETL vs ELT + Incremental Load Strategies",
        tasks: [
          "ETL: Extract → Transform (in middleware) → Load to warehouse. Traditional, slow, expensive compute.",
          "ELT: Extract → Load to data lake (raw) → Transform in warehouse (SQL/Spark). Modern, fast, cheaper (transformation compute is cloud-native).",
          "Learn: full load (snapshot all data daily) vs incremental load (only new/changed rows since last run)",
          "Incremental strategy 1: timestamp/watermark ('load rows where modified_date > last_run_date')",
          "Incremental strategy 2: CDC — Change Data Capture (Debezium, DMS) captures inserts/updates/deletes from source DB",
          "Practice designing incremental loads: which source systems support timestamps? Which need CDC?"
        ],
        concepts: "ETL vs ELT, full load vs incremental, watermark, CDC, late-arriving data, idempotency, deduplication",
        why: "Incremental loads are how real pipelines scale. Full load of 10TB daily is infeasible; incremental is the only path."
      },
      {
        day: "Day 3–4",
        hours: "6h/day",
        focus: "Orchestration: Airflow DAGs + Dependencies + Retries",
        tasks: [
          "Learn Apache Airflow: DAG = directed acyclic graph, tasks are nodes, dependencies are edges",
          "Build a simple DAG: extract_from_api → transform_in_spark → load_to_redshift",
          "Learn: @dag decorator, @task decorator, task_id, upstream/downstream dependencies",
          "Implement: retries (retry 3x on failure), timeout (fail if takes > 30 min), SLA (alert if doesn't finish by 9 AM)",
          "Learn operators: BashOperator (run Python script), S3Operator, RedshiftOperator, EmailOperator",
          "Practice: schedule DAG to run daily at 2 AM, retry failed tasks with exponential backoff"
        ],
        concepts: "DAG definition, task dependencies, operators, retries, SLA, backfill, backpressure, sensor tasks",
        why: "Airflow is the #1 orchestration tool in consulting. Every data pipeline needs orchestration to be reliable at scale."
      },
      {
        day: "Day 5–6",
        hours: "6h/day",
        focus: "Data Quality + Validation in Pipelines",
        tasks: [
          "Learn data quality checks: row count validation (did we get the expected number of rows?)",
          "Schema validation: do columns exist? Are data types correct? (Great Expectations, dbt tests)",
          "Completeness: are critical columns populated (no NULLs in user_id)?",
          "Uniqueness: is user_id unique in customer dimension? (deduplication via GROUP BY)",
          "Referential integrity: do all order.product_id exist in product table? (anti-join check)",
          "Implement Great Expectations or dbt tests: write test cases, fail pipeline if tests fail"
        ],
        concepts: "Data validation, quality gates, row count checks, schema validation, completeness, uniqueness, referential integrity, dbt tests",
        why: "Data quality is what separates production pipelines from broken ones. Failing fast on bad data saves 100x the cost of data quality issues reaching analytics."
      },
      {
        day: "Day 7",
        hours: "5h",
        focus: "Week 6 Portfolio Project — Complete ETL + Airflow",
        tasks: [
          "Build a complete ELT pipeline on AWS/local: S3 (raw) → Spark/Glue (transform) → Redshift/local DB (load)",
          "Orchestrate with Airflow: extract → transform → validate → load, scheduled daily",
          "Add: data quality tests, retry logic, SLA alerts",
          "Document: pipeline architecture, failure handling, how to backfill if pipeline fails",
          "Submit to GitHub with: DAG code, Spark job, README explaining the pipeline end-to-end",
          "This is your strongest portfolio piece: interviewers see a production-ready pipeline"
        ],
        concepts: "Complete ELT pipeline, Airflow orchestration, data quality, incremental loads, error handling",
        why: "A working Airflow DAG + Spark pipeline on GitHub is a 10/10 portfolio piece. This proves you can build production data systems."
      }
    ]
  },
  {
    week: 7,
    month: 2,
    title: "Cloud Services Deep-Dive — AWS (S3, Glue, Redshift, Lambda)",
    philosophy: "Learn AWS services through building real pipelines. Understand cost, performance, and when to use each service.",
    daily: [
      {
        day: "Day 1–2",
        hours: "6h/day",
        focus: "S3 Fundamentals + Data Lake Partitioning",
        tasks: [
          "Learn S3: object storage (not file system), unlimited scalability, pay-per-GB-accessed",
          "Understand S3 partitioning: s3://bucket/year=2025/month=01/day=15/data.parquet prevents full scan",
          "Learn lifecycle policies: transition old data to Glacier after 90 days for cost savings",
          "Learn S3 encryption: SSE-S3 (default), SSE-KMS (customer-managed keys for compliance)",
          "Build: script that reads CSV from local → uploads to S3 with partition structure",
          "Understand cost: 1M requests = ~$0.0004, 1GB retrieval = ~$0.0007. Optimize your query to minimize requests."
        ],
        concepts: "S3 structure, partitioning strategy, lifecycle policies, encryption, request costs, columnar formats (Parquet > CSV)",
        why: "S3 is the foundation of data lakes. Understanding partitioning prevents expensive full-table scans."
      },
      {
        day: "Day 3–4",
        hours: "6h/day",
        focus: "AWS Glue + Data Catalog",
        tasks: [
          "Learn Glue Crawlers: auto-discover schema from Parquet/CSV in S3 → populate Glue Catalog",
          "Learn Glue Data Catalog: Hive-compatible metadata layer (like Hive metastore) that Athena/Redshift Spectrum use",
          "Build a Glue ETL job: read from S3 → apply transformation (PySpark) → write back to S3 as Parquet",
          "Practice: partition output by date so next layer queries are fast",
          "Learn Glue job bookmarks: automatically track which files have been processed (incremental loads)",
          "Use Glue for: serverless Spark jobs that scale automatically (no cluster to manage)"
        ],
        concepts: "Glue Crawlers, Data Catalog, Glue ETL jobs, DPU scaling, job bookmarks, schema discovery, Hive metastore",
        why: "Glue is the serverless Spark layer AWS pushes hard. It scales automatically and integrates with Catalog for zero metadata management."
      },
      {
        day: "Day 5–6",
        hours: "6h/day",
        focus: "Redshift + Athena for Analytics",
        tasks: [
          "Redshift: columnar warehouse designed for analytics. Copy data from S3 → query with SQL (Postgres dialect)",
          "Learn distribution keys: choose a key that minimizes shuffles (e.g., distribute by customer_id)",
          "Learn sort keys: if you always filter by date, make date a sort key (faster scans)",
          "Learn COPY from S3: load CSV/Parquet with parallelization (faster than INSERT)",
          "Athena: serverless SQL directly on S3 (no loading). Good for ad-hoc queries. Pay per GB scanned.",
          "Understand cost: Athena = $6.25 per TB scanned. Optimize queries to scan fewer columns (use Parquet, partition by date)"
        ],
        concepts: "Redshift architecture, distribution keys, sort keys, COPY command, Athena for serverless queries, Redshift Spectrum (query S3 externally)",
        why: "Redshift is where analytics queries run. Athena is for ad-hoc exploration. Together they cover the analytics use case."
      },
      {
        day: "Day 7",
        hours: "5h",
        focus: "Week 7 AWS Architecture Design",
        tasks: [
          "Scenario: 'Ingest 100GB daily JSON logs from an API into a data lake for analytics'",
          "Design: API → Lambda (or Firehose) → S3 (raw) → Glue job (transform) → S3 (processed) → Redshift (load) → Athena (ad-hoc queries)",
          "Estimate costs: Lambda compute, S3 storage/requests, Glue DPU-hours, Redshift COGS",
          "Document: why each service (Glue vs EMR? Athena vs Redshift?), what happens if pipeline fails (retries, alerting)",
          "This is your AWS portfolio talking point: 'Here's how I'd ingest 100GB daily...'"
        ],
        concepts: "End-to-end AWS data architecture, cost estimation, service selection, failure handling",
        why: "Consulting clients always ask 'what's the AWS solution?' Being able to sketch an architecture from scratch is a superpower."
      }
    ]
  },
  {
    week: 8,
    month: 2,
    title: "Version Control (Git) + Production Best Practices",
    philosophy: "Learn Git through building real pipelines. Understand commits, branches, PRs, and why version control prevents production disasters.",
    daily: [
      {
        day: "Day 1–2",
        hours: "6h/day",
        focus: "Git Fundamentals + Workflow",
        tasks: [
          "Create a GitHub repo for your Week 6 Airflow + Spark project",
          "Learn: git init, git add, git commit -m 'message'",
          "Create a feature branch: git checkout -b add/better-error-handling",
          "Make changes, commit, then git push origin add/better-error-handling",
          "Open a pull request (PR) on GitHub: describe the changes, why they matter",
          "Code review workflow: someone reviews your code, you iterate, then merge to main",
          "Learn .gitignore: never commit passwords, API keys, large data files"
        ],
        concepts: "git init, add, commit, push, branches, pull requests, .gitignore, merge conflicts, rebase",
        why: "Git is non-negotiable. Every data engineer works in version control. This is how consulting teams collaborate."
      },
      {
        day: "Day 3–4",
        hours: "6h/day",
        focus: "Code Quality + Testing in Data Pipelines",
        tasks: [
          "Write unit tests for your Spark job: test transformation logic on small datasets",
          "Test strategy: validate that your transform function works on edge cases (NULL, empty, large numbers)",
          "Use pytest: write test_transform.py with test cases for your transformation",
          "Integration tests: spin up test Redshift instance, load small data, validate schema and row counts",
          "Learn CI/CD: GitHub Actions runs tests automatically on every PR (fail if tests fail, merge only if passing)",
          "Set up Actions workflow: .github/workflows/test.yml that runs pytest on every commit"
        ],
        concepts: "Unit tests, integration tests, pytest, test fixtures, mocking, CI/CD, GitHub Actions, test coverage",
        why: "Testing prevents breaking production. Pipelines that fail silently cost your client $$. Tests catch bugs before they reach prod."
      },
      {
        day: "Day 5–6",
        hours: "6h/day",
        focus: "Documentation + Reproducibility",
        tasks: [
          "Write comprehensive README for your project: what it does, how to run it, what can go wrong",
          "Include: architecture diagram (draw with Lucidchart or Miro, screenshot into README)",
          "Document: assumptions, dependencies (what Python version? What AWS credentials?)",
          "Add: troubleshooting section — common errors and how to fix them",
          "Reproducibility: can someone clone your repo and run the pipeline with one command? Test this.",
          "Add data dictionary: document each column, its source, its business meaning"
        ],
        concepts: "README structure, architecture diagrams, data dictionary, assumptions, dependencies, troubleshooting",
        why: "Good docs = other people can maintain your code. Bad docs = your project becomes technical debt. Consultants value maintainability."
      },
      {
        day: "Day 7",
        hours: "5h",
        focus: "Week 8 Polish All Projects",
        tasks: [
          "Review all 3 GitHub projects (Week 3 pandas ETL, Week 4 Spark ETL, Week 6 Airflow pipeline)",
          "Ensure each has: clean code, comprehensive README, tests, CI/CD, data dictionary, architecture diagram",
          "Add 'Technologies Used' badges to each README (shields.io)",
          "Write a GitHub profile README: what you're learning, your portfolio projects, your interests",
          "Ensure your GitHub is 'hire-able': recruiters glance for 10 seconds. Make it obvious what you've built."
        ],
        concepts: "Portfolio presentation, GitHub hygiene, reproducible projects, professional presentation",
        why: "Your GitHub is your resume for technical interviews. Polish it like your career depends on it — because it does."
      }
    ]
  },
  {
    week: 9,
    month: 3,
    title: "System Design Fundamentals — Data Pipeline Architecture",
    philosophy: "Learn to answer 'Design a data pipeline for X.' Build 5 different designs to practice the framework.",
    daily: [
      {
        day: "Day 1–2",
        hours: "6h/day",
        focus: "System Design Framework",
        tasks: [
          "Framework: Clarify Requirements → Estimate Scale → Propose Architecture → Discuss Trade-offs",
          "Step 1 (Clarify): data volume (GB/day?), velocity (batch/streaming?), SLA (must finish by 9 AM?), cost (budget?), retention (keep 1 year?)",
          "Step 2 (Scale): if 100GB daily, that's ~1.15 MB/sec. Ingest 8 hours a day? 1.4 MB/sec needed.",
          "Step 3 (Architecture): define layers — source → ingestion → storage → processing → serving",
          "Step 4 (Trade-offs): why Spark vs Flink? Why Redshift vs BigQuery? Why Parquet vs CSV?",
          "Practice on 2 scenarios: 'ingest Stripe payments' + 'analyze user clickstreams in real-time'"
        ],
        concepts: "System design framework, scaling math, architecture layers, trade-offs, SLAs, cost vs performance",
        why: "This framework gets you to 80% on any system design round. Structure beats guessing."
      },
      {
        day: "Day 3–4",
        hours: "6h/day",
        focus: "Design 3 Scenarios End-to-End",
        tasks: [
          "Scenario 1: 'Design data pipeline for e-commerce company (100GB daily orders)'",
          "  Answer: S3 (raw) → Glue (transform) → Redshift (warehouse) → Tableau (BI) + Athena (ad-hoc)",
          "Scenario 2: 'Design real-time fraud detection (1M transactions/day, must alert within 1 min)'",
          "  Answer: Kafka → Flink (real-time ML) → Redis (hot cache) → alert system",
          "Scenario 3: 'Design data lake for financial services (10TB monthly, strict compliance)'",
          "  Answer: S3 (with KMS encryption) → Iceberg (ACID table format) → Redshift Spectrum + Unity Catalog (governance)",
          "For each: draw architecture, list technology choices, explain why each choice, identify failure modes"
        ],
        concepts: "Complete data pipeline design, failure handling, compliance, real-time vs batch, trade-offs",
        why: "Real interview questions often say 'Design a pipeline for our use case.' These 3 designs cover 60% of real-world asks."
      },
      {
        day: "Day 5–6",
        hours: "6h/day",
        focus: "Failure Modes + Operational Concerns",
        tasks: [
          "For each of your 3 designs, identify: what breaks? How do you detect it? How do you fix it?",
          "Common failures: network outage (retry), API rate limit (backoff), schema change (validation), out of memory (reduce batch size)",
          "Add monitoring: How do you know the pipeline is healthy? (data freshness, row count, schema drift detection)",
          "Add alerting: Send Slack/email if pipeline fails or is late",
          "Add backfill strategy: if pipeline failed on June 15, how do you reprocess June 15 data?",
          "Practice explaining: 'If X fails, here's how we detect it and recover'"
        ],
        concepts: "Failure detection, alerting, monitoring, backfill, data freshness SLA, retry logic, idempotency",
        why: "Production systems fail. Consultants get paid to keep them running. Designing for failure is how you show maturity."
      },
      {
        day: "Day 7",
        hours: "5h",
        focus: "Week 9 Design Interview Simulation",
        tasks: [
          "Set a timer: 45 minutes to design a data pipeline for a new scenario (unseen before)",
          "Example: 'Netflix needs to log video playback events (100M users, 5B events/day) for analytics and ML. Design the system.'",
          "Structure: clarify (5 min) → scale estimate (5 min) → architecture (20 min) → trade-offs (10 min) → Q&A (5 min)",
          "After: review your design. Would it actually work? What would break? How would you handle it?",
          "Write down feedback → these become your focus for Week 10"
        ],
        concepts: "Interview simulation, pressure management, structured thinking, communication clarity",
        why: "System design rounds are the ceiling test. Practicing under time pressure is essential."
      }
    ]
  },
  {
    week: 10,
    month: 3,
    title: "Interview Simulation Begins — SQL + Design + Behavioral",
    philosophy: "Month 3 = performing under pressure. Every session mimics real interview conditions: timed, verbal, uncomfortable.",
    daily: [
      {
        day: "Day 1–2",
        hours: "6h/day",
        focus: "Timed SQL Sprints",
        tasks: [
          "Morning (3h): solve 5 Medium SQL problems in 45 min (9 min per problem). Track accuracy + speed.",
          "Afternoon (3h): solve 3 Hard SQL problems in 45 min (15 min per problem)",
          "After each problem: explain your approach OUT LOUD in 90 seconds (builds interview fluency)",
          "Track: accuracy rate (target: 90%+ on Medium, 70%+ on Hard), speed (Medium < 10 min, Hard < 18 min)",
          "Categorize mistakes: syntax (fixable), logic (concept gap), time pressure (speed drill)",
          "Day 2 same structure: different problems, same intensity"
        ],
        concepts: "SQL speed under pressure, verbal explanation, error pattern recognition",
        why: "Real screens give 3-4 SQL problems in 45-60 min. Practice at this pace or you'll time out."
      },
      {
        day: "Day 3–4",
        hours: "6h/day",
        focus: "Spark Coding Interview",
        tasks: [
          "Morning (3h): solve 3 PySpark coding problems timed (e.g., 'top 3 products per category', 'deduplication', 'window functions')",
          "Afternoon (3h): solve 2 complete take-home Spark ETL assignments (timed at 2h each)",
          "For each: build a Spark job that reads CSV → transforms → writes Parquet with proper partitioning",
          "Code quality: clean variable names, comments, error handling, schema validation",
          "After each: explain the DAG — which operations cause shuffles? Where's the bottleneck?",
          "Build a small Spark repo: organize code, add tests, document (this becomes portfolio)"
        ],
        concepts: "PySpark coding patterns, ETL implementation, performance optimization, code quality",
        why: "Spark coding is tested in ~70% of senior data engineer rounds. Building fast under time pressure is the skill."
      },
      {
        day: "Day 5–6",
        hours: "6h/day",
        focus: "System Design + Behavioral Rounds",
        tasks: [
          "Morning (3h): 2 system design problems (45 min each). Walk through your framework out loud.",
          "Afternoon (3h): behavioral interview practice — your 5 STAR stories on repeat",
          "STAR stories to master:",
          "  1. A project with measurable impact (reduced pipeline run time by 50%, saved $X/month)",
          "  2. Influencing without authority (convinced team to switch from Airflow to Prefect)",
          "  3. Handling ambiguity (client didn't define requirements clearly; I clarified + delivered solution)",
          "  4. Receiving critical feedback + responding (missed SLA on pipeline; I built monitoring to prevent recurrence)",
          "  5. Technical disagreement (team wanted Redshift, I argued for Athena for cost; we A/B tested)",
          "Each story: 2-3 minutes exactly. Quantified impact. Consulting focus (client value, not just technical)."
        ],
        concepts: "System design communication, STAR format, behavioral interviewing, consulting mindset",
        why: "Behavioral rounds eliminate ~30% of candidates who pass technical. STAR stories are preparation, not improvisation."
      },
      {
        day: "Day 7",
        hours: "5h",
        focus: "Full Mock Interview Loop",
        tasks: [
          "Simulate a 3-hour real interview loop with a friend or use Pramp/Interviewing.io:",
          "  Round 1 (45 min): 4 SQL problems",
          "  5 min break",
          "  Round 2 (45 min): 1 Spark ETL problem + questions about your approach",
          "  5 min break",
          "  Round 3 (45 min): system design (design a pipeline for X)",
          "  5 min break",
          "  Round 4 (25 min): behavioral (3 STAR stories)",
          "Get feedback: where did you stumble? What would the interviewer rate you (1-4 scale)?",
          "Document gaps → these drive Week 11 prep"
        ],
        concepts: "Full-loop simulation, interview stamina, feedback loop",
        why: "Mock interviews are the single highest-ROI prep activity. Do 3-5 and you improve real performance by 40-60%."
      }
    ]
  },
  {
    week: 11,
    month: 3,
    title: "Targeted Remediation + Applications Blitz",
    philosophy: "Fix what mocks exposed. Start applying hard — applications have 2-4 week lag.",
    daily: [
      {
        day: "Day 1–3",
        hours: "5h/day",
        focus: "Fix Mock Interview Gaps",
        tasks: [
          "Day 1: analyze your mock feedback. Identify 3 weak areas.",
          "Day 1 (2.5h): deep practice on Gap #1 (if SQL speed: 20 problems; if system design: 3 new scenarios)",
          "Day 2 (2.5h): deep practice on Gap #2",
          "Day 3 (2.5h): deep practice on Gap #3",
          "After each gap: redo the mock question that stumped you until you nail it",
          "Create a 'cheat sheet' of polished answers for your top 10 weak concepts"
        ],
        concepts: "Post-mock remediation, focused practice, concept mastery",
        why: "Mocks reveal; follow-up fixes. Most improvement happens in the iteration after mocks, not in the mocks themselves."
      },
      {
        day: "Day 4–5",
        hours: "5h/day",
        focus: "Application Strategy",
        tasks: [
          "Apply to 15-20 positions per week across 3 tiers:",
          "  Tier 1: Dream companies (FAANG, top tech)",
          "  Tier 2: Strong-fit companies (mid-size tech, consulting, healthcare data)",
          "  Tier 3: Safety applications",
          "Tailor resume per tier: DE role → emphasize pipelines, orchestration, scale; analytics role → data modeling, warehousing",
          "Customize cover letter: mention specific project from GitHub, why you fit the role",
          "Cold outreach: 3-5 LinkedIn messages daily to hiring managers at target companies",
          "Track: company, role, date applied, status, follow-up date (keep a spreadsheet)"
        ],
        concepts: "Job search strategy, resume tailoring, networking, cold outreach, pipeline management",
        why: "Applications have lag. Starting now means interviews in Weeks 11-12. Volume + targeted outreach = offers."
      },
      {
        day: "Day 6–7",
        hours: "5h/day",
        focus: "Company-Specific Prep",
        tasks: [
          "Research your top 5 target companies' interview formats (Glassdoor, Blind, company website)",
          "For each company, build a 1-page prep sheet: format, key areas, what they value",
          "IBM: HackerRank OA (SQL + Python), system design (scale is key), Agile mindset",
          "Accenture: Databricks/dbt/ADF heavy, system design, case studies, client value focus",
          "Deloitte: Spark/Databricks, data quality, failure modes, cost-aware architecture",
          "EY: Similar to Deloitte, plus financial data domain knowledge",
          "For each company: prepare domain-specific examples from your projects"
        ],
        concepts: "Company research, format understanding, targeted preparation, domain knowledge",
        why: "Knowing the format eliminates surprises. You can allocate practice time to what each company actually tests."
      }
    ]
  },
  {
    week: 12,
    month: 3,
    title: "Final Interview Readiness — Execute + Iterate",
    philosophy: "You've done the work. Now trust your preparation and focus on clear communication. Each interview teaches you something.",
    daily: [
      {
        day: "Day 1–3",
        hours: "4h/day",
        focus: "Light Review + Maintain Momentum",
        tasks: [
          "Morning (1h): flashcard review on weak concepts (no learning, just maintenance)",
          "Afternoon (1h): solve 2 Medium SQL problems — stay warm, not learn",
          "Evening (2h): continue applying (15-20 applications this week), cold outreach",
          "Review your company-specific prep sheets before each interview",
          "Light exercise, good sleep, proper meals — performance is physical too",
          "Don't cram. Cramming the night before hurts performance."
        ],
        concepts: "Maintenance review, mental freshness, application momentum",
        why: "Cramming introduces anxiety and fatigue. Light review keeps you sharp without stress."
      },
      {
        day: "Day 4–5",
        hours: "As needed",
        focus: "Active Interviewing",
        tasks: [
          "Before each interview: 10 min reviewing that company's prep sheet",
          "During interview: lead with structure. For every question: 'Here's my approach...' before diving in",
          "After EVERY interview: immediately document all questions, your answers, what you'd improve",
          "Use post-interview learning: each mock/real interview makes you sharper for the next one",
          "Send thank-you emails within 24 hours (brief, specific, enthusiastic)",
          "Continue applying. Don't stop pipeline while waiting for results — treat your job search like a numbers game"
        ],
        concepts: "Interview execution, documentation, iterative improvement, pipeline velocity",
        why: "Your first 2-3 interviews are practice. Each one calibrates you. Don't put all hopes on one company."
      },
      {
        day: "Day 6–7",
        hours: "4h/day",
        focus: "Feedback Loop + Final Adjustments",
        tasks: [
          "Review all interview notes from the week. Pattern match: what questions keep coming up?",
          "If bombed a concept: spend 2 hours fixing it before next interviews",
          "If getting to final rounds: shift prep to advanced system design + behavioral depth",
          "If not getting callbacks: revise resume, review portfolio, refine cold outreach messaging",
          "Keep the momentum: job search = funnel. Volume × Conversion Rate = Offers",
          "Plan Week 12+: stay in interview mode. Each week should have 3-5 interviews scheduled."
        ],
        concepts: "Feedback-driven iteration, continuous optimization, funnel analysis, momentum maintenance",
        why: "Job search is an optimization problem. Iterate on what's not working. The offers come from staying engaged."
      }
    ]
  }
];

const MONTHLY_SUMMARIES = [
  {
    month: 1,
    title: "Foundation — SQL + Python + PySpark",
    goal: "Master the core tools tested in every interview",
    metrics: "Solve Medium SQL in <10 min • Write PySpark transformations fluently • Design star schema end-to-end • Build pandas ETL pipeline",
    color: "#3B82F6"
  },
  {
    month: 2,
    title: "Build Production Systems — Pipelines + Data Modeling + Cloud",
    goal: "3 portfolio projects proving you can build at scale",
    metrics: "3 GitHub projects (pandas ETL, Spark ETL, Airflow pipeline) • Design data warehouse + data lake • Understand AWS cost/performance tradeoffs",
    color: "#8B5CF6"
  },
  {
    month: 3,
    title: "Perform Under Pressure — Mock + Apply + Negotiate",
    goal: "Land interviews and convert them into offers",
    metrics: "5+ full-loop mock interviews • 50+ applications sent • System design framework internalized • STAR stories polished",
    color: "#059669"
  }
];

function ProgressBar({ value, max, color }) {
  const pct = Math.round((value / max) * 100);
  return (
    <div style={{
      width: "100%",
      height: 8,
      background: "color-mix(in srgb, currentColor 10%, transparent)",
      borderRadius: 4,
      overflow: "hidden",
      marginTop: 6
    }}>
      <div style={{
        width: `${pct}%`,
        height: "100%",
        background: color || "#3B82F6",
        borderRadius: 4,
        transition: "width 0.5s ease"
      }} />
    </div>
  );
}

function DayCard({ dayData, isExpanded, onToggle }) {
  return (
    <div
      onClick={onToggle}
      style={{
        background: "color-mix(in srgb, currentColor 4%, transparent)",
        border: `1px solid ${isExpanded ? "currentColor" : "color-mix(in srgb, currentColor 10%, transparent)"}`,
        borderColor: isExpanded ? "currentColor" : "color-mix(in srgb, currentColor 10%, transparent)",
        borderRadius: 10,
        padding: "14px 18px",
        marginBottom: 10,
        cursor: "pointer",
        transition: "all 0.2s ease"
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <span style={{
            background: "#3B82F6",
            color: "#fff",
            padding: "3px 10px",
            borderRadius: 6,
            fontSize: 12,
            fontWeight: 700,
            fontFamily: "'JetBrains Mono', 'Fira Code', monospace",
            letterSpacing: 0.5
          }}>
            {dayData.day}
          </span>
          <span style={{ fontWeight: 600, fontSize: 14 }}>
            {dayData.focus}
          </span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <span style={{
            fontSize: 12,
            color: "color-mix(in srgb, currentColor 55%, transparent)",
            fontFamily: "'JetBrains Mono', 'Fira Code', monospace"
          }}>
            {dayData.hours}
          </span>
          <span style={{
            transform: isExpanded ? "rotate(180deg)" : "rotate(0)",
            transition: "transform 0.2s",
            fontSize: 14,
            color: "color-mix(in srgb, currentColor 55%, transparent)"
          }}>
            ▼
          </span>
        </div>
      </div>

      {isExpanded && (
        <div style={{ marginTop: 16 }}>
          <div style={{ marginBottom: 14 }}>
            <div style={{
              fontSize: 11,
              fontWeight: 700,
              textTransform: "uppercase",
              letterSpacing: 1.5,
              color: "#3B82F6",
              marginBottom: 8
            }}>
              Tasks
            </div>
            {dayData.tasks.map((task, i) => (
              <div key={i} style={{
                fontSize: 13,
                lineHeight: 1.6,
                paddingLeft: task.startsWith("  ") ? 20 : 0,
                marginBottom: 4,
                fontFamily: task.startsWith("  ") ? "'JetBrains Mono', 'Fira Code', monospace" : "inherit"
              }}>
                {task.startsWith("  ") ? task : `→ ${task}`}
              </div>
            ))}
          </div>

          <div style={{
            display: "flex",
            gap: 16,
            flexWrap: "wrap",
            borderTop: "1px solid color-mix(in srgb, currentColor 10%, transparent)",
            paddingTop: 12
          }}>
            <div style={{ flex: "1 1 200px" }}>
              <div style={{
                fontSize: 11,
                fontWeight: 700,
                textTransform: "uppercase",
                letterSpacing: 1.5,
                color: "color-mix(in srgb, currentColor 55%, transparent)",
                marginBottom: 4
              }}>
                Concepts You'll Learn
              </div>
              <div style={{ fontSize: 12, lineHeight: 1.5 }}>
                {dayData.concepts}
              </div>
            </div>
            <div style={{ flex: "1 1 200px" }}>
              <div style={{
                fontSize: 11,
                fontWeight: 700,
                textTransform: "uppercase",
                letterSpacing: 1.5,
                color: "color-mix(in srgb, currentColor 55%, transparent)",
                marginBottom: 4
              }}>
                Why This Matters for IBM CIC
              </div>
              <div style={{ fontSize: 12, lineHeight: 1.5, fontStyle: "italic", color: "#3B82F6" }}>
                {dayData.why}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function DataEngineerRoadmap() {
  const [activeWeek, setActiveWeek] = useState(0);
  const [expandedDays, setExpandedDays] = useState({});
  const [completedWeeks, setCompletedWeeks] = useState(() => {
    try {
      const saved = typeof window !== "undefined" && window.localStorage?.getItem?.("de-completed");
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  useEffect(() => {
    try {
      if (typeof window !== "undefined") {
        window.localStorage?.setItem?.("de-completed", JSON.stringify(completedWeeks));
      }
    } catch {}
  }, [completedWeeks]);

  const toggleDay = (weekIdx, dayIdx) => {
    const key = `${weekIdx}-${dayIdx}`;
    setExpandedDays(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const toggleWeekComplete = (weekIdx) => {
    const next = { ...completedWeeks, [weekIdx]: !completedWeeks[weekIdx] };
    setCompletedWeeks(next);
  };

  const completedCount = Object.values(completedWeeks).filter(Boolean).length;
  const currentWeekData = WEEKS[activeWeek];
  const monthColor = MONTHLY_SUMMARIES[currentWeekData.month - 1].color;

  return (
    <div style={{
      fontFamily: "'DM Sans', 'Segoe UI', system-ui, sans-serif",
      maxWidth: 900,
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
          letterSpacing: -0.5,
          lineHeight: 1.2
        }}>
          12-Week Data Engineering Roadmap
        </h1>
        <p style={{ fontSize: 14, color: "color-mix(in srgb, currentColor 55%, transparent)", margin: 0, maxWidth: 600, marginLeft: "auto", marginRight: "auto" }}>
          IBM CIC Entry-Level Associate Data Engineer. Build portfolio projects. Pass technical interviews. Land the job.
        </p>
      </div>

      {/* Overall progress */}
      <div style={{
        background: "color-mix(in srgb, currentColor 4%, transparent)",
        borderRadius: 12,
        padding: "16px 20px",
        marginBottom: 24,
        border: "1px solid color-mix(in srgb, currentColor 10%, transparent)"
      }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 4 }}>
          <span style={{ fontSize: 13, fontWeight: 700 }}>Overall Progress</span>
          <span style={{ fontSize: 13, fontWeight: 700, fontFamily: "'JetBrains Mono', monospace" }}>
            {completedCount}/12 weeks
          </span>
        </div>
        <ProgressBar value={completedCount} max={12} color="#059669" />
      </div>

      {/* Month summaries */}
      <div style={{ display: "flex", gap: 10, marginBottom: 24, flexWrap: "wrap" }}>
        {MONTHLY_SUMMARIES.map((m, i) => (
          <div key={i} style={{
            flex: "1 1 250px",
            background: "color-mix(in srgb, currentColor 4%, transparent)",
            borderRadius: 10,
            padding: "14px 16px",
            border: `1px solid color-mix(in srgb, currentColor 10%, transparent)`,
            borderLeftWidth: 3,
            borderLeftColor: m.color
          }}>
            <div style={{ fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: 1, color: m.color, marginBottom: 2 }}>
              Month {m.month}
            </div>
            <div style={{ fontSize: 14, fontWeight: 700, marginBottom: 4 }}>{m.title}</div>
            <div style={{ fontSize: 12, color: "color-mix(in srgb, currentColor 55%, transparent)", lineHeight: 1.5 }}>{m.metrics}</div>
          </div>
        ))}
      </div>

      {/* Week selector */}
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(12, 1fr)",
        gap: 4,
        marginBottom: 24
      }}>
        {WEEKS.map((w, i) => {
          const isActive = i === activeWeek;
          const isDone = completedWeeks[i];
          const monthColors = ["#3B82F6", "#3B82F6", "#3B82F6", "#3B82F6", "#8B5CF6", "#8B5CF6", "#8B5CF6", "#8B5CF6", "#059669", "#059669", "#059669", "#059669"];
          return (
            <button
              key={i}
              onClick={() => setActiveWeek(i)}
              style={{
                border: isActive ? `2px solid ${monthColors[i]}` : "1px solid color-mix(in srgb, currentColor 10%, transparent)",
                background: isDone ? monthColors[i] : isActive ? "color-mix(in srgb, currentColor 6%, transparent)" : "color-mix(in srgb, currentColor 4%, transparent)",
                color: isDone ? "#fff" : "currentColor",
                borderRadius: 8,
                padding: "8px 2px",
                cursor: "pointer",
                fontSize: 11,
                fontWeight: 700,
                fontFamily: "'JetBrains Mono', monospace",
                transition: "all 0.15s ease",
                textAlign: "center",
                lineHeight: 1.2
              }}
            >
              <div>W{w.week}</div>
              <div style={{ fontSize: 9, opacity: 0.7, marginTop: 1 }}>M{w.month}</div>
            </button>
          );
        })}
      </div>

      {/* Current week detail */}
      <div style={{ marginBottom: 16 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 6 }}>
          <div>
            <div style={{
              fontSize: 11,
              fontWeight: 700,
              textTransform: "uppercase",
              letterSpacing: 1.5,
              color: monthColor,
              marginBottom: 4
            }}>
              Week {currentWeekData.week} · Month {currentWeekData.month}
            </div>
            <h2 style={{ fontSize: 20, fontWeight: 800, margin: 0, lineHeight: 1.3 }}>
              {currentWeekData.title}
            </h2>
          </div>
          <button
            onClick={() => toggleWeekComplete(activeWeek)}
            style={{
              background: completedWeeks[activeWeek] ? "#059669" : "color-mix(in srgb, currentColor 4%, transparent)",
              color: completedWeeks[activeWeek] ? "#fff" : "currentColor",
              border: `1px solid ${completedWeeks[activeWeek] ? "#059669" : "color-mix(in srgb, currentColor 10%, transparent)"}`,
              borderRadius: 8,
              padding: "6px 14px",
              cursor: "pointer",
              fontSize: 12,
              fontWeight: 600,
              whiteSpace: "nowrap",
              transition: "all 0.2s"
            }}
          >
            {completedWeeks[activeWeek] ? "✓ Done" : "Mark Done"}
          </button>
        </div>
        <div style={{
          fontSize: 13,
          color: "color-mix(in srgb, currentColor 55%, transparent)",
          fontStyle: "italic",
          marginBottom: 20,
          padding: "10px 14px",
          background: "color-mix(in srgb, currentColor 4%, transparent)",
          borderRadius: 8,
          borderLeft: `3px solid ${monthColor}`
        }}>
          {currentWeekData.philosophy}
        </div>
      </div>

      {/* Day cards */}
      {currentWeekData.daily.map((day, i) => (
        <DayCard
          key={`${activeWeek}-${i}`}
          dayData={day}
          isExpanded={expandedDays[`${activeWeek}-${i}`]}
          onToggle={() => toggleDay(activeWeek, i)}
        />
      ))}

      {/* Navigation */}
      <div style={{
        display: "flex",
        justifyContent: "space-between",
        marginTop: 24,
        paddingTop: 16,
        borderTop: "1px solid color-mix(in srgb, currentColor 10%, transparent)"
      }}>
        <button
          onClick={() => setActiveWeek(Math.max(0, activeWeek - 1))}
          disabled={activeWeek === 0}
          style={{
            background: "color-mix(in srgb, currentColor 4%, transparent)",
            border: "1px solid color-mix(in srgb, currentColor 10%, transparent)",
            borderRadius: 8,
            padding: "8px 20px",
            cursor: activeWeek === 0 ? "not-allowed" : "pointer",
            opacity: activeWeek === 0 ? 0.4 : 1,
            fontSize: 13,
            fontWeight: 600,
            transition: "all 0.2s"
          }}
        >
          ← Week {currentWeekData.week - 1 || ""}
        </button>
        <button
          onClick={() => setActiveWeek(Math.min(WEEKS.length - 1, activeWeek + 1))}
          disabled={activeWeek === WEEKS.length - 1}
          style={{
            background: "color-mix(in srgb, currentColor 4%, transparent)",
            border: "1px solid color-mix(in srgb, currentColor 10%, transparent)",
            borderRadius: 8,
            padding: "8px 20px",
            cursor: activeWeek === WEEKS.length - 1 ? "not-allowed" : "pointer",
            opacity: activeWeek === WEEKS.length - 1 ? 0.4 : 1,
            fontSize: 13,
            fontWeight: 600,
            transition: "all 0.2s"
          }}
        >
          Week {currentWeekData.week + 1 <= 12 ? currentWeekData.week + 1 : ""} →
        </button>
      </div>
    </div>
  );
}
