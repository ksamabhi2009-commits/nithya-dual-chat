
const layout = document.getElementById("layout");
const display = document.getElementById("display");

const container = document.querySelector(".container");

const panels = [
  "generalPanel",
  "settingsPanel",
  "kickPanel",
  "youtubePanel"
];

const videoInput = document.getElementById("videoId");
const youtubeChat = document.getElementById("youtubeChat");
const youtubePlaceholder =
  document.getElementById("youtubePlaceholder");

// Change dashboard layout
function updateLayout() {
  container.classList.remove("side-by-side", "stacked");

  if (layout.value === "side") {
    container.classList.add("side-by-side");
  }

  if (layout.value === "stack") {
    container.classList.add("stacked");
  }
}

// Show or hide chat platforms
function updateDisplay() {
  document.getElementById("kickPanel").style.display =
    display.value === "youtube" ? "none" : "block";

  document.getElementById("youtubePanel").style.display =
    display.value === "kick" ? "none" : "block";
}

// Show every dashboard panel
function showAll() {
  panels.forEach(id => {
    document.getElementById(id).style.display = "block";
  });

  display.value = "both";
  updateDisplay();
}

// Hide every dashboard panel
function hideAll() {
  panels.forEach(id => {
    document.getElementById(id).style.display = "none";
  });
}

// Reset dashboard
function resetDashboard() {
  panels.forEach(id => {
    document.getElementById(id).style.display = "block";
  });

  layout.value = "auto";
  display.value = "both";

  updateLayout();
  updateDisplay();
}

// Load YouTube live chat
function loadYouTubeChat() {
  const videoId = videoInput.value.trim();

  if (!/^[a-zA-Z0-9_-]{11}$/.test(videoId)) {
    alert("Please enter a valid 11-character YouTube video ID.");
    return;
  }

  const domain = window.location.hostname;

  youtubeChat.src =
    "https://www.youtube.com/live_chat?v=" +
    encodeURIComponent(videoId) +
    "&embed_domain=" +
    encodeURIComponent(domain);

  youtubeChat.hidden = false;
  youtubePlaceholder.hidden = true;
}

// Event listeners
layout.addEventListener("change", updateLayout);
display.addEventListener("change", updateDisplay);

document.getElementById("showAll")
  .addEventListener("click", showAll);

document.getElementById("hideAll")
  .addEventListener("click", hideAll);

document.getElementById("reset")
  .addEventListener("click", resetDashboard);

document.getElementById("loadVideo")
  .addEventListener("click", loadYouTubeChat);

// Start dashboard
updateLayout();
updateDisplay();

console.log("MADHU PENNEM GAMING dashboard ready!");
