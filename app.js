
// MADHU PENNEM GAMING DASHBOARD

const $ = (id) => document.getElementById(id);

const streams = $("streams");

// 1. Layout controls
document.querySelectorAll("[data-layout]").forEach(button => {
  button.addEventListener("click", () => {
    streams.classList.remove("stacked");

    if (button.dataset.layout === "stacked") {
      streams.classList.add("stacked");
    }
  });
});

// 2. Platform controls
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

// 3. Hide logo
$("hideLogo").addEventListener("click", () => {
  document.body.classList.toggle("hide-logo");
});

// 4. Hide top bar
$("hideBar").addEventListener("click", () => {
  document.body.classList.toggle("hide-bar");
});

// 5. Show all
$("showAll").addEventListener("click", () => {
  document.querySelectorAll(".panel, .platform-panel")
    .forEach(panel => panel.classList.remove("hidden-panel"));
});

// 6. Hide all
$("hideAll").addEventListener("click", () => {
  document.querySelectorAll(".panel, .platform-panel")
    .forEach(panel => panel.classList.add("hidden-panel"));
});

// 7. Reset dashboard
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

// 8. Kick chat reload
document.querySelectorAll(".reloadChat").forEach(button => {
  button.addEventListener("click", () => {

    if (button.dataset.chat === "kick") {
      const frame = $("kickChat");
      frame.src = frame.src;
    }

    if (button.dataset.chat === "youtube") {
      const frame = $("youtubeChatFrame");

      if (frame) {
        frame.src = frame.src;
      }
    }

  });
});

// 9. Load YouTube chat
$("loadYoutubeChat").addEventListener("click", () => {

  const videoId = $("youtubeVideoId").value.trim();
  const chat = $("youtubeChat");

  if (!videoId) {
    chat.textContent = "Please enter a YouTube live video ID.";
    return;
  }

  if (!/^[a-zA-Z0-9_-]{11}$/.test(videoId)) {
    chat.textContent = "Please enter a valid 11-character YouTube video ID.";
    return;
  }

  const frame = document.createElement("iframe");

  frame.id = "youtubeChatFrame";
  frame.title = "Madhu Pennem YouTube Live Chat";
  frame.src =
    "https://www.youtube.com/live_chat?v=" +
    encodeURIComponent(videoId) +
    "&embed_domain=saipavan1361.github.io";

  frame.allowFullscreen = true;

  chat.replaceChildren(frame);

});

// 10. Initial statistics
$("followers").textContent = "API connection needed";
$("totalViewers").textContent = "API connection needed";
$("subscribers").textContent = "API connection needed";

$("kickViewers").textContent = "API connection needed";
$("youtubeViewers").textContent = "API connection needed";
$("youtubeLikes").textContent = "API connection needed";

$("kickStatus").textContent = "Channel selected";
$("youtubeStatus").textContent = "Channel selected";

console.log("Madhu Pennem Gaming dashboard loaded!");
