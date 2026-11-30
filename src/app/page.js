"use client";

import { useState } from "react";

export default function Home() {
  const [assignments, setAssignments] = useState([]);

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
      completed: false,
    };

    const updatedAssignments = assignments.slice();
    updatedAssignments.push(assignment);

    // Dates put the year first, so we can sort them without converting them.
    updatedAssignments.sort((first, second) => {
      const firstDate = first.dueDate;
      const secondDate = second.dueDate;

      return firstDate.localeCompare(secondDate, undefined, {
        numeric: true,
      });
    });

    setAssignments(updatedAssignments);
    form.reset();
  }

  function completeAssignment(id) {
    setAssignments((currentAssignments) => {
      const updatedAssignments = [];

      for (const assignment of currentAssignments) {
        if (assignment.id === id) {
          const completedAssignment = {
            ...assignment,
            completed: true,
          };
          updatedAssignments.push(completedAssignment);
        } else {
          updatedAssignments.push(assignment);
        }
      }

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

  return (
    <main>
      <h1>Assignment Tracker</h1>

      <form onSubmit={addAssignment}>
        <label htmlFor="assignmentName">Assignment name</label>
        <input id="assignmentName" name="assignmentName" required />

        <label htmlFor="dueDate">Due date</label>
        <input id="dueDate" name="dueDate" type="date" required />

        <button type="submit">Add assignment</button>
      </form>

      {assignments.length === 0 ? (
        <p>No assignments yet.</p>
      ) : (
        <ul>
          {assignments.map((assignment) => (
            <li key={assignment.id}>
              {assignment.name} — Due {assignment.dueDate}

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
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}
