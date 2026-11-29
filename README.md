# Assignment Tracker
A web app for keeping track of assignments, due dates, and weekly deadlines.

## The Problem
My assignments are spread across different course pages, so it can be hard to see what’s due next. I want one place to see what I still need to finish and keep track of assignments that repeat every week.

## How It Works
The plan is to let students add assignments with a name and due date, then show them in order of what’s due first. Students will be able to complete or delete assignments. Completing a weekly assignment will create a new incomplete copy due seven days after the original due date. The browser will save the list so it’s still there after a refresh.

[Eisenhower Matrix](./eisenhower-matrix.pdf)

[System Diagram](./assignment-tracker-system.png)

## Tech Stack
- JavaScript, HTML, and CSS
- Next.js and React for the dashboard
- Node.js and npm for running the app locally
- Browser `localStorage` for saving assignments
- VS Code, Git, and GitHub for development and version control

## Setup
The app is still in development. Local setup instructions and a working example will be added once the dashboard is running.

## Roadmap
- [x] Create the GitHub repository and add the planning documents
- [ ] Set up Next.js and build the empty dashboard
- [ ] Add assignments and sort them by due date
- [ ] Let users complete and delete assignments
- [ ] Create the next occurrence of a weekly assignment
- [ ] Save and reload assignments in the browser
- [ ] Add study planning for exams and projects
- [ ] Test setup from a fresh clone and record the walkthrough
