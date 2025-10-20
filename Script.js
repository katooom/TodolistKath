// === Registration ===
function register() {
  const username = document.getElementById("regUsername").value.trim();
  const password = document.getElementById("regPassword").value.trim();

  if (!username || !password) {
    alert("Please fill in all fields!");
    return;
  }

  localStorage.setItem("username", username);
  localStorage.setItem("password", password);
  alert("Registration successful! You can now log in.");
  window.location.href = "index.html";
}

// === Login ===
function login() {
  const username = document.getElementById("loginUsername").value.trim();
  const password = document.getElementById("loginPassword").value.trim();
  const storedUser = localStorage.getItem("username");
  const storedPass = localStorage.getItem("password");

  if (username === storedUser && password === storedPass) {
    alert("Login successful!");
    localStorage.setItem("loggedIn", "true");
    window.location.href = "Dashboard.html";
  } else {
    alert("Invalid username or password!");
  }
}

// === Logout ===
function logout() {
  localStorage.removeItem("loggedIn");
  window.location.href = "index.html";
}

// === Dashboard Features ===
let deletedTasks = JSON.parse(localStorage.getItem("deletedTasks")) || [];

// Update Date & Time
function updateDateTime() {
  const now = new Date();
  const dt = document.getElementById("datetime");
  if (dt)
    dt.textContent = now.toLocaleString("en-US", { dateStyle: "medium", timeStyle: "short" });
}
setInterval(updateDateTime, 1000);
updateDateTime();

function toggleMenu() {
  const menu = document.getElementById("menu");
  if (menu) menu.classList.toggle("hidden");
}

function addTask() {
  const input = document.getElementById("taskInput");
  if (!input) return;
  const task = input.value.trim();
  if (!task) return alert("Enter a task!");

  const list = document.getElementById("taskList");
  const li = document.createElement("li");

  const text = document.createElement("span");
  text.textContent = task;

  const delBtn = document.createElement("button");
  delBtn.textContent = "Delete";
  delBtn.className = "delete-btn";
  delBtn.onclick = () => deleteTask(li, task);

  li.appendChild(text);
  li.appendChild(delBtn);
  list.appendChild(li);
  input.value = "";
}

function deleteTask(li, taskText) {
  li.remove();
  deletedTasks.push(taskText);
  localStorage.setItem("deletedTasks", JSON.stringify(deletedTasks));
}

// === Trash Modal ===
function openTrash() {
  document.getElementById("trashModal").classList.remove("hidden");
  showTrash();
}
function closeTrash() {
  document.getElementById("trashModal").classList.add("hidden");
}
function showTrash() {
  const trashList = document.getElementById("trashList");
  trashList.innerHTML = "";
  deletedTasks.forEach(task => {
    const li = document.createElement("li");
    li.textContent = task;
    trashList.appendChild(li);
  });
}
function recoverAll() {
  const list = document.getElementById("taskList");
  deletedTasks.forEach(task => {
    const li = document.createElement("li");
    const text = document.createElement("span");
    text.textContent = task;
    const delBtn = document.createElement("button");
    delBtn.textContent = "Delete";
    delBtn.className = "delete-btn";
    delBtn.onclick = () => deleteTask(li, task);
    li.appendChild(text);
    li.appendChild(delBtn);
    list.appendChild(li);
  });
  deletedTasks = [];
  localStorage.setItem("deletedTasks", JSON.stringify(deletedTasks));
  showTrash();
}
function clearTrash() {
  deletedTasks = [];
  localStorage.setItem("deletedTasks", JSON.stringify(deletedTasks));
  showTrash();
}