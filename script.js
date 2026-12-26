var para = document.getElementById("para");

// Task 1: add class
document.getElementById("addBtn").onclick = function () {
  para.classList.add("highlight");
};

// Task 2: remove class
document.getElementById("removeBtn").onclick = function () {
  para.classList.remove("highlight");
};

// Task 3: toggle class
document.getElementById("toggleBtn").onclick = function () {
  para.classList.toggle("highlight");
};

// Task 4: check class
document.getElementById("checkBtn").onclick = function () {
  if (para.classList.contains("highlight")) {
    alert("Class exists");
  } else {
    alert("Class not exists");
  }
};

// Task 5: active button
var buyBtn = document.getElementById("buyBtn");
buyBtn.onclick = function () {
  buyBtn.classList.toggle("active-btn");
};

// Task 6: dark mode
document.getElementById("darkBtn").onclick = function () {
  document.body.classList.toggle("dark-mode");
};