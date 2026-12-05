
/* MOBILE NAVIGATION */

const menuButton = document.getElementById("menuButton");
const navigation = document.getElementById("navigation");

menuButton.addEventListener("click", () => {
  navigation.classList.toggle("show");
});

document.querySelectorAll(".navigation a").forEach(link => {
  link.addEventListener("click", () => {
    navigation.classList.remove("show");
  });
});


/* SKILLS */

const skills = [
  {
    name: "Photographic Memory",
    description: "Quickly remembering details and information.",
    type: "PERSONAL"
  },
  {
    name: "Fast Learner",
    description: "Picking up new skills and ideas with ease.",
    type: "PERSONAL"
  },
  {
    name: "Communication",
    description: "Steadily growing in confidence and teamwork.",
    type: "PERSONAL"
  },
  {
    name: "Teamwork",
    description: "Sharing ideas and working with others.",
    type: "PERSONAL"
  }
];

const skillsList = document.getElementById("skillsList");

skills.forEach((skill, index) => {
  skillsList.innerHTML += `
        <div class="skill-row">
            <span class="skill-number">${String(index + 1).padStart(2, "0")}</span>
            <h3>${skill.name}</h3>
            <p>${skill.description}</p>
            <span class="skill-type">${skill.type}</span>
            <span class="skill-arrow">↗</span>
        </div>
    `;
});

/* ACHIEVEMENTS */

const achievements = [
  {
    year: "2026",
    title: "First Portfolio Website",
    description: "Created my own personal portfolio website."
  },
  {
    year: "2025",
    title: "Academic Achievement",
    description: "Add your academic award or recognition here."
  },
  {
    year: "2025",
    title: "New Skills Learned",
    description: "Started learning new skills in technology and design."
  }
];

const achievementList = document.getElementById("achievementList");

achievements.forEach(achievement => {
  achievementList.innerHTML += `
        <div class="achievement-item">
            <span class="achievement-year">${achievement.year}</span>

            <div>
                <h3>${achievement.title}</h3>
                <p>${achievement.description}</p>
            </div>

            <span class="achievement-star">✳</span>
        </div>
    `;
});


/* CURRENT YEAR */

document.getElementById("year").textContent =
  new Date().getFullYear();
