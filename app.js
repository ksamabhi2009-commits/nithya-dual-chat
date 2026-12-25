const defaults = {
  kickViewers: true,
  kickFollowers: true,
  totalViewers: true,
  youtubeSubs: true,
  youtubeViewers: true,
  youtubeLikes: true,
  kickChat: true,
  youtubeChat: true
};

const labels = {
  kickViewers: "Kick live viewers",
  kickFollowers: "Kick followers",
  totalViewers: "Total live viewers",
  youtubeSubs: "YouTube subscribers",
  youtubeViewers: "YouTube live viewers",
  youtubeLikes: "YouTube likes",
  kickChat: "Kick live chat",
  youtubeChat: "YouTube live chat"
};

let visible = { ...defaults };

const customizeBtn = document.getElementById("customizeBtn");
const customizePanel = document.getElementById("customizePanel");
const options = document.getElementById("visibilityOptions");

function drawOptions() {
  options.innerHTML = "";

  Object.keys(labels).forEach(key => {
    const label = document.createElement("label");
    const checkbox = document.createElement("input");

    checkbox.type = "checkbox";
    checkbox.checked = visible[key];

    checkbox.addEventListener("change", () => {
      visible[key] = checkbox.checked;
      applyVisibility();
    });

    label.appendChild(checkbox);
    label.appendChild(document.createTextNode(labels[key]));
    options.appendChild(label);
  });
}

function applyVisibility() {
  document.querySelectorAll("[data-item]").forEach(item => {
    const key = item.dataset.item;
    item.classList.toggle("hidden", !visible[key]);
  });
}

customizeBtn.addEventListener("click", () => {
  customizePanel.classList.toggle("hidden");
  customizeBtn.textContent = customizePanel.classList.contains("hidden")
    ? "⚙ Customize dashboard ▾"
    : "⚙ Customize dashboard ▴";
});

document.getElementById("showAll").addEventListener("click", () => {
  visible = Object.fromEntries(
    Object.keys(defaults).map(key => [key, true])
  );
  drawOptions();
  applyVisibility();
});

document.getElementById("hideAll").addEventListener("click", () => {
  visible = Object.fromEntries(
    Object.keys(defaults).map(key => [key, false])
  );
  drawOptions();
  applyVisibility();
});

document.getElementById("reset").addEventListener("click", () => {
  visible = { ...defaults };
  drawOptions();
  applyVisibility();

  document.getElementById("kickPanel").classList.remove("hidden");
  document.getElementById("youtubePanel").classList.remove("hidden");
});

function setupChoices(groupId, callback) {
  const group = document.getElementById(groupId);

  group.querySelectorAll(".choice").forEach(button => {
    button.addEventListener("click", () => {
      group.querySelectorAll(".choice").forEach(item => {
        item.classList.remove("active");
      });

      button.classList.add("active");
      callback(button.dataset.value);
    });
  });
}

setupChoices("layoutButtons", value => {
  const grid = document.getElementById("chatGrid");
  grid.classList.toggle("stacked", value === "stacked");
  grid.style.gridTemplateColumns =
    value === "side" ? "repeat(2, minmax(0, 1fr))" : "";
});

setupChoices("showButtons", value => {
  const kick = document.getElementById("kickPanel");
  const youtube = document.getElementById("youtubePanel");

  kick.classList.toggle("hidden", value === "youtube");
  youtube.classList.toggle("hidden", value === "kick");
});

setupChoices("numberButtons", value => {
  const total = document.querySelector('[data-item="totalViewers"]');
  total.querySelector("p").textContent =
    value === "combined"
      ? "Total live viewers"
      : "Combined viewers (separate platform stats)";
});

document.getElementById("logoToggle").addEventListener("click", event => {
  const logo = document.getElementById("logo");
  logo.classList.toggle("hidden");
  event.target.textContent = logo.classList.contains("hidden")
    ? "Show logo"
    : "Hide logo";
});

document.getElementById("barToggle").addEventListener("click", event => {
  document.body.classList.toggle("bar-hidden");
  event.target.textContent = document.body.classList.contains("bar-hidden")
    ? "Show bar"
    : "Hide bar";
});

document.getElementById("reloadKick").addEventListener("click", () => {
  const frame = document.getElementById("kickFrame");
  frame.src = "https://kick.com/popout/madhupennemgaming/chat";
});

document.getElementById("reloadYoutube").addEventListener("click", () => {
  const frame = document.getElementById("youtubeFrame");

  if (!frame.classList.contains("hidden") && frame.src) {
    frame.src = frame.src;
  } else {
    document.getElementById("youtubePlaceholder").classList.remove("hidden");
  }
});

drawOptions();
applyVisibility();
