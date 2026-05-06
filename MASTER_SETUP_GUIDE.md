# Master Setup Guide — How to Execute the 12-Week Plan
## Using the Roadmap, Resource Dashboard, and Weekly Map Together

---

## Your 3-Component System

You now have three interconnected tools:

### 1. **Roadmap (de-roadmap.jsx)**
The **what** and **why**. Daily breakdown of skills to learn, concepts to master, exact tasks for each day.

### 2. **Resource Dashboard (resource-dashboard.jsx)**
The **where**. Interactive directory of 50+ battle-tested resources, searchable, with ratings and how-to guides.

### 3. **Weekly Resource Map (WEEKLY_RESOURCE_MAP.md)**
The **how**. Specific sequence of resources per week, time allocations, and what deliverables you should have by week's end.

---

## Day 1 Setup (2 hours)

### Step 1: Local Setup (30 min)
```bash
# Create a study folder
mkdir ~/DataEngineeringBootcamp
cd ~/DataEngineeringBootcamp

# Install essentials
pip install jupyter pandas numpy sqlalchemy psycopg2
# Install Spark (follow Databricks Academy instructions)
# Download Airflow (Week 6)

# Create GitHub folder
mkdir ~/GitHub
cd ~/GitHub
git clone https://github.com/[YOUR_USERNAME]/your-de-roadmap.git
```

### Step 2: Bookmark Resources (30 min)
Open your browser bookmarks manager. Create a folder "DE Bootcamp" with subfolders:
- **SQL**: DataLemur, StrataScratch, Mode Analytics
- **Python**: DataCamp, StrataScratch Python
- **PySpark**: Databricks Academy, Frank Kane Udemy
- **AWS**: Stephane Maarek Udemy, AWS Free Tier
- **Airflow**: Marc Lamberti Udemy
- **Interview**: Pramp, Exponent, Interviewing.io
- **Reference**: GitHub cheatsheets, AWS Docs, Draw.io

### Step 3: Print/Save This (30 min)
- Print the **Weekly Resource Map** (keep on desk during study)
- Save the **Resource Dashboard** locally (use it as daily reference)
- Screenshot your daily tasks from the **Roadmap** (post on wall, set as desktop background)

---

## Daily Workflow (Example: Week 1, Day 1)

### Morning (8:00 AM)
1. **Open the Roadmap** (`de-roadmap.jsx`)
   - Navigate to Week 1, Day 1–2
   - Read the philosophy: "Don't study JOINs. Solve a problem that needs JOINs."
   - Copy the daily tasks:
     - "Go to DataLemur → pick 3 Medium SQL problems tagged 'window functions'"
     - "Attempt each for 15 min before looking at hints"
     - "When stuck: Google ONLY the specific function (ROW_NUMBER, RANK, LAG)"

2. **Check Resource Dashboard**
   - Search "DataLemur"
   - Click the card to expand
   - See: "Why It's The Best", "How to Use It", "Topics Covered"
   - Open DataLemur link (new tab)

3. **Refer to Weekly Resource Map**
   - Find Week 1 section
   - See recommended time allocation: "9:00-11:30 AM: Practice Problems (2.5h)"
   - Know that you should solve 4 Medium problems before lunch

### Mid-Day (12:00 PM)
4. **Review Progress**
   - Check: Did I finish the 4 DataLemur problems?
   - If yes: Mark the day card as "expanded" (helps with momentum)
   - If no: Extend time, don't move to next activity until complete

### Afternoon (1:00 PM)
5. **Deep-Dive Learning**
   - Weekly Resource Map says: "1:00-3:00 PM: Deep Dive on Window Functions (2h)"
   - Open Resource Dashboard, search "Window Functions"
   - Find: Analytics Vidhya Window Functions Guide
   - Read for 2 hours (take notes)

### Evening (5:30 PM)
6. **Consolidate**
   - Weekly Resource Map says: "5:30-6:00 PM: Consolidate — write 2-sentence summary"
   - For each concept (ROW_NUMBER, RANK, LAG): write a summary in YOUR words
   - Save to a "Concepts Learned" document
   - This becomes your interview cheat sheet later

### Before Bed
7. **Track Progress**
   - Open the Roadmap component
   - Click on Week 1, Day 1-2 card
   - Click "Mark Done" button (builds momentum)
   - Take a screenshot of the roadmap (you can see progress over weeks)

---

## Weekly Workflow Example (Week 2)

### Monday
- **Morning**: Open Roadmap, read Week 2 philosophy
- **Check Resource Map**: See which resources for Week 2
- **Week 2 Focus**: CTEs (Common Table Expressions)
- **Find Resources**: Dashboard → search "CTE" → DataLemur + Mode Analytics
- **Set Time Block**: 9:30 AM-12:30 PM = solve 4 CTE problems

### Tuesday-Wednesday
- **Pattern**: Repeat Monday's structure for new day's topics
- **Track**: Mark days as complete in the Roadmap
- **Adjust**: If struggling with CTEs, spend extra 1 hour on Analytics Vidhya guide

### Thursday
- **Timed Mock**: Resource Map says "45-min timed mock with 4 problems"
- **Location**: DataLemur contests
- **Reflection**: After, write down which problems you got wrong + why

### Friday-Sunday
- **Project Time**: Start Week 3 Pandas ETL project
- **Reference**: Resource Map says "2.5 hours/day building"
- **GitHub**: Push code daily (build the habit)
- **Reflect**: Sunday night = document what you learned + what's still weak

---

## The Three-Component Loop (Weeks 1-8: Learning)

```
┌─────────────────────────────────────────────────────────────┐
│                    START YOUR DAY                           │
└─────────────────────┬───────────────────────────────────────┘
                      │
        ┌─────────────▼──────────────────┐
        │ Open ROADMAP                   │
        │ (What to learn today?)         │
        │ • Task: "Solve 4 SQL problems" │
        │ • Concept: "Window Functions"  │
        │ • Time: "2.5 hours"            │
        └────────────┬────────────────────┘
                     │
        ┌────────────▼──────────────────────────┐
        │ Open RESOURCE DASHBOARD              │
        │ (Where to learn it?)                  │
        │ Search "Window Functions"             │
        │ → Find DataLemur + Analytics Vidhya   │
        │ → Click "Visit" link                  │
        └────────────┬───────────────────────────┘
                     │
        ┌────────────▼──────────────────────────┐
        │ Check WEEKLY RESOURCE MAP             │
        │ (How to sequence it?)                 │
        │ Time allocation:                      │
        │ • 10:00-12:30 PM: DataLemur (4 probs)│
        │ • 1:00-3:00 PM: Analytics Vidhya     │
        │ • 3:00-5:30 PM: More DataLemur       │
        └────────────┬───────────────────────────┘
                     │
        ┌────────────▼──────────────────────────┐
        │ EXECUTE THE DAY                       │
        │ • Work through problems               │
        │ • Take notes                          │
        │ • Code in Jupyter/IDE                 │
        │ • Push to GitHub (optional daily)     │
        └────────────┬───────────────────────────┘
                     │
        ┌────────────▼──────────────────────────┐
        │ MARK PROGRESS                        │
        │ • Open Roadmap                       │
        │ • Click "Mark Done" (if complete)   │
        │ • Document weak areas for next day   │
        │ • Sleep well                         │
        └──────────────────────────────────────┘
```

---

## The Three-Component Loop (Weeks 9-12: Executing)

During mock interviews and real interviews, the flow changes slightly:

```
┌─────────────────────────────────────────────┐
│ WEEK 9: MOCK INTERVIEWS BEGIN               │
└─────────────┬───────────────────────────────┘
              │
    ┌─────────▼────────────┐
    │ ROADMAP              │
    │ Tasks: Timed SQL +   │
    │ System Design +      │
    │ Behavioral Stories   │
    └─────────┬────────────┘
              │
    ┌─────────▼────────────┐
    │ RESOURCES            │
    │ • Pramp (mocks)      │
    │ • Exponent (SD)      │
    │ • DataLemur (speed)  │
    │ • Your projects      │
    └─────────┬────────────┘
              │
    ┌─────────▼────────────┐
    │ WEEKLY MAP           │
    │ 3h SQL drills        │
    │ 3h Design problems   │
    │ 2h Pramp mocks       │
    └─────────┬────────────┘
              │
    ┌─────────▼──────────────────┐
    │ EXECUTE + ITERATE          │
    │ • Take 2-3 real mocks      │
    │ • Document weaknesses      │
    │ • Spend Week 11 fixing gaps│
    │ • Go into Week 12 polished │
    └────────────────────────────┘
```

---

## Example Study Schedule (Print This)

### Monday-Friday (6 hours/day)
```
8:00-9:00 AM    — Warm up (2 SQL problems OR 1 concept review)
9:00 AM-12:00 PM — MAIN SESSION (4 problems OR course lecture)
12:00-1:00 PM   — LUNCH + WALK
1:00-3:00 PM    — DEEP DIVE (course video OR design exercise)
3:00-5:30 PM    — BUILD (project work OR speed drill)
5:30-6:00 PM    — CONSOLIDATE (notes, GitHub push, reflection)
```

### Saturday (6 hours)
- Morning: Timed mock (45 min SQL + 45 min design)
- Afternoon: Review performance, fix top weak areas
- Evening: Start next week's project

### Sunday (4 hours)
- Finish week's project
- Polish GitHub commits
- Plan Week N+1 (read Roadmap + Resource Map)
- Rest (you need it)

---

## How to Customize for Your Weak Areas

### Example: Struggling with CTEs (Week 2)

1. **Identify the Problem**
   - You're taking 20+ minutes on CTE problems
   - Resource Map says: <10 min for Medium

2. **Diagnose Using Resource Dashboard**
   - Search: "CTE" → 3 resources show up
   - Analytics Vidhya guide (explanations)
   - Mode Analytics (conceptual)
   - DataLemur (practice)

3. **Double Down**
   - Spend extra 2 hours on Analytics Vidhya guide (you missed something)
   - Do 10 more DataLemur CTE problems (instead of 4)
   - Re-do Week 1 CTE problems to see improvement

4. **Track**
   - Time problems again
   - Update your weak area list
   - Move on when you hit < 10 min consistently

---

## The "I'm Stuck" Protocol

### If You're Stuck on a Concept

**Step 1**: Search **Resource Dashboard** for that topic
- Example: "Broadcast joins" → find 2-3 resources

**Step 2**: Read explanations (skip practice for now)
- Watch 1 YouTube video (5 min)
- Read 1 article (10 min)

**Step 3**: Retry the problem
- If it clicks: continue
- If not: do Step 2 with a different resource

**Step 4**: Only if still stuck
- Use chatGPT or search (don't rely on this, but it's OK as a last resort)
- Document the concept for later review

### If You're Stuck on Timing

**Week 1-2**: If SQL is slow
- Do DataLemur contests (racing against clock helps)
- Time every single problem
- Don't move on until you hit target time

**Week 4-5**: If PySpark is slow
- Rewatch Frank Kane video (Sections 2-3)
- Code along word-for-word
- Practice common patterns 10x

**Week 9-12**: If mocks are going poorly
- Schedule extra Pramp mocks
- Ask for specific feedback (e.g., "Am I explaining clearly?")
- Iterate on weak areas

---

## Checklist: Before You Begin

### Day 0 (Setup Day)
- [ ] Create GitHub account (if not exists)
- [ ] Create AWS free tier account
- [ ] Download Jupyter, Python 3.9+
- [ ] Bookmark all Tier 1 resources (DataLemur, Databricks, Udemy, Pramp)
- [ ] Create study schedule in your calendar (6-8h daily, 7 days/week)
- [ ] Tell 1 person your goal (for accountability)
- [ ] Read the full Roadmap overview (1 hour)

### Day 1 (Start Learning)
- [ ] Open the Roadmap component
- [ ] Read Week 1 philosophy
- [ ] Open Resource Dashboard, search "SQL"
- [ ] Start Week 1, Day 1 task (DataLemur 3 problems)
- [ ] Commit code to GitHub (even if just placeholder)

### Weekly (Every Sunday)
- [ ] Read next week's Roadmap philosophy
- [ ] Check Weekly Resource Map for next week's resources
- [ ] Mark completed weeks in Roadmap (see progress visually)
- [ ] Evaluate: am I on pace? Am I learning?
- [ ] Adjust if needed (spend extra week on weak areas)

---

## Quick Reference: Which Tool for Which Question

| Question | Tool | How |
|----------|------|-----|
| "What should I learn today?" | **Roadmap** | Click current week, expand day card |
| "Where can I learn [concept]?" | **Resource Dashboard** | Search the concept, click resource card |
| "How long should this take?" | **Weekly Resource Map** | Find week, see time allocations |
| "Am I on pace?" | **Roadmap** | Mark weeks complete, see overall progress |
| "I'm stuck on [topic]" | **Resource Dashboard** | Search topic, try different resource |
| "How do I structure my day?" | **Weekly Resource Map** | See daily schedule breakdown for your week |
| "Is this resource good?" | **Resource Dashboard** | Check rating (5/5 = best), read testimonials |
| "What projects should I build?" | **Roadmap + Weekly Map** | Roadmap tells you what, Weekly Map tells you when |

---

## Success Metrics: Track These

### Weekly (Every Sunday)
- [ ] SQL speed improving? (Should be: Week 1-2: <12 min → Week 7: <10 min → Week 10+: <8 min)
- [ ] Number of problems solved? (Target: 30-40 problems/week)
- [ ] GitHub commits? (Should be: ≥3 commits/week by Week 3+)
- [ ] Weeks marked complete in Roadmap? (Should be: 1 week/week)

### Monthly (Every 30 Days)
- [ ] Month 1: Solved 120+ SQL problems, understand window functions, built Pandas ETL, 4/5 weeks complete?
- [ ] Month 2: 3 portfolio projects on GitHub, designed 3 schemas, understand Airflow basics, 4/5 weeks complete?
- [ ] Month 3: 5+ mock interviews completed, 50+ applications sent, system design framework solid, 3/4 weeks complete?

### By Week 12
- [ ] 3-5 real interviews scheduled / completed?
- [ ] 70+ applications sent?
- [ ] 1-2 offers?

---

## Common Pitfalls (Avoid These)

### ❌ Pitfall 1: Jumping Between Resources
"I started DataLemur but also tried HackerRank and StrataScratch"
**Fix**: Stick with DataLemur for SQL (Weeks 1-2, 7, 9-11). StrataScratch is backup only.

### ❌ Pitfall 2: Skipping Projects
"I learned SQL and Python but have no portfolio"
**Fix**: Start Week 3 project immediately. Build projects alongside learning. Portfolio > knowledge.

### ❌ Pitfall 3: Not Tracking Time
"I did 20 problems but don't know how fast I am"
**Fix**: Time EVERY problem. Use a timer. Track speed in a spreadsheet.

### ❌ Pitfall 4: Ignoring Weak Areas
"I'm weak on CTEs but kept moving to window functions"
**Fix**: Identify weak areas weekly. Spend double-time on them. Don't advance until solid.

### ❌ Pitfall 5: Delaying Applications
"I'll apply in Week 12 when I'm ready"
**Fix**: Start applying Week 10. Applications have 2-4 week lag. More volume = more interviews.

### ❌ Pitfall 6: Only Studying, No GitHub
"I completed all projects but didn't push to GitHub"
**Fix**: GitHub is your resume. Push code daily. Make it public. Link it everywhere.

### ❌ Pitfall 7: Cramming Week 12
"I didn't do mocks until Week 12"
**Fix**: Mocks start Week 9. They're the best learning tool. Do them early and often.

---

## When to Pivot (Flexibility Within Structure)

### You should **extend a week** if:
- You're scoring < 60% on problems
- You don't understand core concepts yet
- You haven't built the project deliverable
- Your mock interview score is < 50%

**Action**: Repeat the week. Resources don't change; you just go deeper.

### You should **move faster** if:
- You're scoring > 90% on problems consistently
- You completed the project 2 days early
- Mock interviews are easy (> 80% score)
- You're bored / need more challenge

**Action**: Move to next week early. Still do the projects.

### You should **skip resources** if:
- A resource feels redundant (you already know it)
- A resource is poorly explained (try next in the list)
- A resource has outdated technology (check publish date)

**Action**: Use Resource Dashboard to find alternative. Always have a backup.

---

## Final Mindset Shift

You're not preparing for a job. You're **building a data engineering system**.

The **Roadmap** is your project plan.
The **Resource Dashboard** is your vendor list.
The **Weekly Resource Map** is your sprint breakdown.

Every week is a sprint. Every deliverable goes to GitHub. Every interview is feedback for the next one.

**This is execution, not learning.**

You've got 12 weeks, 3 tools, 50+ resources, and a proven roadmap.

**Go build.**

---

## Quick Links (Save These)

**The Three Components**:
1. Roadmap: `de-roadmap.jsx` (daily tasks)
2. Resources: `resource-dashboard.jsx` (where to learn)
3. Weekly Map: `WEEKLY_RESOURCE_MAP.md` (how to sequence)

**Tier 1 Resources** (bookmark these immediately):
- SQL: https://datalemur.com
- PySpark: https://academy.databricks.com
- Airflow: https://www.udemy.com/course/the-complete-hands-on-introduction-to-apache-airflow/
- AWS: https://www.udemy.com/course/aws-certified-data-engineer-associate/
- Mocks: https://www.pramp.com
- System Design: https://www.tryexponent.com

**Your GitHub**:
- Create: `github.com/[yourname]/data-engineering-bootcamp`
- Pin 5 best projects
- Update weekly

**Your Calendar**:
- Block 6-8 hours daily for 12 weeks
- Mark milestone dates (Week 3 first project, Week 6 orchestration, Week 9 mocks, Week 12 interviews)

---

**You're ready. Execute this plan. Land the offer.**

Questions? Check the Resource Dashboard (search topic) → find resource → deep-dive.

Good luck.
