
// NITHYA GAMING DASHBOARD

const $ = (id) => document.getElementById(id);

const streams = $("streams");

// Layout controls
document.querySelectorAll("[data-layout]").forEach(button => {
  button.addEventListener("click", () => {
    streams.classList.remove("stacked");

    if (button.dataset.layout === "stacked") {
      streams.classList.add("stacked");
    }
  });
});

// Platform visibility
document.querySelectorAll("[data-show]").forEach(button => {
  button.addEventListener("click", () => {
    streams.classList.remove("kick-only", "youtube-only");

    if (button.dataset.show === "kick") {
      streams.classList.add("kick-only");
    }

    if (button.dataset.show === "youtube") {
      streams.classList.add("youtube-only");
    }
  });
});

// Hide logo
$("hideLogo").addEventListener("click", () => {
  document.body.classList.toggle("hide-logo");
});

// Hide top bar
$("hideBar").addEventListener("click", () => {
  document.body.classList.toggle("hide-bar");
});

// Show all panels
$("showAll").addEventListener("click", () => {
  document.querySelectorAll(".panel, .platform-panel")
    .forEach(panel => panel.classList.remove("hidden-panel"));
});

// Hide all panels
$("hideAll").addEventListener("click", () => {
  document.querySelectorAll(".panel, .platform-panel")
    .forEach(panel => panel.classList.add("hidden-panel"));
});

// Reset dashboard
$("resetDashboard").addEventListener("click", () => {
  document.body.classList.remove("hide-logo", "hide-bar");

  streams.classList.remove(
    "stacked",
    "kick-only",
    "youtube-only"
  );

  document.querySelectorAll(".panel, .platform-panel")
    .forEach(panel => panel.classList.remove("hidden-panel"));
});

// Reload chats
document.querySelectorAll(".reloadChat").forEach(button => {
  button.addEventListener("click", () => {
    const type = button.dataset.chat;

    if (type === "kick") {
      const frame = $("kickChat");
      frame.src = frame.src;
    }

    if (type === "youtube") {
      $("youtubeChat").textContent =
        "Select a live stream to load YouTube chat.";
    }
  });
});

// Initial status
$("kickStatus").textContent = "Connection pending";
$("youtubeStatus").textContent = "API setup needed";

$("followers").textContent = "Not connected";
$("totalViewers").textContent = "Not connected";
$("subscribers").textContent = "Not connected";

$("kickViewers").textContent = "Not connected";
$("youtubeViewers").textContent = "Not connected";
$("youtubeLikes").textContent = "Not connected";

console.log("Nithya Gaming dashboard loaded!");
