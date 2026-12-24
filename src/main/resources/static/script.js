const api = "/api/tasks";

async function loadTasks() {

    const response = await fetch(api);
    const tasks = await response.json();

    const list = document.getElementById("taskList");

    list.innerHTML = "";

    tasks.forEach(task => {

        list.innerHTML += `
            <div class="task">

                <h3>${task.title}</h3>

                <p>${task.description || ""}</p>

                <p>Status:
                ${task.completed ? "Completed" : "Pending"}
                </p>

                <button onclick="completeTask(${task.id})">
                    Complete
                </button>

                <button onclick="editTask(${task.id},
                '${task.title.replace(/'/g, "\\'")}')">
                    Edit
                </button>

                <button onclick="deleteTask(${task.id})">
                    Delete
                </button>

            </div>
        `;
    });
}

async function addTask() {

    const title = document.getElementById("title").value.trim();

    const description =
        document.getElementById("description").value.trim();

    if (!title) {
        alert("Please enter task title");
        return;
    }

    await fetch(api, {
        method: "POST",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify({
            title: title,
            description: description,
            completed: false
        })
    });

    document.getElementById("title").value = "";
    document.getElementById("description").value = "";

    loadTasks();
}

async function deleteTask(id) {

    await fetch(`${api}/${id}`, {
        method: "DELETE"
    });

    loadTasks();
}

async function completeTask(id) {

    const response = await fetch(`${api}/${id}`);
    const task = await response.json();

    task.completed = true;

    await fetch(`${api}/${id}`, {
        method: "PUT",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify(task)
    });

    loadTasks();
}

async function editTask(id, oldTitle) {

    const newTitle = prompt("Enter new task title", oldTitle);

    if (newTitle === null || !newTitle.trim()) {
        return;
    }

    const response = await fetch(`${api}/${id}`);
    const task = await response.json();

    task.title = newTitle.trim();

    await fetch(`${api}/${id}`, {
        method: "PUT",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify(task)
    });

    loadTasks();
}

loadTasks();