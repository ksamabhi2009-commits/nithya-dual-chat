
/* =========================================
   MADHU PENNEM GAMING
   LIVE STREAMING DASHBOARD
========================================= */

const CONFIG = {
  kickUsername: "madhupennemgaming",
  kickChannel: "https://kick.com/madhupennemgaming",
  youtubeChannel: "https://youtube.com/@madhupennemgaming",
  refreshInterval: 30000,

  // We will add your backend URL here later.
  kickFollowersApi: ""
};

const state = {
  kickOnline: null,
  youtubeOnline: null,
  activePlatform: "kick"
};

function getElement(...ids) {
  for (const id of ids) {
    const element = document.getElementById(id);
    if (element) return element;
  }
  return null;
}

function setText(ids, value) {
  const element = getElement(...ids);
  if (element) element.textContent = value;
}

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

function showPlatform(platform) {
  state.activePlatform = platform;

  const kickPanel = getElement(
    "kick-chat", "kickChat", "kick-panel"
  );

  const youtubePanel = getElement(
    "youtube-chat", "youtubeChat", "youtube-panel"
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

function setupChannelLinks() {
  const kickLink = getElement("kick-link", "kickLink");
  const youtubeLink = getElement("youtube-link", "youtubeLink");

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

function setupRefresh() {
  const button = getElement("refresh-button", "refreshButton");
  if (!button) return;

  button.addEventListener("click", async () => {
    button.textContent = "Refreshing...";
    await refreshDashboard();
    button.textContent = "Refresh";
  });
}

// UPDATE THE EXISTING KICK FOLLOWERS NUMBER
function updateKickFollowers(count) {
  const number = document.querySelector(
    '[data-item="kickFollowers"] .number'
  );

  if (!number) return;

  number.textContent = Number(count).toLocaleString("en-IN");
}

// GET FOLLOWERS FROM OUR BACKEND
async function refreshKickFollowers() {
  if (!CONFIG.kickFollowersApi) {
    updateKickFollowers("--");
    console.log("Kick followers backend is not connected yet.");
    return;
  }

  try {
    const response = await fetch(CONFIG.kickFollowersApi);

    if (!response.ok) {
      throw new Error("Could not load Kick followers");
    }

    const data = await response.json();

    if (
      typeof data.followers !== "number" ||
      !Number.isFinite(data.followers) ||
      data.followers < 0
    ) {
      throw new Error("Invalid follower count received");
    }

    updateKickFollowers(data.followers);
  } catch (error) {
    console.error("Kick followers error:", error);
  }
}

async function refreshDashboard() {
  // Do not display fake LIVE status.
  updateStatus("kick", null);
  updateStatus("youtube", null);

  await refreshKickFollowers();

  setText(
    ["last-updated", "lastUpdated"],
    "Last checked: " + new Date().toLocaleTimeString()
  );
}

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

  console.log("MADHU PENNEM GAMING dashboard loaded.");
}

if (document.readyState === "loading") {
  document.addEventListener(
    "DOMContentLoaded",
    initializeDashboard
  );
} else {
  initializeDashboard();
}
