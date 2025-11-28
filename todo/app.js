const input = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

function createTask(text) {
    const li = document.createElement("li");
    li.className = "task";

    li.innerHTML = `
        <input type="checkbox" class="check">
        <span>${text}</span>
        <button class="deleteBtn">X</button>
    `;

    // Mark complete
    li.querySelector(".check").addEventListener("change", (e) => {
        li.querySelector("span").classList.toggle("completed");
    });

    // Delete task
    li.querySelector(".deleteBtn").addEventListener("click", () => {
        li.remove();
    });

    return li;
}

addBtn.addEventListener("click", () => {
    const text = input.value.trim();
    if (text === "") return;

    const task = createTask(text);
    taskList.appendChild(task);
    input.value = "";
});
