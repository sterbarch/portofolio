// Membangun halaman dari content.js. Edit teks di content.js, bukan di sini.
const esc = (s = "") => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const bold = (s) => esc(s).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
const alias = { proyek: "karya" }; // nama lama tetap bisa dipakai
const rawPage = document.body.dataset.page || "tentang";
const page = alias[rawPage] || rawPage;
const U = SITE.umum, D = SITE[page];
const hrefOf = (k) => (k === "tentang" ? "index.html" : `${k}.html`);
const tags = (a = []) => a.map((t) => `<span>${esc(t)}</span>`).join("");
const heading = (d) => `<h1>${esc(d.judul)}</h1>`;

function renderHeader() {
  const links = Object.keys(U.menu).map((k) => `<a ${page === k ? 'class="active" aria-current="page" ' : ""}href="${hrefOf(k)}">${esc(U.menu[k])}</a>`).join("");
  return `<header class="site-header"><div class="container nav-wrap">
    <a class="brand" href="index.html">${esc(U.brand)}</a>
    <button class="menu-toggle" id="menuToggle" aria-label="Buka navigasi" aria-expanded="false">☰</button>
    <nav class="nav" id="mainNav" aria-label="Navigasi utama">${links}
      <button class="theme-toggle" id="themeToggle" type="button"><span id="themeIcon">☾</span><span id="themeLabel">Mode gelap</span></button>
    </nav></div></header>`;
}

function renderSidebar() {
  const p = U.profil;
  const links = SITE.kontak.daftar.filter((k) => k.link).map((k) => `<li><a href="${esc(k.link)}"${k.link.startsWith("http") ? ' target="_blank" rel="noopener noreferrer"' : ""}>${esc(k.nama)}</a></li>`).join("");
  return `<aside class="sidebar">
    <img class="avatar" src="${esc(p.foto)}" alt="Foto ${esc(U.nama)}">
    <h2 class="side-name">${esc(U.nama)}</h2>
    <p class="roles">${p.peran.map((r) => `<span>${esc(r)}</span>`).join("")}</p>
    ${p.lokasi ? `<p class="side-loc">${esc(p.lokasi)}</p>` : ""}
    <ul class="side-links">${links}</ul>
  </aside>`;
}

function renderTentang(d) {
  const rows = d.baris.filter((r) => r[1]).map((r) => `<tr><th scope="row">${esc(r[0])}</th><td>${esc(r[1])}</td></tr>`).join("");
  return `${heading(d)}${d.paragraf.map((t) => `<p>${bold(t)}</p>`).join("")}
    <h2>${esc(d.judulBiodata)}</h2><table class="bio-table"><tbody>${rows}</tbody></table>`;
}

function renderKarya(d) {
  const proyek = d.daftar.map((x) => `<article class="project">
    <h3>${esc(x.judul)}</h3><p>${esc(x.deskripsi)}</p>
    <div class="tag-list">${tags(x.tag)}</div>
    ${x.status ? `<p class="meta"><strong>Status:</strong> ${esc(x.status)}</p>` : ""}
    ${(x.foto || []).length ? `<div class="photo-grid">${x.foto.map((f) => `<div class="foto-box" data-label="Foto proyek"><img src="${esc(f)}" alt="Dokumentasi ${esc(x.judul)}" loading="lazy" onerror="this.remove()"></div>`).join("")}</div>` : ""}</article>`).join("");
  const kartu = (d.pencapaian || []).map((p, i) => `<figure class="kartu-foto">
    <div class="foto-box" data-label="Foto pencapaian ${i + 1}"><img src="${esc(p.foto)}" alt="${esc(p.judul || "Pencapaian " + (i + 1))}" loading="lazy" onerror="this.remove()"></div>
    ${p.judul || p.keterangan ? `<figcaption>${p.judul ? `<strong>${esc(p.judul)}</strong>` : ""}${p.keterangan ? `<span>${esc(p.keterangan)}</span>` : ""}</figcaption>` : ""}</figure>`).join("");
  return `${heading(d)}<h2 class="sub-judul">${esc(d.judulProyek)}</h2>${proyek}
    <section class="pencapaian"><h2>${esc(d.judulPencapaian)}</h2>
    ${d.deskripsiPencapaian ? `<p class="pencapaian-desc">${esc(d.deskripsiPencapaian)}</p>` : ""}
    <div class="galeri">${kartu}</div></section>`;
}

function renderPrediksi(d) {
  return `${heading(d)}<div class="grade-row"><div class="grade" aria-label="Nilai ${esc(d.nilai)}">${esc(d.nilai)}</div>
    <div><p class="grade-caption">${esc(d.keterangan)}</p><ul class="reasons">${d.alasan.map((a) => `<li>${esc(a)}</li>`).join("")}</ul></div></div>`;
}

function renderKontak(d) {
  return `${heading(d)}<ul class="contact-list">${d.daftar.filter((k) => k.link).map((k) => `<li><strong>${esc(k.nama)}</strong>
    <a href="${esc(k.link)}"${k.link.startsWith("http") ? ' target="_blank" rel="noopener noreferrer"' : ""}>${esc(k.teks)}</a></li>`).join("")}</ul>`;
}

const renderers = { tentang: renderTentang, karya: renderKarya, prediksi: renderPrediksi, kontak: renderKontak };

document.title = D.judulTab;
const meta = document.querySelector('meta[name="description"]');
if (meta) meta.setAttribute("content", D.metaDeskripsi);
document.getElementById("site-header").innerHTML = renderHeader();
const app = document.getElementById("app");
app.className = "container layout";
app.innerHTML = renderSidebar() + `<section class="main-col">${renderers[page](D)}</section>`;
document.getElementById("site-footer").innerHTML = `<footer class="site-footer"><div class="container">© ${new Date().getFullYear()} ${esc(U.nama)}</div></footer>`;

const themeToggle = document.getElementById("themeToggle");
const themeIcon = document.getElementById("themeIcon");
const themeLabel = document.getElementById("themeLabel");
const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

function applyTheme(t) {
  document.documentElement.setAttribute("data-theme", t);
  const dark = t === "dark";
  themeIcon.textContent = dark ? "☀" : "☾";
  themeLabel.textContent = dark ? "Mode terang" : "Mode gelap";
}
let saved = "light";
try { saved = localStorage.getItem("portfolio-theme") || "light"; } catch (e) {}
applyTheme(saved);
themeToggle.addEventListener("click", () => {
  const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
  try { localStorage.setItem("portfolio-theme", next); } catch (e) {}
  applyTheme(next);
});
menuToggle.addEventListener("click", () => {
  const open = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.textContent = open ? "✕" : "☰";
});