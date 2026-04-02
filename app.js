// Menu toggle
const menuBtn = document.getElementById("menu-btn");
const menu = document.getElementById("menu");

menuBtn.addEventListener("click", () => {
  menu.classList.toggle("hidden");
});


// Typing effect
const text = ["Full Stack Developer", "React Developer", "Node.js Developer"];
let i = 0, j = 0;
let currentText = "";
let isDeleting = false;

function type() {
  currentText = text[i];

  if (!isDeleting) {
    document.getElementById("typing").innerText = currentText.substring(0, j++);
    if (j > currentText.length) {
      isDeleting = true;
      setTimeout(type, 1000);
      return;
    }
  } else {
    document.getElementById("typing").innerText = currentText.substring(0, j--);
    if (j === 0) {
      isDeleting = false;
      i = (i + 1) % text.length;
    }
  }

  setTimeout(type, isDeleting ? 50 : 100);
}

type();


// Skills
const skills = ["JavaScript", "React", "Node.js", "MySQL", "C#", "ASP.NET"];

const skillsContainer = document.getElementById("skills-container");

skills.forEach(skill => {
  const div = document.createElement("div");
  div.className = "card bg-white/10 backdrop-blur-md p-4 rounded text-center";
  div.innerText = skill;
  skillsContainer.appendChild(div);
});


// Projects
const projects = [
  {
    name: "Smart Home API",
    desc: "Control and monitor smart devices"
  },
  {
    name: "E-commerce App",
    desc: "Online shopping system"
  },
  {
    name: "Portfolio Website",
    desc: "Modern personal portfolio"
  }
];

const projectContainer = document.getElementById("projects-container");

projects.forEach(project => {
  const div = document.createElement("div");
  div.className = "card bg-white/10 backdrop-blur-md p-5 rounded";

  div.innerHTML = `
    <h3 class="text-xl font-bold text-cyan-400 mb-2">${project.name}</h3>
    <p class="text-gray-300">${project.desc}</p>
  `;

  projectContainer.appendChild(div);
});