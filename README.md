# InuaHub — Rise. Learn. Succeed.

**RefuTech Hackathon** · Built for Form 4 leavers in **Kakuma Refugee Camp** and **Kalobeyei Settlement**.

---

## Project summary

**Problem.** In Kakuma, secondary schools are overcrowded, learning materials are scarce, and only 2% of Form 4 candidates score the C+ needed for university entry. Girls face extra barriers, making up just 24% of secondary enrollment. Yet even those few who qualify are stuck: they compete for a handful of local scholarships, with some students waiting up to five years without securing one. Limited exposure means they struggle to find trusted opportunities or alumni willing to offer mentorship. Many lack personal phones or laptops, making document management a nightmare. There are no refugee-friendly tutorials to guide them through specific university applications, and even getting recommendation letters from teachers remains a major hurdle.

**Solution.** With InuaHub we will connect students with mentors who have already won scholarships, keep your documents safe in a private vault, and match you to opportunities based on your KCSE scores. We also provide refugee-friendly video tutorials for every application, an AI helper for instant support, and tools to simplify recommendation letters, plus a list of valuable fellowships and summits if that is your path

---

## Where to start (for judges)

1. Follow **Setup** below and open the frontend URL.
2. Sign in with the **student test account**.
3. Try the same core task as the demo video:

### Demo task

1. Open **Courses** → start **Writing for Scholarships** (personal statement).
2. Open **Scholarships** → browse the listed opportunities and save one.
3. Open **Next step / See your options** → enter sample Form 4 / KCSE grades.
4. Open **Profile → Letters** → see how to ask a teacher for a recommendation letter.
5. Open **Find a mentor** → view mentor profiles (optional: message or book).

---

## Setup

### What you need

- Node.js 20+
- PostgreSQL running locally
- Git

### Steps

```bash
# 1. Install dependencies
npm run install:all

# 2. Backend env
cp backend/.env.example backend/.env
# Edit DATABASE_URL to match your Postgres user, password, and database name.
# Example: postgresql://postgres:YOUR_PASSWORD@localhost:5432/inuaHub

# 3. Create the database in Postgres (once)
# CREATE DATABASE "inuaHub";

# 4. Migrate + seed (courses, scholarships, FAQ, team, test users)
npm run db:setup

# 5. Run (two terminals)
npm run dev:backend
npm run dev:frontend
```

- Frontend: http://localhost:5173  
- Backend API: http://localhost:3000  

---

## Test accounts

| Role    | Email             | Password    |
|---------|-------------------|-------------|
| Student | `student@inuka.app` | `ChangeMe123` |
| Mentor  | `mentor@inuka.app`  | `ChangeMe123` |
| Admin   | `admin@inuka.app`   | `ChangeMe123` |

Email verification is off in development (`REQUIRE_EMAIL_VERIFICATION=false`).

> Do not put real passwords, API keys, or private participant data in this repo.

---

## What works today

- Free course: **Writing for Scholarships** (personal statement, motivation letters, emails)
- Scholarship list (~5 seeded) with save / readiness helpers
- KCSE / Form 4 “See your options” tool → universities and colleges
- Document vault and recommendation-letter requests
- Mentorship browse / messaging flow
- InuaHub AI helper (basic mode without an API key; fuller answers if a free Gemini/Groq key is set)
- Landing page, FAQ, team, and guides focused on Kakuma & Kalobeyei

## Known limitations

- Content is intentionally small for the hackathon (1 course, ~5 scholarships)
- Some university entry data may be sample until verified with each institution
- Full AI answers need a free `AI_API_KEY` in `backend/.env` (optional)
- Google sign-in needs Google OAuth credentials (optional)
- Emails print to the terminal in development unless SMTP is configured
- Built and tested primarily for Chrome / Edge on desktop and phone browsers

---

## Why we built it this way

- **Phones first** — simple pages, mostly text lessons, works on shared devices  
- **Weak internet** — light loads, local photos, no heavy Unsplash dependency on the landing page  
- **Kakuma / Kalobeyei only (for now)** — Form 4 / KCSE language, universities and colleges (not TVET-focused)  
- **Mentor gap** — connect students with people who already succeeded with scholarships  
- **Trust** — apply only on official sites; InuaHub prepares, it does not submit applications for you  

---

## Tech stack

| Layer    | Stack                                      |
|----------|--------------------------------------------|
| Frontend | React 19, Vite, Tailwind CSS 4             |
| Backend  | Node.js, Express 5                         |
| Database | PostgreSQL + Prisma 6                      |

---

## Team

| Name            | Role                                      |
|-----------------|-------------------------------------------|
| **Kumi Yunis**  | Co-founder · Frontend & Backend Developer |
| **Auxilio Onorio** | Co-founder · UI/UX Designer            |

**Contact for organizers:** kkonda@elimishakakuma.org  

Partner context: **Elimisha Kakuma**

---

## What’s next

1. More courses and verified Kakuma-relevant scholarships  
2. Deeper offline / low-bandwidth support  
3. More mentors from Kakuma alumni pathways (WUSC, DAFI, Elimu, and others)  
4. Pilot with a small Form 4 cohort in Kakuma / Kalobeyei  

---

## License / integrity

Open-source libraries and AI tools were used during the build. The team can explain every feature submitted. Keep secrets out of git — use `backend/.env` locally only.
