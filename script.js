const albumsListKey = "listenedAlbums";

let albums = [];
let listened = JSON.parse(localStorage.getItem(albumsListKey)) || [];

async function loadAlbums() {
  albums = await fetch("albums.json").then((res) => res.json());
}

function getRandomAlbum() {
  if (!albums.length) return null;
  return albums[Math.floor(Math.random() * albums.length)];
}

function saveListened() {
  localStorage.setItem(albumsListKey, JSON.stringify(listened));
}
function updateListenedCount() {
  document.getElementById("listened-count").textContent = listened.length;
}

function renderIndex() {
  const album = getRandomAlbum();
  if (!album) return;

  const albumElem = document.getElementById("random-album");
  albumElem.innerHTML = `<a href="${album.url}" target="_blank">${album.album}</a> — ${album.artist} (${album.year})`;

  const markBtn = document.getElementById("mark-listened");
  markBtn.onclick = () => {
    listened = Array.from(new Set([...listened, album.album]));
    saveListened();
    markBtn.disabled = true;
    updateListenedCount();
  };
  if (listened.includes(album.album)) markBtn.disabled = true;

  updateListenedCount(); // show initial count
}

function renderList() {
  const ul = document.getElementById("albums-list");
  albums.forEach((a) => {
    const li = document.createElement("li");
    const cb = document.createElement("input");
    cb.type = "checkbox";
    cb.checked = listened.includes(a.album);
    cb.onchange = () => {
      if (cb.checked) listened.push(a.album);
      else listened = listened.filter((x) => x !== a.album);
      saveListened();
    };
    li.appendChild(cb);

    const link = document.createElement("a");
    link.href = a.url;
    link.target = "_blank";
    link.textContent = ` ${a.album} — ${a.artist} (${a.year})`;

    li.appendChild(link);
    ul.appendChild(li);
  });
}

window.addEventListener("DOMContentLoaded", async () => {
  await loadAlbums();
  if (document.getElementById("random-album")) renderIndex();
  if (document.getElementById("albums-list")) renderList();
});
