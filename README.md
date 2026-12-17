# Team Desk

Leave/WFH, extra work, tasks, stats and team bonding for the team. It runs as a static website on **GitHub Pages**, with data stored in **Google Firebase** (free Spark plan).

## What it does

| Tab | Who sees it | What it's for |
|---|---|---|
| Calendar | Managers | Month view of who is on leave or WFH, Saturday duty, days over the "max away" limit |
| Today | Everyone | Log extra work (date, hours, what you worked on), my open tasks |
| Leave & WFH | Everyone | Request leave or WFH; managers approve or decline |
| Tasks | Everyone | Task board; managers assign to anyone, members add their own |
| Timesheet | Everyone (managers: everyone's) | Extra work by month: date, person, extra hours, what they worked on. CSV download |
| Team | Everyone | Team overview; managers set Saturday groups, display names and settings |
| Team bonding | Everyone (managers edit) | One activity per two-month cycle, done / planned / missed |
| Docker images | Everyone (managers edit) | Images in the private registry: each repo's versions with tags, digest, commit note, push date and who pushed. Managers import by pasting `aws ecr describe-images` output (all repos at once; the command is shown in the app), `list-images` output or the team sheet |
| Stats | Managers | Tasks, working days, WFH, leave, extra hours, office % per person |

### Notifications

The 🔔 button in the top bar shows a red count of new items:

- **Managers:** every new leave or WFH request from the team.
- **Everyone:** tasks someone else gives you, and approvals or declines of your own leave or WFH requests.

Press **Turn on desktop alerts** in the panel to get a pop-up on your computer when something new comes in. Pop-ups only work while Team Desk is open in a browser tab. Alerts with the site closed would need Firebase Cloud Messaging and Cloud Functions, which the free Spark plan doesn't include.

### Team rules built in

- **No check-in / check-out.** Everyone is counted as working on their working days unless they have approved leave or WFH.
- **Extra work:** anyone who works past their hours or on a day off logs it on the Today tab: date, hours and what they worked on (up to 30 days back; one entry per day, saving again replaces it).
- **WFH:** 1 day per week. A second WFH day in a week shows a warning on the request form, and is flagged red for the manager.
- **Office attendance:** target 67% = days not on approved WFH ÷ working days so far, not counting approved leave. Shown on each person's Today card, in Team overview and in Stats.
- **Saturdays:** 5 groups of 2 take turns (set in Team overview); everyone else is off. The calendar marks a Saturday in red if its group doesn't have exactly 2 people.
- **Team bonding:** one activity every two months.

### Who can change what

| | Members | Managers |
|---|---|---|
| Log own extra work | ✓ | ✓ |
| See other people's extra work (Timesheet, Stats) | — | ✓ |
| Own leave/WFH requests | ✓ (only they and managers can see them) | ✓ |
| Approve / decline requests | — | ✓ |
| Tasks | Update their own; add tasks for themselves | Assign to anyone, edit any |
| Saturday groups, settings, team bonding | — (can view) | ✓ |
| Docker images list (and pushing to the private registry) | — (can view) | ✓ |

These rules are enforced by the database (`firestore.rules`), not only by the page.

## Files

| File | What it is |
|---|---|
| `index.html` | The website |
| `config.js` | Firebase settings and allowed email domain. No emails |
| `firestore.rules` | Database security rules, pasted into the Firebase console |
| `.nojekyll` | Tells GitHub Pages to serve the files as they are |

## Setup

### 1. Firebase (project "Team Monitor")

1. **Databases & Storage > Firestore > Create database.** Location **asia-south1 (Mumbai)**, **production mode**.
2. Firestore **Rules** tab: replace everything with `firestore.rules` (after fixing the emails, step 3), click **Publish**.
3. **Security > Authentication > Get started > Sign-in method > Email/Password** > enable > **Save**.
4. **Project Overview > `</>` (Web)** > register an app (no Hosting) > copy the six `firebaseConfig` values into `config.js`.

### 2. Fill in the team

The team is stored in the database, not in the code.

**Owners** (admins: always managers, never locked out, may use a non-company email). Do this **before** publishing `firestore.rules`. In Firebase console > Firestore Database > Data:

1. **+ Start collection** > Collection ID `config` > **Next**.
2. Document ID `owners` (type it; don't use Auto-ID).
3. Field name `emails`, type **array**. Add each owner's email as a **string** item, all lowercase.
4. **Save**.

Edit this document in the console to add or remove an owner; the app can't change it. No emails go in `firestore.rules` or the code.

- An owner with a company email is a **manager on the team**.
- An owner with any other email is the **admin account** (`gagank4911@gmail.com`): full access, but not shown as part of the team. It also needs a team record, added in the console (the Team tab only accepts company emails): `members` > **+ Add document** > Document ID = the admin email, string fields `id` = `admin`, `name` = `Admin`, `role` = `manager`.

**Signing in as the admin:** open Team Desk, enter the admin email and password, press **Sign in** (not Create account). Forgot the password? Enter the email and press **Forgot password**. If you see "Only @… email addresses can use Team Desk", the email is missing from `config/owners` or the new rules aren't published. If you see "Not on the team yet", the `members` record above is missing.

Everyone else is added in the app: **Team tab > Add a teammate**, with their work email (lowercase), role, birthday and Saturday group.

### 3. GitHub Pages

1. New repository, e.g. `team-desk`. **Add file > Upload files**, add all four files, **Commit changes**.
2. **Settings > Pages** > Deploy from a branch > **main** / **(root)** > **Save**.
3. Site: `https://<your-username>.github.io/team-desk/`

### 4. Allow the site to sign in

Firebase **Authentication > Settings > Authorized domains > Add domain** > `<your-username>.github.io`.

### 5. First sign-in

Each person opens the site, enters their work email and a password, clicks **Create account**, clicks the link in the verification email, then comes back and clicks **Continue**.

The first time an owner signs in to an empty database, they are added as a manager. They then add everyone else in the **Team** tab and set the Saturday groups (2 people each) and the rota start date.

## Data in Firestore

| Path | Contents |
|---|---|
| `config/owners` | `emails`: the owners. Console only |
| `members/<email>` | The team list: `id`, `name`, `role` (member/manager). Who can sign in |
| `people/<name>` | Team roster |
| `people/<name>/attendance/<YYYY-MM-DD>` | Extra work: `xMin` (minutes), `otTask` (what), `xAt`. Older days also have check-in data (`inAt`, `outAt`, `mode`) |
| `people/<name>/tasks/<id>` | Tasks |
| `leave/<name>/requests/<id>` | Leave / WFH requests |
| `approvals/<name>/items/<id>` | Manager decisions |
| `holds/<id>` | Anonymous "someone is away" markers for the daily limit |
| `settings/team` | Leave allowance, hours, max away per day, Saturday groups, display names |
| `events/<id>` | Team bonding activities |
| `images/<repo>` | One per repo (`/` in the name stored as `~`): `name`, `uri`, `versions` (newest first: `k`, `digest`, `tags`, `note`, `pushedAt`, `pushedBy`), `updatedBy`, `updatedAt` |

Browse or export everything in Firebase console > Firestore Database > Data.

## Adding or removing a person

A manager uses the **Team** tab: **Add a teammate** to add someone, **Remove** to take them off. Nothing changes in the code. Owners are changed in the Firebase console (`config/owners`).
