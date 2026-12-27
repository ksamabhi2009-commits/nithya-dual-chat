
/* =========================================
   MADHU PENNEM GAMING
   LIVE STREAMING DASHBOARD
========================================= */

const CONFIG = {
  kickUsername: "madhupennemgaming",

  kickChannel: "https://kick.com/madhupennemgaming",

  youtubeChannel: "https://youtube.com/@madhupennemgaming",

  refreshInterval: 30000,

  // Add your Render backend URL here later.
  // Example: https://your-backend.onrender.com/api/status
  statusApi: "",

  // Kick followers backend URL
  kickFollowersApi: ""
};

const state = {
  kickOnline: null,
  youtubeOnline: null,
  activePlatform: "kick",
  refreshing: false
};


// FIND HTML ELEMENTS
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

  element.classList.remove(
    "status-online",
    "status-offline",
    "status-unknown"
  );

  if (online === true) {
    element.textContent = "LIVE";
    element.classList.add("status-online");

  } else if (online === false) {
    element.textContent = "OFFLINE";
    element.classList.add("status-offline");

  } else {
    element.textContent = "CHECKING...";
    element.classList.add("status-unknown");
  }
}


// SHOW KICK OR YOUTUBE CHAT
function showPlatform(platform) {

  if (!["kick", "youtube"].includes(platform)) return;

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


// NAVIGATION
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


// KICK FOLLOWER COUNT
function updateKickFollowers(count) {

  const number = document.querySelector(
    '[data-item="kickFollowers"] .number'
  );

  if (!number) return;

  number.textContent =
    count === null || count === undefined
      ? "--"
      : Number(count).toLocaleString("en-IN");
}


// FETCH KICK FOLLOWERS
async function refreshKickFollowers() {

  if (!CONFIG.kickFollowersApi) return;

  try {

    const response = await fetch(
      CONFIG.kickFollowersApi,
      { cache: "no-store" }
    );

    if (!response.ok) {
      throw new Error("Follower request failed");
    }

    const data = await response.json();

    if (
      typeof data.followers === "number" &&
      Number.isFinite(data.followers) &&
      data.followers >= 0
    ) {
      updateKickFollowers(data.followers);
    }

  } catch (error) {

    console.error("Kick followers error:", error);

  }
}


// FETCH KICK AND YOUTUBE LIVE STATUS
async function refreshLiveStatus() {

  if (!CONFIG.statusApi) {

    updateStatus("kick", null);
    updateStatus("youtube", null);

    console.log("Backend status API is not connected.");

    return;
  }

  try {

    const response = await fetch(
      CONFIG.statusApi,
      { cache: "no-store" }
    );

    if (!response.ok) {
      throw new Error("Status request failed");
    }

    const data = await response.json();

    // Expected backend response:
    // {
    //   "kick": { "is_live": true },
    //   "youtube": { "is_live": false }
    // }

    if (typeof data.kick?.is_live === "boolean") {
      updateStatus("kick", data.kick.is_live);
    } else {
      updateStatus("kick", null);
    }

    if (typeof data.youtube?.is_live === "boolean") {
      updateStatus("youtube", data.youtube.is_live);
    } else {
      updateStatus("youtube", null);
    }

  } catch (error) {

    console.error("Live status error:", error);

    updateStatus("kick", null);
    updateStatus("youtube", null);

  }
}


// REFRESH ENTIRE DASHBOARD
async function refreshDashboard() {

  if (state.refreshing) return;

  state.refreshing = true;

  const button = getElement(
    "refresh-button",
    "refreshButton"
  );

  if (button) {
    button.disabled = true;
    button.textContent = "Refreshing...";
  }

  try {

    await Promise.all([
      refreshLiveStatus(),
      refreshKickFollowers()
    ]);

    setText(
      ["last-updated", "lastUpdated"],
      "Last checked: " +
      new Date().toLocaleTimeString()
    );

  } finally {

    state.refreshing = false;

    if (button) {
      button.disabled = false;
      button.textContent = "Refresh";
    }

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
    refreshDashboard();
  });
}


// START DASHBOARD
function initializeDashboard() {

  setupNavigation();

  setupChannelLinks();

  setupRefresh();

  showPlatform("kick");

  updateStatus("kick", null);
  updateStatus("youtube", null);

  refreshDashboard();

  setInterval(
    refreshDashboard,
    CONFIG.refreshInterval
  );

  console.log(
    "MADHU PENNEM GAMING dashboard loaded."
  );
}


// INITIALIZE
if (document.readyState === "loading") {

  document.addEventListener(
    "DOMContentLoaded",
    initializeDashboard
  );

} else {

  initializeDashboard();

}
