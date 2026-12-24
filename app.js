const input = document.getElementById("ytVideo");
const button = document.getElementById("loadYoutube");
const frame = document.getElementById("ytFrame");
const placeholder = document.getElementById("ytPlaceholder");

function extractVideoId(value) {
  const v = value.trim();
  if (/^[a-zA-Z0-9_-]{11}$/.test(v)) return v;
  try {
    const url = new URL(v);
    if (url.hostname.includes("youtube.com") && url.pathname.startsWith("/live/")) return url.pathname.split("/")[2] || "";
    if (url.hostname.includes("youtube.com")) return url.searchParams.get("v") || "";
    if (url.hostname === "youtu.be") return url.pathname.slice(1);
  } catch (_) {}
  return "";
}
button.addEventListener("click", () => {
  const id = extractVideoId(input.value);
  if (!id) {
    alert("Paste a valid YouTube live video ID or video URL.");
    return;
  }
  frame.src = `https://www.youtube.com/live_chat?v=${encodeURIComponent(id)}&embed_domain=${location.hostname}`;
  frame.hidden = false;
  placeholder.hidden = true;
});
