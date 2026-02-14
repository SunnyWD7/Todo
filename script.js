let Todo = document.querySelector("#todo");
let Progress = document.querySelector("#inprogress");
let Done = document.querySelector("#done");

let taskData = {};
let dragelement = null;

/* ================= LOAD FROM LOCAL STORAGE ================= */
if (localStorage.getItem("task")) {
  const data = JSON.parse(localStorage.getItem("task"));

  for (const col in data) {
    const column = document.querySelector(`#${col}`);

    data[col].forEach(task => {
      const div = document.createElement("div");
      div.classList.add("task");
      div.setAttribute("draggable", "true");

      div.innerHTML = `
        <h2>${task.title}</h2>
        <p>${task.desc}</p>
        <button class="delete-btn">Delete</button>
      `;

      column.appendChild(div);

      /* drag */
      div.addEventListener("dragstart", () => {
        dragelement = div;
      });

      /* delete */
      div.querySelector(".delete-btn").addEventListener("click", () => {
        div.remove();
        updateCount();
      });
    });
  }
}

/* ================= UPDATE COUNT & STORAGE ================= */
function updateCount() {
  let columns = [Todo, Progress, Done];

  columns.forEach(col => {
    const tasks = col.querySelectorAll(".task");
    const count = col.querySelector(".right");

    taskData[col.id] = Array.from(tasks).map(t => ({
      title: t.querySelector("h2").innerText,
      desc: t.querySelector("p").innerText
    }));

    if (count) count.innerText = tasks.length;
  });

  localStorage.setItem("task", JSON.stringify(taskData));
}

/* ================= DRAG FUNCTIONS ================= */
function adddragfn(column) {
  column.addEventListener("dragover", e => {
    e.preventDefault();
    column.classList.add("hover-over");
  });

  column.addEventListener("dragleave", () => {
    column.classList.remove("hover-over");
  });

  column.addEventListener("drop", e => {
    e.preventDefault();

    if (dragelement) {
      column.appendChild(dragelement);
      dragelement = null;
      updateCount();
    }

    column.classList.remove("hover-over");
  });
}

adddragfn(Todo);
adddragfn(Progress);
adddragfn(Done);

/* ================= MODAL ================= */
const toggleModalBtn = document.querySelector("#toggle-modal");
const modal = document.querySelector(".modal");
const modalbg = document.querySelector(".bg");
const addTaskbtn = document.querySelector("#add-new-task");

toggleModalBtn.addEventListener("click", () => {
  modal.classList.toggle("active");
});

modalbg.addEventListener("click", () => {
  modal.classList.remove("active");
});

/* ================= ADD NEW TASK ================= */
addTaskbtn.addEventListener("click", () => {
  const taskTitle = document.querySelector("#add-task-input").value.trim();
  const taskDesc = document.querySelector("#add-task-des").value.trim();

  if (!taskTitle) return;

  const div = document.createElement("div");
  div.classList.add("task");
  div.setAttribute("draggable", "true");

  div.innerHTML = `
    <h2>${taskTitle}</h2>
    <p>${taskDesc}</p>
    <button class="delete-btn">Delete</button>
  `;

  Todo.appendChild(div);

  /* drag */
  div.addEventListener("dragstart", () => {
    dragelement = div;
  });

  /* delete */
  div.querySelector(".delete-btn").addEventListener("click", () => {
    div.remove();
    updateCount();
  });

  updateCount();

  modal.classList.remove("active");

  document.querySelector("#add-task-input").value = "";
  document.querySelector("#add-task-des").value = "";
});

updateCount();
