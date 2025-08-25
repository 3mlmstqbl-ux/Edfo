// =========================
// الوقت والتاريخ
// =========================
function updateDateTime() {
  const now = new Date();
  const days = ["الأحد", "الاثنين", "الثلاثاء", "الأربعاء", "الخميس", "الجمعة", "السبت"];
  const day = days[now.getDay()];
  let hours = now.getHours();
  const minutes = now.getMinutes().toString().padStart(2, "0");
  const ampm = hours >= 12 ? "مساءً" : "صباحًا";
  hours = hours % 12 || 12;
  const datetimeElement = document.getElementById("datetime");
  if (datetimeElement) {
    datetimeElement.innerText = `${day}, ${now.getDate()}/${now.getMonth() + 1}/${now.getFullYear()} – ${hours}:${minutes} ${ampm}`;
  }
}
setInterval(updateDateTime, 1000);
updateDateTime();

// =========================
// البيانات الأساسية
// =========================
let data = JSON.parse(localStorage.getItem("trainingData")) || {
  level: 1,
  xp: 0,
  salary: 3000,
  rating: "ضعيف",
  badges: [],
  tasks: {}
};

function updateDashboard() {
  const xpElement = document.getElementById("xp");
  if (xpElement) xpElement.innerText = data.xp;

  const levelElement = document.getElementById("level");
  if (levelElement) levelElement.innerText = data.level;

  const salaryElement = document.getElementById("salary");
  if (salaryElement) salaryElement.innerText = data.salary;

  const ratingElement = document.getElementById("rating");
  if (ratingElement) ratingElement.innerText = data.rating;

  const badgesElement = document.getElementById("badges");
  if (badgesElement) badgesElement.innerText = data.badges.join(", ") || "لا يوجد";
}
updateDashboard();

function saveData() {
  localStorage.setItem("trainingData", JSON.stringify(data));
}

// =========================
// تصدير بيانات JSON
// =========================
function exportData() {
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "training_data.json";
  a.click();
  URL.revokeObjectURL(url);
}

// هذه الوظائف لم تعد تستخدم في index.html بعد الانتقال لصفحة المحاسبة المنفصلة
// ولكن يمكن الاحتفاظ بها للمسارات الأخرى إذا تم تطويرها لاحقًا
function openPath(path) {
  if (!data.tasks[path]) data.tasks[path] = [];
  const content = document.getElementById("pathContent");
  if (content) {
    content.innerHTML = `<h2>${path}</h2>
    <p>هنا تعرض المهام الخاصة بمسار ${path}.</p>
    <button onclick="completeTask(\'${path}\')">إنهاء مهمة +10XP</button>
    <ul id="taskList"></ul>`;
    renderTasks(path);
  }
}

function completeTask(path) {
  data.xp += 10;
  data.tasks[path].push({ task: "مهمة جديدة", date: new Date().toISOString() });
  if (data.xp >= 100) {
    data.level++;
    data.xp = 0;
    data.badges.push("ترقية مستوى");
  }
  data.salary = 3000 + (data.level - 1) * 250;
  if (data.xp < 50) data.rating = "ضعيف";
  else if (data.xp < 100) data.rating = "جيد";
  else data.rating = "ممتاز";
  updateDashboard();
  renderTasks(path);
  saveData();
}

function renderTasks(path) {
  const list = document.getElementById("taskList");
  if (list) {
    list.innerHTML = "";
    data.tasks[path].forEach((t, i) => {
      let li = document.createElement("li");
      li.innerText = `${i + 1}. ${t.task} (${new Date(t.date).toLocaleString()})`;
      list.appendChild(li);
    });
  }
}

