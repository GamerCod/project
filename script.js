// Hamburger menu

const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.querySelector(".nav-links");

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("active");
  });
}

// Forgot password
const form = document.getElementById('forgot-form');
const msg = document.getElementById('success-msg');

if (form && msg) {
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    msg.style.display = 'block';
  });
}

// Signup form
const signupForm = document.getElementById("signupForm");

if (signupForm) {
  signupForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;
    const confirmPassword = document.getElementById("confirmPassword").value;

    // check if passwords match
    if (password !== confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    localStorage.setItem("userEmail", email);
    localStorage.setItem("userPassword", password);

    // simulate success
    alert("Signup successful!");

    // redirect to login
    window.location.href = "login.html";
  });
}



// Login form
const loginForm = document.getElementById("loginForm");

if (loginForm) {
  loginForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    // 🔥 GET STORED USER
    const savedEmail = localStorage.getItem("userEmail");
    const savedPassword = localStorage.getItem("userPassword");

    // 🔥 CHECK MATCH
    if (email === savedEmail && password === savedPassword) {
      window.location.href = "dashboard.html";
    } else {
      alert("Invalid login");
    }
  });
}



//log out
const logoutBtn = document.getElementById("logoutBtn");

if (logoutBtn) {
  logoutBtn.addEventListener("click", function () {
    window.location.href = "login.html";
  });
}

// Username
const username = document.getElementById("username");

if (username) {
  const email = localStorage.getItem("userEmail");
  username.textContent = email || "User";
}




// DASHBOARD - FETCH COURSES
const cardContainer = document.getElementById("cardContainer");

const courses = [
  {
    title: "HTML & CSS Mastery",
    description: "Design beautiful and responsive websites.",
    image: "image.png",
     link: "course.html"


  },
  {
    title: "JavaScript for Beginners",
    description: "Learn JavaScript from scratch and build real apps.",
    image: "image.png",
     link: "course.html"
  },
  {
    title: "React Crash Course",
    description: "Build modern web apps using React.",
    image: "image.png",
     link: "course.html"
  },

  {
    title: "Java Crash Course",
    description: "Build modern apps using Java.",
    image: "image.png",
     link: "course.html"
  },

  {
    title: "PHP Crash Course",
    description: "Build modern apps using Java.",
    image: "image.png",
     link: "course.html"
  },


  {
    title: "PHP Crash Course",
    description: "Build modern apps using Java.",
    image: "image.png",
     link: "course.html"
  },


  {
    title: "PHP Crash Course",
    description: "Build modern apps using Java.",
    image: "image.png",
    link: "course.html"
  },


  {
    title: "PHP Crash Course",
    description: "Build modern apps using Java.",
    image: "image.png",
    link: "course.html"
  }
];

if (cardContainer) {
  courses.forEach(course => {
    const card = document.createElement("div");

    card.classList.add("card");

    card.innerHTML = `
      <img src="${course.image}" width="100%">
      <h3>${course.title}</h3>
      <p>${course.description}</p>
      <button class="card-btn" onclick="openCourse('${course.link}')">
    Start Course
  </button>

`;

    cardContainer.appendChild(card);
  });
}

function openCourse(link) {
  window.location.href = link;
}