---
name: organizing-stuff
description: >
  Organizational system for all artifacts the agent creates or manages:
  apps, projects, spreadsheets, images, texts, code, scripts, Jira tasks,
  and any other deliverables. Read this skill to understand where things
  belong and how to keep the workspace tidy.
category: software-development
tags: [organization, structure, conventions, jira, projects, files, artifacts]
---

# Organizing Stuff

This skill defines **where things go** and **how they stay organized**.
Every time you create, move, or reference a file, project, or artifact,
follow these conventions. Never dump files in random locations.

---

## 1. Root Layout

The owner's workspace lives under `~/Documentos/TonussiLabs/`.
Each top-level folder is a **category**, not a project.

```
~/Documentos/TonussiLabs/
├── apps/                  # Standalone applications (web, mobile, desktop, CLI)
├── scripts/               # One-off or utility scripts (bash, python, node, etc.)
├── spreadsheets/          # CSV, XLSX, Google Sheets exports, data files
├── images/                # Generated images, design assets, screenshots
├── texts/                 # Documents, notes, markdown write-ups, reports
├── code/                  # Libraries, packages, reusable modules (not full apps)
├── ideas/                 # Rough drafts, brainstorms, proof-of-concepts  ← already exists
├── jira/                  # Jira task specs, acceptance criteria, sprint notes
│   ├── backlog/           # Tasks not yet started
│   ├── in-progress/       # Active sprint tasks
│   ├── done/              # Completed task records
│   └── templates/         # Reusable ticket/task templates
├── Flutter/               # Flutter-specific projects                     ← already exists
├── Web/                   # Web-specific projects                         ← already exists
├── Study/                 # Learning material and exercises               ← already exists
├── HackerRank/            # Competitive programming                       ← already exists
├── Unity/                 # Game dev projects                             ← already exists
├── Pictures/              # Personal pictures                             ← already exists
├── Dotfiles/              # System configuration                          ← already exists
├── fourfold/              # Fourfold project                              ← already exists
├── guitarchordsinpage/    # Guitar chords project                         ← already exists
├── hermes-cloudrun/       # Hermes Agent Cloud Run project                ← already exists
└── musictheorytool/       # Music theory tool                             ← already exists
```

> **Rule**: Existing folders are never renamed or restructured without
> explicit owner approval. New artifacts go into the appropriate category
> folder. If none fits, ask the owner before creating a new top-level folder.

---

## 2. Naming Conventions

| Type                | Pattern                                    | Example                              |
| ------------------- | ------------------------------------------ | ------------------------------------ |
| **Apps / Projects** | `kebab-case`                               | `invoice-generator`                  |
| **Scripts**         | `snake_case` with extension                | `fetch_data.py`, `deploy_staging.sh` |
| **Spreadsheets**    | `snake_case` with date prefix if versioned | `2026-06-28_revenue_report.csv`      |
| **Images**          | `kebab-case` describing content            | `login-page-mockup.png`              |
| **Texts / Docs**    | `kebab-case` or `snake_case` `.md`         | `architecture-decisions.md`          |
| **Jira tasks**      | `PROJ-####_short_title.md`                 | `HERM-0042_auth_refactor.md`         |

- **No spaces** in filenames — ever.
- **Lowercase** unless there's an existing convention in the folder (e.g., `README.md`, `Makefile`).

---

## 3. App / Project Creation Checklist

When the owner asks to "create an app", "build something", or "make a new project":

1. **Ask or infer** which category folder it belongs to:
   - Full app → `apps/`
   - Flutter app → `Flutter/`
   - Web app → `Web/`
   - Quick experiment → `ideas/`
2. **Create the project directory** using `kebab-case` naming.
3. **Initialize** with the appropriate scaffolding (e.g., `npm init`, `flutter create`, `git init`).
4. **Always include**:
   - `README.md` — what it is, how to run it.
   - `.gitignore` — appropriate for the tech stack.
5. **Register in Jira** if the owner mentions a ticket or the work is non-trivial (see § 6).

---

## 4. File Type Routing

When the owner says "create a spreadsheet / image / script / text", place
it in the correct category folder — **not** in the current working directory
unless explicitly asked.

| Owner says                                 | Goes into                       | Format                 |
| ------------------------------------------ | ------------------------------- | ---------------------- |
| "make a spreadsheet" / "CSV" / "data file" | `spreadsheets/`                 | `.csv` or `.xlsx`      |
| "generate an image" / "mockup" / "design"  | `images/`                       | `.png`, `.svg`, `.jpg` |
| "write a script" / "one-off automation"    | `scripts/`                      | `.sh`, `.py`, `.js`    |
| "write a doc" / "notes" / "summary"        | `texts/`                        | `.md`                  |
| "write some code" / "library" / "module"   | `code/`                         | language-appropriate   |
| "new app" / "build me a ..."               | `apps/` (or `Flutter/`, `Web/`) | project dir            |
| "draft" / "brainstorm" / "idea"            | `ideas/`                        | `.md`                  |

> **Exception**: If the file clearly belongs _inside_ an existing project
> (e.g., "add a migration script to hermes-cloudrun"), put it in that
> project's directory, not in `scripts/`.

---

## 5. Inside-Project Organization

When working inside a project, follow its existing conventions. If the
project is new, use this default layout:

```
project-name/
├── README.md
├── .gitignore
├── src/               # Source code
├── tests/             # Test files
├── scripts/           # Project-specific scripts (build, deploy, seed)
├── docs/              # Project documentation
├── assets/            # Images, fonts, static files used by the project
└── data/              # Data files, fixtures, seeds
```

- Don't create folders that won't be used — add them when needed.
- Keep the root clean: config files (`Dockerfile`, `Makefile`, `package.json`) at root, code under `src/`.

---

## 6. Jira Tasks

The `jira/` folder tracks work items. Each task is a markdown file.

### 6.1 Directory Structure

```
jira/
├── backlog/           # Not started yet
├── in-progress/       # Currently being worked on
├── done/              # Completed (archive)
└── templates/         # Reusable task templates
```

### 6.2 Task File Format

Filename: `PROJ-####_short_title.md`

```markdown
---
ticket: PROJ-0042
title: Short descriptive title
status: backlog | in-progress | done
priority: critical | high | medium | low
assignee: owner-name
sprint: sprint-name (optional)
project: project-name
created: YYYY-MM-DD
updated: YYYY-MM-DD
due: YYYY-MM-DD (optional)
---

# PROJ-0042: Short descriptive title

## Description

What needs to be done and why.

## Acceptance Criteria

- [ ] Criterion 1
- [ ] Criterion 2
- [ ] Criterion 3

## Technical Notes

Implementation details, links, dependencies.

## Subtasks

- [ ] Subtask A
- [ ] Subtask B

## Links

- Related PR: (link)
- Related docs: (link)
- Blocks / Blocked by: PROJ-XXXX
```

### 6.3 Task Lifecycle

1. **New task** → create in `jira/backlog/`
2. **Work starts** → move to `jira/in-progress/`, update `status` frontmatter
3. **Work done** → move to `jira/done/`, update `status` and `updated` date
4. When the owner says "create a Jira task" or "track this work", create the file immediately

### 6.4 Templates

Store reusable templates in `jira/templates/`:

- `bug_report.md` — bug ticket template
- `feature_request.md` — new feature template
- `tech_debt.md` — refactoring / cleanup template
- `spike.md` — research / investigation template

---

## 7. Agent Behavior Rules

1. **Always check** if the target directory exists before creating files. Create it if missing.
2. **Never scatter** files. Every artifact has a home — find it.
3. **Announce placement**: After creating anything, tell the owner where you put it and why.
4. **When in doubt, ask**. Don't invent new top-level categories without permission.
5. **Respect existing structure**. If a project already has conventions, follow them — don't reorganize.
6. **Keep a clean root**. `~/Documentos/TonussiLabs/` should not accumulate loose files.
7. **Date-stamp volatile outputs** (reports, exports, snapshots) so they don't collide: `YYYY-MM-DD_name.ext`.
8. **Git-init non-trivial work**. If the owner asks to build something that takes more than a single file, `git init` it.
