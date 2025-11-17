// Animate numbers in Impact section
let studentCount = 0;
let mentorCount = 0;
let schoolCount = 0;

const studentEl = document.getElementById("students");
const mentorEl = document.getElementById("mentors");
const schoolEl = document.getElementById("schools");

const interval = setInterval(() => {
  if (studentCount < 5003) studentEl.textContent = ++studentCount + "+";
  if (mentorCount < 50) mentorEl.textContent = ++mentorCount + "+";
  if (schoolCount < 10) schoolEl.textContent = ++schoolCount + "+";

  if (studentCount >= 500 && mentorCount >= 50 && schoolCount >= 10)
    clearInterval(interval);
}, 20);

// Scroll to Programs section on button click
document.getElementById("exploreBtn").addEventListener("click", function() {
  document.getElementById("programs").scrollIntoView({ behavior: "smooth" });
});

// Contact form message
document.getElementById("contactForm").addEventListener("submit", function(event) {
  event.preventDefault();
  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;

  document.getElementById("formMsg").textContent =
    `Thank you, ${name}! We'll reach out to you at ${email}.`;

  this.reset();
});