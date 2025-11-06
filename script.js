let body = document.querySelector("#body");
let taskContainner = document.querySelector(".containner");
let btn = document.querySelector("#Btn");
let taskBox = document.querySelector("#taskInput");
let tasklist = document.querySelector("#taskList");

btn.addEventListener("click", addTask);
function addTask() {
  const task = taskBox.value.trim();
  if (task === "") {
    alert("Enter your Task");
    return;
  }
  taskBox.value = "";

  

  const list = document.createElement("li");
  list.textContent = task;
  list.classList.add("task_list");
  tasklist.appendChild(list);

  const delBtn = document.createElement("button");
  delBtn.textContent = "remove";
  delBtn.classList.add("remove_Btn");
  list.appendChild(delBtn);

  delBtn.addEventListener("click", function (e) {
    list.remove();

    saveTask();
  });
  saveTask();

  list.addEventListener("click", function (e) {
    if (e.target.tagName === "BUTTON") return;

    list.classList.toggle("completed");
    saveTask();
  });
}

function saveTask() {
  const allTask = [];
  tasklist.querySelectorAll("li").forEach((listItems) => {
    allTask.push({
      text: listItems.firstChild.textContent,
      completed: listItems.classList.contains("completed"),
    });
  });
  localStorage.setItem("allTask", JSON.stringify(allTask));
}

function loadTask() {
  const saved = JSON.parse(localStorage.getItem("allTask"));
  if (!saved) return;
  saved.forEach((task) => {
    const li = document.createElement("li");
    li.classList.add("task_list");
    li.textContent = task.text;
    if (task.completed) li.classList.add("completed");

    const delBtn = document.createElement("button");
    delBtn.textContent = "remove";
    delBtn.classList.add("remove_Btn");
    li.appendChild(delBtn);

    delBtn.addEventListener("click", function (e) {
      li.remove();

      saveTask();
    });

    li.addEventListener("click", function (e) {
      if (e.target.tagName === "BUTTON") return;
      li.classList.toggle("completed");
      saveTask();
    });
    tasklist.append(li);
  });
}
loadTask();
