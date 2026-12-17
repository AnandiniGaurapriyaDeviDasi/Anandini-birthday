const people = [
  "Yasha", "Shefali", "Vandana", "Diya", "Malavika", "Jarna", "Jiya",
  "Meena mataji", "Punya", "Krishna Priya", "Jena", "Sulakshana",
  "Kashish", "Lokapallika"
];

// Add every new photo filename here. Keep photos inside assets/photos/.
const photos = [
  "assets/photos/photo-01.webp",
  "assets/photos/photo-02.webp"
];

// Add video files here after copying them into assets/videos/.
// Example: { title: "A message from the gang", file: "assets/videos/friends.mp4" }
const videos = [
  // { title: "A special birthday message", file: "assets/videos/birthday-message.mp4" }
];

// Edit each person's letter below. Use \n\n to create paragraphs.
const letters = {
  "Yasha": "Dear Anandini,\n\nWrite your birthday message here.\n\nWith love,\\nYasha",
  "Shefali": "Dear Anandini,\n\nWrite your birthday message here.\n\nWith love,\\nShefali",
  "Vandana": "Dear Anandini,\n\nWrite your birthday message here.\n\nWith love,\\nVandana",
  "Diya": "Dear Anandini,\n\nWrite your birthday message here.\n\nWith love,\\nDiya",
  "Malavika": "Dear Anandini,\n\nWrite your birthday message here.\n\nWith love,\\nMalavika",
  "Jarna": "Dear Anandini,\n\nWrite your birthday message here.\n\nWith love,\\nJarna",
  "Jiya": "Dear Anandini,\n\nWrite your birthday message here.\n\nWith love,\\nJiya",
  "Meena mataji": "Dear Anandini,\n\nWrite your birthday message here.\n\nWith love,\\nMeena mataji",
  "Punya": "Dear Anandini,\n\nWrite your birthday message here.\n\nWith love,\\nPunya",
  "Krishna Priya": "Dear Anandini,\n\nWrite your birthday message here.\n\nWith love,\\nKrishna Priya",
  "Jena": "Dear Anandini,\n\nWrite your birthday message here.\n\nWith love,\\nJena",
  "Sulakshana": "Dear Anandini,\n\nWrite your birthday message here.\n\nWith love,\\nSulakshana",
  "Kashish": "Dear Anandini,\n\nWrite your birthday message here.\n\nWith love,\\nKashish",
  "Lokapallika": "Dear Anandini,\n\nWrite your birthday message here.\n\nWith love,\\nLokapallika"
};

if (document.getElementById("drawer")) {
const drawer = document.getElementById("drawer");
const scrim = document.getElementById("scrim");
const menuOpen = document.getElementById("menuOpen");
const menuClose = document.getElementById("menuClose");

function openDrawer() {
  drawer.classList.add("open");
  scrim.classList.add("show");
  drawer.setAttribute("aria-hidden", "false");
  menuOpen.setAttribute("aria-expanded", "true");
}
function closeDrawer() {
  drawer.classList.remove("open");
  scrim.classList.remove("show");
  drawer.setAttribute("aria-hidden", "true");
  menuOpen.setAttribute("aria-expanded", "false");
}
menuOpen.addEventListener("click", openDrawer);
menuClose.addEventListener("click", closeDrawer);
scrim.addEventListener("click", closeDrawer);
document.addEventListener("keydown", e => { if (e.key === "Escape") closeDrawer(); });

const nav = document.getElementById("letterNavigation");
people.forEach(person => {
  const link = document.createElement("a");
  link.href = `letter.html?name=${encodeURIComponent(person)}`;
  link.textContent = person;
  nav.appendChild(link);
});
document.getElementById("openLetters").addEventListener("click", openDrawer);

// Photo slideshow
let currentPhoto = 0;
const image = document.getElementById("slideshowImage");
const counter = document.getElementById("slideCounter");
const dots = document.getElementById("slideDots");
let slideshowTimer;

function showPhoto(index) {
  if (!photos.length) return;
  currentPhoto = (index + photos.length) % photos.length;
  image.classList.add("fade");
  window.setTimeout(() => {
    image.src = photos[currentPhoto];
    image.onload = () => image.classList.remove("fade");
    counter.textContent = `${String(currentPhoto + 1).padStart(2, "0")} / ${String(photos.length).padStart(2, "0")}`;
    [...dots.children].forEach((dot, i) => dot.classList.toggle("active", i === currentPhoto));
  }, 180);
}
photos.forEach((_, i) => {
  const dot = document.createElement("button");
  dot.className = "slide-dot" + (i === 0 ? " active" : "");
  dot.setAttribute("aria-label", `Show photo ${i + 1}`);
  dot.addEventListener("click", () => { showPhoto(i); restartSlideshow(); });
  dots.appendChild(dot);
});
function restartSlideshow() {
  window.clearInterval(slideshowTimer);
  slideshowTimer = window.setInterval(() => showPhoto(currentPhoto + 1), 2000);
}
document.getElementById("previousPhoto").addEventListener("click", () => { showPhoto(currentPhoto - 1); restartSlideshow(); });
document.getElementById("nextPhoto").addEventListener("click", () => { showPhoto(currentPhoto + 1); restartSlideshow(); });
if (photos.length > 1) restartSlideshow();

// Local HTML5 videos: these play in-page, not on another website.
const videoGallery = document.getElementById("videoGallery");
if (videos.length) {
  videos.forEach(item => {
    const card = document.createElement("article");
    card.className = "video-card";
    const player = document.createElement("video");
    player.controls = true;
    player.playsInline = true;
    player.preload = "metadata";
    const source = document.createElement("source");
    source.src = item.file;
    source.type = item.file.toLowerCase().endsWith(".webm") ? "video/webm" : "video/mp4";
    player.appendChild(source);
    const title = document.createElement("h3");
    title.textContent = item.title;
    card.append(player, title);
    videoGallery.appendChild(card);
  });
} else {
  videoGallery.innerHTML = '<div class="video-placeholder">Your video gallery will appear here.<br>Add your MP4 videos to <strong>assets/videos</strong>, then add their filenames to the <strong>videos</strong> list in script.js.</div>';
}
}
