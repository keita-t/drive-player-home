const menuButton = document.querySelector(".menu-toggle");
const menu = document.querySelector("#menu");

function setMenu(open) {
  menu.classList.toggle("open", open);
  menuButton.setAttribute("aria-expanded", String(open));
  if (open) menu.querySelector("a").focus({ preventScroll: true });
}

menuButton.addEventListener("click", () => setMenu(!menu.classList.contains("open")));
document.addEventListener("click", event => {
  if (!menuButton.contains(event.target)) setMenu(false);
});

const japanese = document.documentElement.lang === "ja";
const audio = document.querySelector("audio");
const player = document.querySelector(".device");
const title = document.querySelector(".song strong");
const artist = document.querySelector(".song span");
const art = document.querySelector("#art");
const tracks = document.querySelector("#tracks");
const choices = Array.from(tracks.querySelectorAll("button"));
const listButton = document.querySelector(".show-tracks");
const heading = document.querySelector("#screen-title");
const position = document.querySelector(".progress input");
const elapsed = document.querySelector("#elapsed");
const total = document.querySelector("#total");
const shuffle = document.querySelector(".shuffle-track");
const repeat = document.querySelector(".repeat-track");
const sample = document.querySelector(".sample");
const transport = document.querySelector(".transport");
const albumName = artist.textContent;
let current = 0;

function showTracks(open) {
  tracks.hidden = !open;
  listButton.setAttribute("aria-expanded", String(open));
  heading.textContent = open
    ? (japanese ? "試聴リスト" : "Sample tracks")
    : (japanese ? "再生中" : "Now playing");
}

listButton.addEventListener("click", () => showTracks(tracks.hidden));
document.addEventListener("keydown", event => {
  if (event.key !== "Escape") return;
  if (menu.classList.contains("open")) {
    setMenu(false);
    menuButton.focus();
  } else if (!tracks.hidden) {
    showTracks(false);
    listButton.focus();
  }
});

function clock(seconds) {
  const minutes = Math.floor(seconds / 60);
  return minutes + ":" + String(Math.floor(seconds % 60)).padStart(2, "0");
}

function updatePosition() {
  position.value = audio.currentTime;
  position.style.setProperty("--played", (100 * position.value / position.max) + "%");
  elapsed.textContent = clock(audio.currentTime);
  position.setAttribute("aria-valuetext", elapsed.textContent + " / " + total.textContent);
}

function updateButtons() {
  const playing = !audio.paused;
  document.body.classList.toggle("playing", playing);
  const playLabel = japanese ? "再生" : "Play";
  const pauseLabel = japanese ? "一時停止" : "Pause";
  transport.setAttribute("aria-label", playing ? pauseLabel : playLabel);
  sample.querySelector("span").textContent = playing
    ? (japanese ? "一時停止" : "Pause sample")
    : (japanese ? "試聴する" : "Play sample");
}

async function play() {
  artist.textContent = albumName;
  try {
    await audio.play();
  } catch (error) {
    if (error.name === "AbortError") return;
    artist.textContent = japanese ? "音源を再生できません" : "Unable to play sample";
    updateButtons();
  }
}

function selectTrack(index, start) {
  choices[current].removeAttribute("aria-current");
  current = index;
  const choice = choices[current];
  choice.setAttribute("aria-current", "true");
  title.textContent = choice.querySelector(".track-title").textContent;
  artist.textContent = albumName;
  art.className = "cover art-" + current;
  position.max = choice.dataset.duration;
  total.textContent = clock(position.max);
  audio.src = choice.dataset.src;
  updatePosition();
  if (start) play();
}

function skip(direction, start) {
  if (direction === 1 && shuffle.getAttribute("aria-pressed") === "true") {
    direction += Math.floor(Math.random() * (choices.length - 1));
  }
  selectTrack((current + direction + choices.length) % choices.length, start);
}

for (const button of [sample, transport]) {
  button.addEventListener("click", () => {
    if (audio.paused) play();
    else audio.pause();
  });
}

choices.forEach((choice, index) => {
  choice.addEventListener("click", () => {
    showTracks(false);
    listButton.focus({ preventScroll: true });
    selectTrack(index, true);
  });
});

player.querySelector(".previous").addEventListener("click", () => skip(-1, !audio.paused));
player.querySelector(".forward").addEventListener("click", () => skip(1, !audio.paused));
shuffle.addEventListener("click", () => {
  shuffle.setAttribute("aria-pressed", String(shuffle.getAttribute("aria-pressed") !== "true"));
});
repeat.addEventListener("click", () => {
  audio.loop = !audio.loop;
  repeat.setAttribute("aria-pressed", String(audio.loop));
});
position.addEventListener("input", () => {
  audio.currentTime = Number(position.value);
  updatePosition();
});
audio.addEventListener("timeupdate", updatePosition);
audio.addEventListener("play", updateButtons);
audio.addEventListener("pause", updateButtons);
audio.addEventListener("ended", () => {
  if (current < choices.length - 1) skip(1, true);
  else selectTrack(0, false);
});
updatePosition();
