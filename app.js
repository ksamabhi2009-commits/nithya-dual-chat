
const KICK_USERNAME = "madhupennemgaming";
const YOUTUBE_CHANNEL = "@madhupennemgaming";

// Your backend API URL will be added here later.
const API_URL = "";

async function updateLiveStatus() {
  const kick = document.getElementById("kickStatus");
  const youtube = document.getElementById("youtubeStatus");
  const overall = document.getElementById("overallStatus");

  if (!API_URL) {
    kick.textContent = "UNKNOWN";
    youtube.textContent = "UNKNOWN";
    overall.textContent = "API NOT CONNECTED";
    return;
  }

  try {
    const response = await fetch(API_URL, {
      cache: "no-store"
    });

    if (!response.ok) throw new Error("API error");

    const data = await response.json();

    const kickLive = data.kick?.isLive === true;
    const youtubeLive = data.youtube?.isLive === true;

    kick.textContent = kickLive ? "LIVE" : "OFFLINE";
    youtube.textContent = youtubeLive ? "LIVE" : "OFFLINE";

    overall.textContent =
      kickLive && youtubeLive ? "BOTH LIVE" :
      kickLive ? "KICK LIVE" :
      youtubeLive ? "YOUTUBE LIVE" :
      "BOTH OFFLINE";

  } catch (error) {
    kick.textContent = "UNKNOWN";
    youtube.textContent = "UNKNOWN";
    overall.textContent = "CONNECTION ERROR";
  }
}

updateLiveStatus();
setInterval(updateLiveStatus, 30000);

function showStreamStatus(kickLive, youtubeLive) {
  document.getElementById("kickStatus").textContent =
    kickLive ? "KICK LIVE" : "KICK OFFLINE";

  document.getElementById("youtubeStatus").textContent =
    youtubeLive ? "YOUTUBE LIVE" : "YOUTUBE OFFLINE";
}

