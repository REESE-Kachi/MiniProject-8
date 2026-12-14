const form = document.querySelector("#habit-form");
const input = document.querySelector("#habit-input");
const habitList = document.querySelector("#habit-list");
const progress = document.querySelector("#progress");

let habits = loadHabits();

function loadHabits() {
    try {
        return JSON.parse(localStorage.getItem("habits")) || [];
    } catch {
        return [];
    }
}

function saveHabits() {
    localStorage.setItem("habits", JSON.stringify(habits));
}

function render() {
    habitList.replaceChildren();

    if (habits.length === 0) {
        const empty = document.createElement("li");
        empty.className = "empty-state";
        empty.textContent = "No habits yet...";
        habitList.append(empty);
    } else {
        habits.forEach((habit) => {
            const item = document.createElement("li");
            item.className = `habit${habit.done ? " done" : ""}`;

            const toggle = document.createElement("input");
            toggle.className = "habit-toggle";
            toggle.type = "checkbox";
            toggle.checked = habit.done;
            toggle.setAttribute("aria-label", `Mark ${habit.name} as ${habit.done ? "not done" : "done"}`);
            toggle.addEventListener("change", () => {
                habit.done = toggle.checked;
                saveHabits();
                render();
            });

            const name = document.createElement("span");
            name.className = "habit-name";
            name.textContent = habit.name;

            const remove = document.createElement("button");
            remove.className = "remove-button";
            remove.type = "button";
            remove.textContent = "×";
            remove.setAttribute("aria-label", `Remove ${habit.name}`);
            remove.addEventListener("click", () => {
                habits = habits.filter((current) => current.id !== habit.id);
                saveHabits();
                render();
            });

            item.append(toggle, name, remove);
            habitList.append(item);
        });
    }

    const completed = habits.filter((habit) => habit.done).length;
    progress.textContent = `${completed} of ${habits.length} complete`;
}

form.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = input.value.trim();
    if (!name) return;

    habits.push({
        id: globalThis.crypto && crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}-${Math.random()}`,
        name,
        done: false
    });

    input.value = "";
    saveHabits();
    render();
    input.focus();
});

render();
