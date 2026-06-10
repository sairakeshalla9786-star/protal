/* ========================================================
   UniPortal – Student Portal Script
   ======================================================== */

// ----------------------------------------------------------------
// MOCK STUDENT DATABASE
// In a real system, this data comes from a backend / API call.
// ----------------------------------------------------------------
const STUDENT_DB = {
  "22cs101@sunriseuniv.edu.in": {
    password: "student123",
    name: "Arjun Kumar",
    initials: "AK",
    rollNumber: "22CS101",
    regNumber: "SU2022CS0101",
    branch: "Computer Science & Engineering",
    branchShort: "CSE",
    section: "A",
    year: "3rd Year",
    semester: "V",
    cgpa: "8.74",
    feeStatus: "Partially Paid",
    email: "22cs101@sunriseuniv.edu.in",
  },
  "22ec202@sunriseuniv.edu.in": {
    password: "ecstudent",
    name: "Priya Nair",
    initials: "PN",
    rollNumber: "22EC202",
    regNumber: "SU2022EC0202",
    branch: "Electronics & Communication Engineering",
    branchShort: "ECE",
    section: "B",
    year: "3rd Year",
    semester: "V",
    cgpa: "9.12",
    feeStatus: "Paid",
    email: "22ec202@sunriseuniv.edu.in",
  },
  "21me105@sunriseuniv.edu.in": {
    password: "mechanical",
    name: "Rahul Reddy",
    initials: "RR",
    rollNumber: "21ME105",
    regNumber: "SU2021ME0105",
    branch: "Mechanical Engineering",
    branchShort: "ME",
    section: "C",
    year: "4th Year",
    semester: "VII",
    cgpa: "7.85",
    feeStatus: "Paid",
    email: "21me105@sunriseuniv.edu.in",
  },
};

// ----------------------------------------------------------------
// STATE
// ----------------------------------------------------------------
let currentStudent = null;

// ----------------------------------------------------------------
// DOM HELPERS
// ----------------------------------------------------------------
function $(id) {
  return document.getElementById(id);
}

function showPage(pageId) {
  document.querySelectorAll(".page").forEach((p) => {
    p.classList.remove("active");
    p.classList.add("hidden");
  });
  const page = $(pageId);
  page.classList.remove("hidden");
  page.classList.add("active");
}

// ----------------------------------------------------------------
// LOGIN LOGIC
// ----------------------------------------------------------------
function handleLogin() {
  const email    = $("emailInput").value.trim().toLowerCase();
  const password = $("passwordInput").value;
  const errorEl  = $("loginError");
  const btnText  = $("loginBtnText");
  const spinner  = $("loginSpinner");

  // Basic validation
  if (!email || !password) {
    errorEl.textContent = "Please enter your email and password.";
    errorEl.classList.remove("hidden");
    return;
  }

  // Simulate loading
  btnText.classList.add("hidden");
  spinner.classList.remove("hidden");
  errorEl.classList.add("hidden");

  setTimeout(() => {
    const student = STUDENT_DB[email];

    if (!student || student.password !== password) {
      // Wrong credentials
      btnText.classList.remove("hidden");
      spinner.classList.add("hidden");
      errorEl.textContent = "Incorrect email or password. Please try again.";
      errorEl.classList.remove("hidden");
      $("passwordInput").value = "";
      return;
    }

    // Success
    currentStudent = student;

    // Remember me
    if ($("rememberMe").checked) {
      sessionStorage.setItem("up_email", email);
    }

    loadDashboard(student);
    showPage("dashboardPage");

    // Reset to overview
    switchSection("overview");
  }, 900);
}

// Allow pressing Enter in the password field to trigger login
document.addEventListener("DOMContentLoaded", () => {
  $("passwordInput").addEventListener("keydown", (e) => {
    if (e.key === "Enter") handleLogin();
  });
  $("emailInput").addEventListener("keydown", (e) => {
    if (e.key === "Enter") $("passwordInput").focus();
  });

  // Password toggle
  $("togglePw").addEventListener("click", togglePasswordVisibility);

  // Sidebar nav
  document.querySelectorAll(".nav-item[data-section]").forEach((link) => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      const section = link.getAttribute("data-section");
      switchSection(section);
    });
  });

  // Auto-login if session saved
  const savedEmail = sessionStorage.getItem("up_email");
  if (savedEmail && STUDENT_DB[savedEmail]) {
    $("emailInput").value = savedEmail;
  }
});

// ----------------------------------------------------------------
// PASSWORD VISIBILITY TOGGLE
// ----------------------------------------------------------------
function togglePasswordVisibility() {
  const input = $("passwordInput");
  const icon  = $("eyeIcon");

  if (input.type === "password") {
    input.type = "text";
    icon.innerHTML = `
      <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94"/>
      <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19"/>
      <line x1="1" y1="1" x2="23" y2="23"/>
    `;
  } else {
    input.type = "password";
    icon.innerHTML = `
      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
      <circle cx="12" cy="12" r="3"/>
    `;
  }
}

// ----------------------------------------------------------------
// LOAD DASHBOARD DATA
// ----------------------------------------------------------------
function loadDashboard(student) {
  // Navbar
  $("navAvatar").textContent       = student.initials;

  // Profile hero
  $("profileAvatarLg").textContent = student.initials;
  $("studentName").textContent     = student.name;
  $("studentEmail").textContent    = student.email;
  $("badgeBranch").textContent     = student.branchShort;
  $("badgeSection").textContent    = "Section " + student.section;
  $("metaRoll").textContent        = student.rollNumber;
  $("metaReg").textContent         = student.regNumber;
  $("metaCgpa").textContent        = student.cgpa;

  // Detail rows
  $("dName").textContent    = student.name;
  $("dRoll").textContent    = student.rollNumber;
  $("dBranch").textContent  = student.branch;
  $("dSection").textContent = student.section;
  $("dEmail").textContent   = student.email;
}

// ----------------------------------------------------------------
// SECTION SWITCHING (sidebar nav)
// ----------------------------------------------------------------
function switchSection(sectionKey) {
  // Update nav active state
  document.querySelectorAll(".nav-item[data-section]").forEach((link) => {
    link.classList.toggle("active", link.getAttribute("data-section") === sectionKey);
  });

  // Show/hide sections
  document.querySelectorAll(".section").forEach((sec) => {
    sec.classList.remove("active");
    sec.classList.add("hidden");
  });

  const target = $("section-" + sectionKey);
  if (target) {
    target.classList.remove("hidden");
    target.classList.add("active");
  }
}

// ----------------------------------------------------------------
// LOGOUT
// ----------------------------------------------------------------
function handleLogout() {
  currentStudent = null;
  sessionStorage.removeItem("up_email");

  // Clear login inputs
  $("emailInput").value    = "";
  $("passwordInput").value = "";
  $("loginError").classList.add("hidden");

  showPage("loginPage");
}