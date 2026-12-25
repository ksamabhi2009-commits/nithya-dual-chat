
const API_URL = "PASTE_BACKEND_URL_HERE";

async function updateDashboard() {
  const kick = document.getElementById("kickStatus");
  const youtube = document.getElementById("youtubeStatus");
  const overall = document.getElementById("overallStatus");

  try {
    if (API_URL === "PASTE_BACKEND_URL_HERE") {
      throw new Error("Backend not connected");
    }

    const response = await fetch(API_URL, {
      cache: "no-store"
    });

    if (!response.ok) throw new Error("API error");

    const data = await response.json();

    const kickLive = data.kick?.isLive === true;
    const youtubeLive = data.youtube?.isLive === true;

    kick.textContent = kickLive ? "KICK : LIVE" : "KICK : OFFLINE";
    youtube.textContent = youtubeLive ? "YOUTUBE : LIVE" : "YOUTUBE : OFFLINE";

    overall.textContent =
      kickLive && youtubeLive ? "BOTH LIVE" :
      kickLive ? "KICK LIVE" :
      youtubeLive ? "YOUTUBE LIVE" :
      "BOTH OFFLINE";

    document.getElementById("viewers").textContent =
      data.kick?.viewers ?? "--";

    document.getElementById("subscribers").textContent =
      data.youtube?.subscribers ?? "--";

    if (data.youtube?.videoId) {
      document.getElementById("youtubeChat").src =
        "https://www.youtube.com/live_chat?v=" +
        encodeURIComponent(data.youtube.videoId) +
        "&embed_domain=" + location.hostname;

      document.getElementById("youtubePlaceholder").style.display = "none";
    }

    document.getElementById("lastUpdated").textContent =
      "Last checked: " + new Date().toLocaleTimeString();

  } catch (error) {
    overall.textContent = "STATUS NOT CONNECTED";
    kick.textContent = "KICK : UNKNOWN";
    youtube.textContent = "YOUTUBE : UNKNOWN";
    document.getElementById("lastUpdated").textContent =
      "Backend connection required.";
  }
}

updateDashboard();
setInterval(updateDashboard, 30000);
