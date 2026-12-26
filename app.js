/* =========================================
   MADHU PENNEM GAMING
   LIVE STREAMING DASHBOARD
========================================= */

const CONFIG = {
  kickUsername: "madhupennemgaming",
  kickChannel: "https://kick.com/madhupennemgaming",
  youtubeChannel: "https://youtube.com/@madhupennemgaming",
  refreshInterval: 30000
};

const state = {
  kickOnline: null,
  youtubeOnline: null,
  activePlatform: "kick"
};

// FIND HTML ELEMENT
function getElement(...ids) {
  for (const id of ids) {
    const element = document.getElementById(id);
    if (element) return element;
  }
  return null;
}

// UPDATE TEXT
function setText(ids, value) {
  const element = getElement(...ids);
  if (element) element.textContent = value;
}

// UPDATE LIVE STATUS
function updateStatus(platform, online) {
  state[platform + "Online"] = online;

  const ids = platform === "kick"
    ? ["kick-status", "kickStatus", "kickStatusBadge"]
    : ["youtube-status", "youtubeStatus", "youtubeStatusBadge"];

  const element = getElement(...ids);

  if (!element) return;

  if (online === null) {
    element.textContent = "STATUS UNKNOWN";
    element.className = "status status-offline";
  } else if (online) {
    element.textContent = "LIVE";
    element.className = "status status-online";
  } else {
    element.textContent = "OFFLINE";
    element.className = "status status-offline";
  }
}

// SWITCH BETWEEN KICK AND YOUTUBE
function showPlatform(platform) {
  state.activePlatform = platform;

  const kickPanel = getElement(
    "kick-chat",
    "kickChat",
    "kick-panel"
  );

  const youtubePanel = getElement(
    "youtube-chat",
    "youtubeChat",
    "youtube-panel"
  );

  if (kickPanel) {
    kickPanel.style.display =
      platform === "kick" ? "" : "none";
  }

  if (youtubePanel) {
    youtubePanel.style.display =
      platform === "youtube" ? "" : "none";
  }

  document.querySelectorAll("[data-platform]").forEach(button => {
    button.classList.toggle(
      "active",
      button.dataset.platform === platform
    );
  });
}

// NAVIGATION BUTTONS
function setupNavigation() {
  document.querySelectorAll("[data-platform]").forEach(button => {
    button.addEventListener("click", () => {
      showPlatform(button.dataset.platform);
    });
  });

  document.querySelectorAll("[data-action]").forEach(button => {
    button.addEventListener("click", () => {
      if (button.dataset.action === "kick") {
        showPlatform("kick");
      }

      if (button.dataset.action === "youtube") {
        showPlatform("youtube");
      }
    });
  });
}

// CHANNEL LINKS
function setupChannelLinks() {
  const kickLink = getElement("kick-link", "kickLink");
  const youtubeLink = getElement(
    "youtube-link",
    "youtubeLink"
  );

  if (kickLink) {
    kickLink.href = CONFIG.kickChannel;
    kickLink.target = "_blank";
    kickLink.rel = "noopener noreferrer";
  }

  if (youtubeLink) {
    youtubeLink.href = CONFIG.youtubeChannel;
    youtubeLink.target = "_blank";
    youtubeLink.rel = "noopener noreferrer";
  }
}

// REFRESH BUTTON
function setupRefresh() {
  const button = getElement(
    "refresh-button",
    "refreshButton"
  );

  if (!button) return;

  button.addEventListener("click", () => {
    button.textContent = "Refreshing...";

    refreshDashboard();

    setTimeout(() => {
      button.textContent = "Refresh";
    }, 1000);
  });
}

// DASHBOARD REFRESH
async function refreshDashboard() {

  // API connections will be added in the next step.
  // Do not show fake LIVE status.

  updateStatus("kick", null);
  updateStatus("youtube", null);

  setText(
    ["last-updated", "lastUpdated"],
    "Waiting for API connection"
  );
}

// START DASHBOARD
function initializeDashboard() {
  setupNavigation();
  setupChannelLinks();
  setupRefresh();

  showPlatform("kick");

  refreshDashboard();

  setInterval(
    refreshDashboard,
    CONFIG.refreshInterval
  );

  console.log(
    "MADHU PENNEM GAMING dashboard loaded successfully"
  );
}

// WAIT FOR HTML
if (document.readyState === "loading") {
  document.addEventListener(
    "DOMContentLoaded",
    initializeDashboard
  );
} else {
  initializeDashboard();
}
