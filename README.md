# Assignment Tracker
A web app for keeping track of assignments, due dates, and weekly deadlines.

## The Problem
My assignments are spread across different course pages, so it can be hard to see what’s due next. I want one place to see what I still need to finish and keep track of assignments that repeat every week.

## How It Works
Add assignments with a name and due date. The dashboard shows them in order of what’s due first. You can complete or delete any assignment. Completing a weekly assignment creates a new incomplete copy due seven days after the original due date. Open Study plan on any assignment to add and check off steps for an exam or project. Assignments and study steps are saved in the same browser so they’re still there after a refresh.

![System Diagram](./assignment-tracker-system.png)

## Tech Stack
- JavaScript, HTML, and CSS
- Next.js and React for the dashboard
- Node.js and npm for running the app locally
- Browser `localStorage` for saving assignments
- VS Code, Git, and GitHub for development and version control

## Setup
1. Install Git and Node.js 20.9 or newer.
2. Clone the repo and open its folder.

   ```bash
   git clone https://github.com/AnishT500/assignment-tracker.git
   cd assignment-tracker
   ```

3. Install the dependencies and start the app.

   ```bash
   npm install
   npm run dev
   ```

   If Turbopack fails to start, run `npm run dev -- --webpack`.

4. Open [http://localhost:3000](http://localhost:3000)

### Example
Add an assignment called Math Homework with a due date of December 3, 2026. Check Repeat weekly and click Add assignment. When you mark it complete, you’ll see a new copy due December 10, 2026. Refresh the page and both entries will still be there.

## Roadmap
- [x] Create the GitHub repository and add the planning documents
- [x] Set up Next.js and build the empty dashboard
- [x] Add assignments and sort them by due date
- [x] Let users complete and delete assignments
- [x] Create the next occurrence of a weekly assignment
- [x] Save and reload assignments in the browser
- [x] Add study planning for exams and projects
- [x] Test setup from a fresh clone and record the walkthrough

## Future release features
- [ ] Automated text reminders
- [ ] Automated phone calls

[Eisenhower Matrix](./eisenhower-matrix.pdf)

## Demo

[Watch the Assignment Tracker walkthrough](https://drive.google.com/file/d/1iwR-0DVt-Lkk7aNa4Rx-rviJI59CJM_v/view?usp=sharing)
