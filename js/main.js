/*
  EASY CUSTOMIZATION
  1. Update the initiative and priority text below.
  2. Add gallery photos by setting photo to a local path, e.g. "assets/images/meeting.jpg".
  3. Set FEEDBACK_ENDPOINT to your secure server URL when one is available.
*/
const FEEDBACK_ENDPOINT = ""; // Keep secrets on the server; never put private keys here.

const initiatives = [
  { icon: "leaf", title: "Green ADUSTECH", text: "Tree planting and environmental sustainability for a greener campus." },
  { icon: "building-2", title: "Institutional Engagement", text: "Meetings with government and university stakeholders on student priorities." },
  { icon: "users-round", title: "Female Student Development", text: "Creating more support and opportunity for female students to thrive." },
  { icon: "book-open-check", title: "Academic Advocacy", text: "Listening to students and raising academic concerns with the right offices." },
  { icon: "lightbulb", title: "Student Empowerment", text: "Expanding access to digital skills and entrepreneurship opportunities." },
  { icon: "heart-handshake", title: "Student Welfare", text: "Advocating for better hostel facilities and campus development." }
];

// Gallery photos use paths relative to index.html. Replace a path to update a photo.
const galleryItems = [
  { icon: "building-2", title: "Engagement with university leaders", type: "STAKEHOLDER MEETING", light: "#8caa89", dark: "#285c3c", photo: "assets/images/Engagement_with_university_leaders.jpeg" },
  { icon: "sprout", title: "Growing a greener campus", type: "TREE PLANTING", light: "#a8c79a", dark: "#326a3e", photo: "assets/images/Three_planting.jpeg" },
  { icon: "users-round", title: "Listening to students", type: "STUDENT ENGAGEMENT", light: "#c6ae7a", dark: "#695833", photo: "assets/images/Listening_to_students.jpeg" },
  { icon: "handshake", title: "Building new partnerships", type: "OFFICIAL VISIT", light: "#96a9ad", dark: "#375660", photo: "assets/images/Building_new_partnerships.jpeg" },
  { icon: "heart", title: "Showing up for our community", type: "COMMUNITY", light: "#bd9585", dark: "#704d40", photo: "assets/images/Showing_up_for_our_community.jpeg" }
];

const priorities = ["Stronger Student Welfare", "Environmental Sustainability", "Female Student Empowerment", "Digital Opportunities", "Strategic Partnerships"];
document.querySelector("#impact-grid").innerHTML = initiatives.map(item => `<article class="impact-card"><div class="card-icon" aria-hidden="true"><i data-lucide="${item.icon}"></i></div><h3>${item.title}</h3><p>${item.text}</p></article>`).join("");
document.querySelector("#priority-list").innerHTML = priorities.map((title, index) => `<article class="priority"><span class="priority-number">0${index + 1}</span><h3>${title}</h3></article>`).join("");

const galleryGrid = document.querySelector("#gallery-grid");
galleryGrid.innerHTML = galleryItems.map((item, index) => `<button class="gallery-tile" type="button" data-gallery-index="${index}" style="--tile-light:${item.light};--tile-dark:${item.dark};${item.photo ? `background-image:linear-gradient(0deg,#122e1bc9,transparent 60%),url('${item.photo}');background-size:cover;background-position:center` : ""}" aria-label="Open photo: ${item.title}">${item.photo ? "" : `<i class="gallery-art-icon" data-lucide="${item.icon}" aria-hidden="true"></i>`}<span class="gallery-caption"><small>${item.type}</small>${item.title}</span></button>`).join("");

// Mobile menu opens and closes after a navigation choice.
const menuToggle = document.querySelector("#menu-toggle");
const navLinks = document.querySelector("#nav-links");
menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
});
navLinks.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  navLinks.classList.remove("open"); menuToggle.setAttribute("aria-expanded", "false");
}));

// Highlight the navigation link for the section currently on screen.
const sections = document.querySelectorAll("main section[id]");
const navObserver = new IntersectionObserver(entries => entries.forEach(entry => {
  if (!entry.isIntersecting) return;
  navLinks.querySelectorAll("a").forEach(link => link.classList.toggle("active", link.hash === `#${entry.target.id}`));
}), { rootMargin: "-35% 0px -55% 0px" });
sections.forEach(section => navObserver.observe(section));

// Gentle entrance effects; content stays visible when reduced motion is requested.
const revealObserver = new IntersectionObserver(entries => entries.forEach(entry => {
  if (entry.isIntersecting) { entry.target.classList.add("visible"); revealObserver.unobserve(entry.target); }
}), { threshold: 0.12 });
document.querySelectorAll(".hero-copy,.hero-art,.impact-card,.gallery-tile,.priority").forEach(item => {
  item.classList.add("reveal"); revealObserver.observe(item);
});

// Gallery lightbox with keyboard and previous/next navigation.
const lightbox = document.querySelector("#lightbox");
let currentImage = 0;
function showGalleryItem(index) {
  currentImage = (index + galleryItems.length) % galleryItems.length;
  const item = galleryItems[currentImage];
  const art = lightbox.querySelector(".lightbox-art");
  art.style.setProperty("--tile-light", item.light);
  art.style.setProperty("--tile-dark", item.dark);
  art.style.backgroundImage = item.photo ? `linear-gradient(0deg,#122e1b66,transparent),url('${item.photo}')` : "";
  art.style.backgroundSize = item.photo ? "cover" : "";
  art.style.backgroundPosition = item.photo ? "center" : "";
  art.innerHTML = item.photo ? "" : `<i data-lucide="${item.icon}"></i>`;
  if (window.lucide) window.lucide.createIcons();
  lightbox.querySelector(".lightbox-caption").textContent = `${item.type} · ${item.title}`;
}
galleryGrid.addEventListener("click", event => {
  const tile = event.target.closest("[data-gallery-index]");
  if (!tile) return;
  showGalleryItem(Number(tile.dataset.galleryIndex)); lightbox.showModal();
});
lightbox.querySelector(".lightbox-close").addEventListener("click", () => lightbox.close());
lightbox.querySelector(".lightbox-prev").addEventListener("click", () => showGalleryItem(currentImage - 1));
lightbox.querySelector(".lightbox-next").addEventListener("click", () => showGalleryItem(currentImage + 1));
lightbox.addEventListener("click", event => { if (event.target === lightbox) lightbox.close(); });
lightbox.addEventListener("keydown", event => {
  if (event.key === "ArrowLeft") showGalleryItem(currentImage - 1);
  if (event.key === "ArrowRight") showGalleryItem(currentImage + 1);
});

// Show character counts for the longer answers.
document.querySelectorAll("textarea[maxlength]").forEach(textarea => {
  const counter = textarea.parentElement.querySelector(".char-count");
  textarea.addEventListener("input", () => { counter.textContent = `${textarea.value.length} / ${textarea.maxLength}`; });
});

// Only ask for contact details when follow-up is requested.
const contactField = document.querySelector("#contact-field");
document.querySelectorAll("input[name='followup']").forEach(radio => radio.addEventListener("change", event => {
  contactField.classList.toggle("hidden", event.target.value !== "yes");
}));

const form = document.querySelector("#feedback-form");
const formMessage = document.querySelector("#form-message");
const submitButton = form.querySelector("button[type='submit']");
form.addEventListener("submit", async event => {
  event.preventDefault();
  formMessage.textContent = ""; formMessage.className = "";
  const requiredFields = [...form.querySelectorAll("[required]")];
  const firstInvalid = requiredFields.find(field => !field.value.trim());
  if (firstInvalid) {
    firstInvalid.focus();
    formMessage.textContent = "Please complete each required field before sending.";
    formMessage.className = "error";
    return;
  }
  const payload = Object.fromEntries(new FormData(form).entries());
  const label = submitButton.querySelector(".submit-label");
  const spinner = submitButton.querySelector(".spinner");
  submitButton.disabled = true; label.textContent = "Sending…"; spinner.classList.remove("hidden");
  try {
    if (!FEEDBACK_ENDPOINT) {
      // Preview mode does not transmit or save personal information.
      await new Promise(resolve => setTimeout(resolve, 450));
      formMessage.textContent = "Preview only: feedback is not being saved yet. Configure FEEDBACK_ENDPOINT in js/main.js to enable submissions.";
    } else {
      const response = await fetch(FEEDBACK_ENDPOINT, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
      if (!response.ok) throw new Error("The server could not accept this feedback.");
      form.reset(); form.querySelectorAll(".char-count").forEach(counter => counter.textContent = `0 / ${counter.parentElement.querySelector("textarea").maxLength}`);
      contactField.classList.add("hidden");
      formMessage.textContent = "Thank you. Your feedback has been received.";
    }
  } catch (error) {
    formMessage.textContent = "We couldn't send your feedback. Please try again later.";
    formMessage.className = "error";
  } finally {
    submitButton.disabled = false; label.textContent = "Send my feedback"; spinner.classList.add("hidden");
  }
});

document.querySelector("#year").textContent = new Date().getFullYear();
if (window.lucide) window.lucide.createIcons();
