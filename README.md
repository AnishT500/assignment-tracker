# Assignment Tracker
A web app for keeping track of assignments, due dates, and weekly deadlines.

## The Problem
My assignments are spread across different course pages, so it can be hard to see what’s due next. I want one place to see what I still need to finish and keep track of assignments that repeat every week.

## How It Works

The dashboard opens with an empty assignment list.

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
1. Install Git and Node.js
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

4. Open [http://localhost:3000](http://localhost:3000)

### Example

Open the app. The page displays **Assignment Tracker** and **No assignments yet.**

## Roadmap
- [x] Create the GitHub repository and add the planning documents
- [x] Set up Next.js and build the empty dashboard
- [ ] Add assignments and sort them by due date
- [ ] Let users complete and delete assignments
- [ ] Create the next occurrence of a weekly assignment
- [ ] Save and reload assignments in the browser
- [ ] Add study planning for exams and projects
- [ ] Test setup from a fresh clone and record the walkthrough

## Demo

The walkthrough will be added after it is recorded.
