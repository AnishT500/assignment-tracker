"use client";

import { useEffect, useState } from "react";
import StudyPlan from "./StudyPlan";

export default function Home() {
  const [assignments, setAssignments] = useState([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("assignments");

      if (saved !== null) {
        const list = JSON.parse(saved);
        if (Array.isArray(list)) {
          setAssignments(list);
        }
      }
    } catch {
      // If saved data can't be read, start with an empty list.
    }

    setLoaded(true);
  }, []);

  useEffect(() => {
    // Wait for the saved list to load so we don't overwrite it with an empty list.
    if (!loaded) {
      return;
    }

    try {
      const saved = JSON.stringify(assignments);
      localStorage.setItem("assignments", saved);
    } catch {
      // The list can still be used if the browser blocks storage.
    }
  }, [assignments, loaded]);

  function addAssignment(event) {
    event.preventDefault();

    const form = event.currentTarget;
    const nameInput = form.elements.assignmentName;
    const dateInput = form.elements.dueDate;
    const name = nameInput.value.trim();
    const dueDate = dateInput.value;

    if (name === "" || dueDate === "") {
      return;
    }

    const assignment = {
      id: crypto.randomUUID(),
      name,
      dueDate,
      weekly: form.elements.weekly.checked,
      completed: false,
    };

    const updatedAssignments = assignments.slice();
    updatedAssignments.push(assignment);

    sortByDate(updatedAssignments);
    setAssignments(updatedAssignments);
    form.reset();
  }

  function sortByDate(list) {
    list.sort((first, second) => {
      return first.dueDate.localeCompare(second.dueDate, undefined, { numeric: true });
    });
  }

  function nextWeek(dueDate) {
    const date = new Date(dueDate);

    // Use UTC so the date stays the same in every time zone.
    date.setUTCDate(date.getUTCDate() + 7);
    return date.toISOString().split("T")[0];
  }

  function completeAssignment(id) {
    const nextId = crypto.randomUUID();
    setAssignments((currentAssignments) => {
      const updatedAssignments = [];

      for (const assignment of currentAssignments) {
        // Only complete each assignment once so it can't create two weekly copies.
        if (assignment.id === id && !assignment.completed) {
          const completedAssignment = {
            ...assignment,
            completed: true,
          };
          updatedAssignments.push(completedAssignment);

          if (assignment.weekly) {
            const nextAssignment = {
              id: nextId,
              name: assignment.name,
              dueDate: nextWeek(assignment.dueDate),
              weekly: true,
              completed: false,
            };
            updatedAssignments.push(nextAssignment);
          }
        } else {
          updatedAssignments.push(assignment);
        }
      }

      sortByDate(updatedAssignments);
      return updatedAssignments;
    });
  }

  function deleteAssignment(id) {
    setAssignments((currentAssignments) => {
      const remainingAssignments = [];

      for (const assignment of currentAssignments) {
        if (assignment.id !== id) {
          remainingAssignments.push(assignment);
        }
      }

      return remainingAssignments;
    });
  }

  function saveSteps(id, steps) {
    setAssignments((currentAssignments) => {
      const list = [];

      for (const assignment of currentAssignments) {
        if (assignment.id === id) {
          list.push({ ...assignment, steps });
        } else {
          list.push(assignment);
        }
      }

      return list;
    });
  }

  return (
    <main>
      <h1>Assignment Tracker</h1>

      <form onSubmit={addAssignment}>
        <label htmlFor="assignmentName">Assignment name</label>
        <input id="assignmentName" name="assignmentName" required />

        <label htmlFor="dueDate">Due date</label>
        <input id="dueDate" name="dueDate" type="date" required />

        <label>
          <input type="checkbox" name="weekly" />
          Repeat weekly
        </label>

        <button type="submit">Add assignment</button>
      </form>

      {assignments.length === 0 ? (
        <p>No assignments yet.</p>
      ) : (
        <ul>
          {assignments.map((assignment) => (
            <li key={assignment.id}>
              {assignment.name} — Due {assignment.dueDate}
              {assignment.weekly && <span> (Weekly)</span>}

              {assignment.completed ? (
                <span> (Complete)</span>
              ) : (
                <button
                  type="button"
                  onClick={() => completeAssignment(assignment.id)}
                >
                  Complete
                </button>
              )}

              <button
                type="button"
                onClick={() => deleteAssignment(assignment.id)}
              >
                Delete
              </button>

              <StudyPlan
                steps={assignment.steps || []}
                saveSteps={(steps) => saveSteps(assignment.id, steps)}
              />
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}
