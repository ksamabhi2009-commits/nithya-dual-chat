
// NITHYA GAMING DASHBOARD

const YOUTUBE_API_KEY = "PASTE_YOUR_API_KEY_HERE";
const YOUTUBE_HANDLE = "nithyagaming-yt5";

async function updateYouTubeStats() {
  const subscribers = document.getElementById("subscribers");
  const views = document.getElementById("views");

  if (YOUTUBE_API_KEY === "PASTE_YOUR_API_KEY_HERE") {
    subscribers.textContent = "API key needed";
    views.textContent = "API key needed";
    return;
  }

  try {
    const url =
      `https://www.googleapis.com/youtube/v3/channels?part=statistics&forHandle=${YOUTUBE_HANDLE}&key=${YOUTUBE_API_KEY}`;

    const response = await fetch(url);
    const data = await response.json();

    if (!response.ok || !data.items?.length) {
      throw new Error("Could not load channel statistics");
    }

    const stats = data.items[0].statistics;

    subscribers.textContent =
      Number(stats.subscriberCount).toLocaleString();

    views.textContent =
      Number(stats.viewCount).toLocaleString();

  } catch (error) {
    subscribers.textContent = "Unavailable";
    views.textContent = "Unavailable";
    console.error(error);
  }
}

updateYouTubeStats();
setInterval(updateYouTubeStats, 60000);

// Kick statistics will be connected separately.
document.getElementById("followers").textContent =
  "Connection needed";

document.getElementById("viewers").textContent =
  "Connection needed";
