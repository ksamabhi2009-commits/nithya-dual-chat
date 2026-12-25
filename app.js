
// MADHU PENNEM GAMING - DASHBOARD

const KICK_USERNAME = "madhupennemgaming";
const YOUTUBE_HANDLE = "@madhupennemgaming";

// Leave empty until you have a Kick status API backend.
const KICK_STATUS_API = "";

const $ = (id) => document.getElementById(id);

const savedKey = localStorage.getItem("mpg_youtube_key") || "";
$("youtubeKey").value = savedKey;

// -------------------------------
// PANEL CONTROLS
// -------------------------------

function setPanels(view) {
  const kick = $("kickPanel");
  const youtube = $("youtubePanel");

  kick.classList.toggle("hidden",
    view === "youtube");

  youtube.classList.toggle("hidden",
    view === "kick");

  document.querySelectorAll("[data-view]").forEach(button => {
    button.classList.toggle(
      "active",
      button.dataset.view === view
    );
  });
}

document.querySelectorAll("[data-view]").forEach(button => {
  button.addEventListener("click", () => {
    setPanels(button.dataset.view);
  });
});

$("showAll").addEventListener("click", () => {
  setPanels("both");
});

$("hideAll").addEventListener("click", () => {
  $("kickPanel").classList.add("hidden");
  $("youtubePanel").classList.add("hidden");

  document.querySelectorAll("[data-view]").forEach(button => {
    button.classList.remove("active");
  });
});

// -------------------------------
// STATUS DISPLAY
// -------------------------------

function setStatus(id, status) {
  $(id).textContent = status;
}

function formatNumber(value) {
  return Number(value).toLocaleString("en-IN");
}

// -------------------------------
// YOUTUBE API
// -------------------------------

async function updateYouTube() {
  const key = localStorage.getItem("mpg_youtube_key");

  if (!key) {
    setStatus("ytStatus", "API NEEDED");
    $("subscribers").textContent = "—";
    $("ytLiveCount").textContent = "—";
    $("apiMessage").textContent =
      "YouTube API: Add your API key to connect.";
    return;
  }

  try {
    const channelURL =
      "https://www.googleapis.com/youtube/v3/channels" +
      "?part=snippet,statistics" +
      "&forHandle=" + encodeURIComponent(YOUTUBE_HANDLE) +
      "&key=" + encodeURIComponent(key);

    const channelResponse = await fetch(channelURL);

    if (!channelResponse.ok) {
      throw new Error("YouTube API request failed");
    }

    const channelData = await channelResponse.json();
    const channel = channelData.items?.[0];

    if (!channel) {
      throw new Error("Channel not found");
    }

    const channelId = channel.id;

    $("subscribers").textContent =
      channel.statistics.hiddenSubscriberCount
        ? "Hidden"
        : formatNumber(channel.statistics.subscriberCount || 0);

    const liveURL =
      "https://www.googleapis.com/youtube/v3/search" +
      "?part=snippet" +
      "&channelId=" + encodeURIComponent(channelId) +
      "&eventType=live" +
      "&type=video" +
      "&maxResults=1" +
      "&key=" + encodeURIComponent(key);

    const liveResponse = await fetch(liveURL);

    if (!liveResponse.ok) {
      throw new Error("Live search failed");
    }

    const liveData = await liveResponse.json();
    const liveVideo = liveData.items?.[0];

    if (liveVideo) {
      const videoId = liveVideo.id.videoId;

      setStatus("ytStatus", "LIVE");
      $("ytLiveCount").textContent = "LIVE";

      $("ytMessage").hidden = true;
      $("ytChat").hidden = false;

      $("ytChat").src =
        "https://www.youtube.com/live_chat?v=" +
        encodeURIComponent(videoId) +
        "&embed_domain=" +
        encodeURIComponent(location.hostname);

    } else {
      setStatus("ytStatus", "OFFLINE");
      $("ytLiveCount").textContent = "OFFLINE";

      $("ytChat").hidden = true;
      $("ytChat").src = "";
      $("ytMessage").hidden = false;
    }

    $("apiMessage").textContent =
      "YouTube API: Connected successfully";

  } catch (error) {
    console.error(error);

    setStatus("ytStatus", "API ERROR");
    $("ytLiveCount").textContent = "—";

    $("apiMessage").textContent =
      "YouTube API: Check your API key and channel settings.";
  }
}

// -------------------------------
// KICK API
// -------------------------------

async function updateKick() {
  if (!KICK_STATUS_API) {
    setStatus("kickStatus", "API NEEDED");
    $("followers").textContent = "—";
    $("kickViewers").textContent = "—";
    return;
  }

  try {
    const response = await fetch(KICK_STATUS_API);

    if (!response.ok) {
      throw new Error("Kick API unavailable");
    }

    const data = await response.json();

    const isLive =
      data.is_live ?? data.isLive;

    if (isLive === true) {
      setStatus("kickStatus", "LIVE");
    } else if (isLive === false) {
      setStatus("kickStatus", "OFFLINE");
    } else {
      setStatus("kickStatus", "UNKNOWN");
    }

    if (data.followers != null) {
      $("followers").textContent =
        formatNumber(data.followers);
    }

    if (data.viewers != null) {
      $("kickViewers").textContent =
        formatNumber(data.viewers);
    }

  } catch (error) {
    console.error(error);
    setStatus("kickStatus", "API ERROR");
  }
}

// -------------------------------
// SAVE YOUTUBE API KEY
// -------------------------------

$("saveKey").addEventListener("click", () => {
  const key = $("youtubeKey").value.trim();

  if (!key) {
    $("apiMessage").textContent =
      "Please enter your YouTube API key.";
    return;
  }

  localStorage.setItem("mpg_youtube_key", key);

  $("apiMessage").textContent =
    "API key saved. Connecting...";

  updateYouTube();
});

// -------------------------------
// REFRESH DASHBOARD
// -------------------------------

async function refreshDashboard() {
  await Promise.all([
    updateYouTube(),
    updateKick()
  ]);
}

$("refresh").addEventListener("click", () => {
  refreshDashboard();
});

refreshDashboard();

// Update status every 60 seconds.
setInterval(refreshDashboard, 60000);
