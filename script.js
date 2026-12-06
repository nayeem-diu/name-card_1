const introPanel = document.getElementById("introPanel");
const contactPanel = document.getElementById("contactPanel");
const nextButton = document.getElementById("nextButton");
const backButton = document.getElementById("backButton");
const portraitWrap = document.getElementById("portraitWrap");

function showPanel(which) {
  const showContact = which === "contact";
  introPanel.classList.toggle("active", !showContact);
  contactPanel.classList.toggle("active", showContact);
  introPanel.setAttribute("aria-hidden", String(showContact));
  contactPanel.setAttribute("aria-hidden", String(!showContact));
}
nextButton.addEventListener("click", () => showPanel("contact"));
backButton.addEventListener("click", () => showPanel("intro"));

// Add a subtle pointer-driven 3D tilt while keeping the hover screenshot
// preview entirely inside the portrait component (no page reload or modal).
portraitWrap.addEventListener("pointermove", event => {
  if (event.pointerType === "touch") return;
  const rect = portraitWrap.getBoundingClientRect();
  const x = (event.clientX - rect.left) / rect.width - 0.5;
  const y = (event.clientY - rect.top) / rect.height - 0.5;
  portraitWrap.style.transform =
    `translateZ(30px) scale(1.09) rotateY(${x * 15 - 8}deg) rotateX(${-y * 10 + 4}deg)`;
});
portraitWrap.addEventListener("pointerleave", () => {
  portraitWrap.style.transform = "";
});
portraitWrap.addEventListener("blur", () => {
  portraitWrap.style.transform = "";
});

document.addEventListener("keydown", event => {
  if (event.key === "ArrowRight" && introPanel.classList.contains("active")) showPanel("contact");
  if (event.key === "ArrowLeft" && contactPanel.classList.contains("active")) showPanel("intro");
});

// Typing effect cycles through the requested professional role.
const role = document.getElementById("typedRole");
const phrases = ["AI Engineer", "Web Application Developer", "JavaScript Developer"];
let phraseIndex = 0, charIndex = phrases[0].length, deleting = false;
function typeRole() {
  const current = phrases[phraseIndex];
  if (!deleting) {
    charIndex++;
    role.textContent = current.slice(0, charIndex);
    if (charIndex >= current.length) {
      deleting = true;
      setTimeout(typeRole, 1500);
      return;
    }
  } else {
    charIndex--;
    role.textContent = current.slice(0, charIndex);
    if (charIndex <= 0) {
      deleting = false;
      phraseIndex = (phraseIndex + 1) % phrases.length;
    }
  }
  setTimeout(typeRole, deleting ? 45 : 85);
}
setTimeout(typeRole, 1600);
