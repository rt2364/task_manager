const taskInput = document.getElementById("taskInput");
const priorityInput = document.getElementById("priority");
const dueDateInput = document.getElementById("dueDate");

const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

const searchBox = document.getElementById("searchBox");
const themeBtn = document.getElementById("themeBtn");

let tasks =
JSON.parse(localStorage.getItem("tasks"))
|| [];

if(localStorage.getItem("theme")==="true"){

    document.body.classList.add("dark");

    themeBtn.innerText="☀️";
}

renderTasks();

addBtn.addEventListener("click",addTask);

searchBox.addEventListener(
    "keyup",
    renderTasks
);

themeBtn.addEventListener("click",()=>{

    document.body.classList.toggle("dark");

    const darkMode =
    document.body.classList.contains("dark");

    localStorage.setItem(
        "theme",
        darkMode
    );

    themeBtn.innerText =
    darkMode ? "☀️" : "🌙";
});

function addTask(){

    const text =
    taskInput.value.trim();

    if(text===""){
        alert("Enter Task");
        return;
    }

    if(priorityInput.value===""){
        alert("Select Priority");
        return;
    }

    tasks.push({

        text:text,

        priority:
        priorityInput.value,

        dueDate:
        dueDateInput.value,

        completed:false
    });

    saveTasks();

    taskInput.value="";
    dueDateInput.value="";
    priorityInput.selectedIndex=0;

    renderTasks();
}

function renderTasks(){

    taskList.innerHTML="";

    const search =
    searchBox.value.toLowerCase();

    tasks.forEach((task,index)=>{

        if(
            !task.text
            .toLowerCase()
            .includes(search)
        ){
            return;
        }

        let badgeClass="";

        if(task.priority==="High")
            badgeClass="high";

        else if(task.priority==="Medium")
            badgeClass="medium";

        else
            badgeClass="low";

        function escapeHTML(str){
            const div = document.createElement("div");
            div.textContent = str;
            return div.innerHTML;
         }
        const li =
        document.createElement("li");

        if(task.completed)
            li.classList.add("completed");

        li.innerHTML=`

        <div class="task-info">

            <h3>${escapeHTML(task.text)}</h3>

            <p>
            <span class="badge ${badgeClass}">
            ${task.priority}
            </span>
            </p>

            <p>
            Due Date:
            ${task.dueDate || "Not Set"}
            </p>

        </div>

        <div class="actions">

            <button onclick="toggleTask(${index})">
                <i class="fa-solid fa-check"></i>
            </button>

            <button onclick="editTask(${index})">
                <i class="fa-solid fa-pen"></i>
            </button>

            <button onclick="deleteTask(${index})">
                <i class="fa-solid fa-trash"></i>
            </button>

        </div>
        `;

        taskList.appendChild(li);
    });

    updateStats();
}

function toggleTask(index){

    tasks[index].completed =
    !tasks[index].completed;

    saveTasks();
    renderTasks();
}

function deleteTask(index){
    if(!confirm("Delete this task?"))
        return;

    tasks.splice(index,1);

    saveTasks();
    renderTasks();
}

function editTask(index){

    const newTask =
    prompt(
        "Edit Task",
        tasks[index].text
    );

    if(newTask===null)
        return;

    tasks[index].text =
    newTask.trim();

    saveTasks();
    renderTasks();
}

function updateStats(){

    const total =
    tasks.length;

    const completed =
    tasks.filter(
        task=>task.completed
    ).length;

    const pending =
    total - completed;

    document.getElementById(
        "totalTasks"
    ).innerText = total;

    document.getElementById(
        "completedTasks"
    ).innerText = completed;

    document.getElementById(
        "pendingTasks"
    ).innerText = pending;
}

function saveTasks(){

    localStorage.setItem(
        "tasks",
        JSON.stringify(tasks)
    );
}
