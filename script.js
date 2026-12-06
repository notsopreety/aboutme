// Samir Badaila — Web Programming final portfolio
// Plain JavaScript: variables, conditions, functions, events, arrays and loops.

// 1. Time-based greeting
const greetingMessage = document.querySelector("#greeting-message");
const currentHour = new Date().getHours();

if (currentHour < 12) {
  greetingMessage.textContent = "Good morning.";
} else if (currentHour < 18) {
  greetingMessage.textContent = "Good afternoon.";
} else {
  greetingMessage.textContent = "Good evening.";
}

// 2. Dark mode toggle
const themeToggle = document.querySelector("#theme-toggle");

themeToggle.addEventListener("click", function () {
  document.body.classList.toggle("dark-mode");

  if (document.body.classList.contains("dark-mode")) {
    themeToggle.textContent = "Light mode";
    themeToggle.setAttribute("aria-label", "Switch to light mode");
  } else {
    themeToggle.textContent = "Dark mode";
    themeToggle.setAttribute("aria-label", "Switch to dark mode");
  }
});

// 3. Skills list from an array and a for loop
const skills = [
  { name: "HTML", note: "Semantic structure, links, images and forms" },
  { name: "CSS", note: "Box model, colour, Flexbox and media queries" },
  { name: "JavaScript", note: "Variables, conditions, functions and events" },
  { name: "DOM", note: "Selecting elements and changing the page" },
  { name: "Git", note: "Commits, branches and a public repository" },
  { name: "Tools", note: "VS Code, Live Server and Chrome DevTools" }
];

const skillList = document.querySelector("#skill-list");

for (let i = 0; i < skills.length; i++) {
  const item = document.createElement("li");
  const name = document.createElement("strong");
  const note = document.createElement("span");

  name.textContent = skills[i].name;
  note.textContent = skills[i].note;

  item.appendChild(name);
  item.appendChild(note);
  skillList.appendChild(item);
}

// 4. Gallery with two parallel arrays and one shared index
const galleryImages = [
  "assets/gallery/work-1.jpg",
  "assets/gallery/work-2.jpg",
  "assets/gallery/work-3.jpg",
  "assets/gallery/work-4.jpg",
  "assets/gallery/work-5.jpg",
  "assets/gallery/work-6.jpg"
];

const galleryCaptions = [
  "Weeks 3–4 — My first HTML page",
  "My personal page — photos, lists and links",
  "Weeks 5–6 — CSS colour and the box model",
  "Week 6 — A working contact form",
  "Weeks 10–12 — JavaScript and the array gallery",
  "Week 15 — This portfolio"
];

let currentIndex = 0;

const galleryImage = document.querySelector("#gallery-image");
const galleryCaption = document.querySelector("#gallery-caption");
const galleryCounter = document.querySelector("#gallery-counter");
const galleryPrev = document.querySelector("#gallery-prev");
const galleryNext = document.querySelector("#gallery-next");

function showImage(index) {
  galleryImage.src = galleryImages[index];
  galleryImage.alt = galleryCaptions[index];
  galleryCaption.textContent = galleryCaptions[index];
  galleryCounter.textContent = (index + 1) + " / " + galleryImages.length;
}

showImage(0);

galleryNext.addEventListener("click", function () {
  currentIndex = currentIndex + 1;

  if (currentIndex === galleryImages.length) {
    currentIndex = 0;
  }

  showImage(currentIndex);
});

galleryPrev.addEventListener("click", function () {
  currentIndex = currentIndex - 1;

  if (currentIndex < 0) {
    currentIndex = galleryImages.length - 1;
  }

  showImage(currentIndex);
});

// 5. Birthday countdown
const BIRTHDAY_MONTH = 8; // August
const BIRTHDAY_DAY = 11;

const daysLeft = document.querySelector("#days-left");
const birthdayDate = document.querySelector("#birthday-date");

function updateCountdown() {
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  let birthday = new Date(now.getFullYear(), BIRTHDAY_MONTH - 1, BIRTHDAY_DAY);

  if (birthday < today) {
    birthday = new Date(now.getFullYear() + 1, BIRTHDAY_MONTH - 1, BIRTHDAY_DAY);
  }

  const oneDay = 1000 * 60 * 60 * 24;
  const days = Math.round((birthday - today) / oneDay);

  daysLeft.textContent = days;
  birthdayDate.textContent = "Next birthday: " + birthday.toDateString();
}

updateCountdown();
setInterval(updateCountdown, 60000);

// 6. Contact form
const contactForm = document.querySelector("#contact-form");
const formStatus = document.querySelector("#form-status");

contactForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const name = document.querySelector("#form-name").value.trim();
  const email = document.querySelector("#form-email").value.trim();
  const message = document.querySelector("#form-message").value.trim();

  if (name === "" || email === "" || message === "") {
    formStatus.textContent = "Please fill in your name, email and message.";
    return;
  }

  formStatus.textContent = "Thanks, " + name + ". This form is a demo, so nothing was sent. Please email me instead.";
  contactForm.reset();
});
