
const API_URL = "PASTE_YOUR_BACKEND_URL_HERE";

const kickStatus = document.getElementById("kickStatus");
const youtubeStatus = document.getElementById("youtubeStatus");
const overallStatus = document.getElementById("overallStatus");

async function updateDashboard() {
  try {
    const response = await fetch(API_URL, {
      cache: "no-store"
    });

    if (!response.ok) throw new Error("Status unavailable");

    const data = await response.json();

    const kickLive = data.kick.isLive === true;
    const youtubeLive = data.youtube.isLive === true;

    kickStatus.textContent = kickLive ? "LIVE" : "OFFLINE";
    youtubeStatus.textContent = youtubeLive ? "LIVE" : "OFFLINE";

    overallStatus.textContent =
      kickLive && youtubeLive ? "BOTH LIVE" :
      kickLive ? "KICK LIVE" :
      youtubeLive ? "YOUTUBE LIVE" :
      "BOTH OFFLINE";

  } catch (error) {
    kickStatus.textContent = "UNKNOWN";
    youtubeStatus.textContent = "UNKNOWN";
    overallStatus.textContent = "CONNECTION ERROR";
  }
}

updateDashboard();
setInterval(updateDashboard, 30000);
