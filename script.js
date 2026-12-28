
// EduBangla App JavaScript

// Login Function
function login() {
  const username = document.getElementById("username").value.trim();
  const password = document.getElementById("password").value;
  const message = document.getElementById("message");

  if (username === "" || password === "") {
    message.textContent = "নাম ও পাসওয়ার্ড লিখুন।";
    return;
  }

  message.textContent = "স্বাগতম " + username + "!";
  localStorage.setItem("edubangla_user", username);
}

// Course Function
function showMessage(subject) {
  alert(subject + " বিভাগের নোট ও পাঠ শীঘ্রই যুক্ত করা হবে।");
}

// Semester List
const semesters = document.getElementById("semesters");

if (semesters) {
  for (let i = 1; i <= 8; i++) {
    const item = document.createElement("div");

    item.className = "semester-item";
    item.textContent = "সেমিস্টার " + i;

    item.onclick = function () {
      alert("সেমিস্টার " + i + " এর পাঠ শীঘ্রই যুক্ত করা হবে।");
    };

    semesters.appendChild(item);
  }
}

// Welcome Back
window.addEventListener("load", function () {
  const savedUser = localStorage.getItem("edubangla_user");

  if (savedUser) {
    console.log("Welcome back " + savedUser);
  }
});
