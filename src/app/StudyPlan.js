export default function StudyPlan({ steps, saveSteps }) {
  function addStep(event) {
    event.preventDefault();

    const form = event.currentTarget;
    const text = form.elements.step.value.trim();

    if (text === "") {
      return;
    }

    const step = {
      id: crypto.randomUUID(),
      text,
      done: false,
    };

    const list = steps.slice();
    list.push(step);
    saveSteps(list);
    form.reset();
  }

  function toggleStep(id) {
    const list = [];

    for (const step of steps) {
      if (step.id === id) {
        list.push({ ...step, done: !step.done });
      } else {
        list.push(step);
      }
    }

    saveSteps(list);
  }

  return (
    <details>
      <summary>Study plan</summary>

      <form onSubmit={addStep}>
        <label>
          Study step
          <input name="step" required />
        </label>
        <button type="submit">Add step</button>
      </form>

      {steps.length > 0 && (
        <ul>
          {steps.map((step) => (
            <li key={step.id}>
              <label>
                <input
                  type="checkbox"
                  checked={step.done}
                  onChange={() => toggleStep(step.id)}
                />
                {step.text}
              </label>
            </li>
          ))}
        </ul>
      )}
    </details>
  );
}
