(() => {
  const config = window.WEDDING_CONFIG;
  const grid = document.getElementById("albumGrid");
  const modal = document.getElementById("albumModal");
  const photoGrid = document.getElementById("photoGrid");
  const langToggle = document.getElementById("langToggle");
  let language = "en";

  const isRealLink = value => value && /^https:\/\/mega\.nz\/(folder|file)\//.test(value);
  const t = (en, hi) => language === "hi" ? hi : en;

  function renderAlbums() {
    grid.innerHTML = "";
    config.albums.forEach(album => {
      const card = document.createElement("article");
      card.className = "album-card";
      card.tabIndex = 0;
      card.setAttribute("role", "button");
      card.setAttribute("aria-label", `${album.title} album`);
      const cover = album.cover || (album.photos && album.photos[0]) || "";
      card.innerHTML = `
        <div class="album-cover">${cover ? `<img src="${cover}" alt="${album.title} album cover" onerror="this.remove()">` : ""}
          <span class="cover-symbol">❧</span></div>
        <div class="album-info"><h3>${language === "hi" ? album.hindi : album.title}</h3>
          <p>${album.subtitle}</p><span class="view">${t("VIEW ALBUM ↗", "एल्बम देखें ↗")}</span></div>`;
      card.addEventListener("click", () => openAlbum(album));
      card.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openAlbum(album); } });
      grid.appendChild(card);
    });
  }

  function openAlbum(album) {
    document.getElementById("modalKicker").textContent = t("THE CELEBRATION", "शुभ अवसर");
    document.getElementById("modalTitle").textContent = language === "hi" ? album.hindi : album.title;
    document.getElementById("modalDescription").textContent = language === "hi" ? album.descriptionHi : album.description;
    photoGrid.innerHTML = "";
    (album.photos || []).forEach((src, i) => {
      const item = document.createElement("div");
      item.className = "photo-thumb";
      const img = document.createElement("img");
      img.src = src;
      img.alt = `${album.title} photo ${i + 1}`;
      img.loading = "lazy";
      img.onerror = () => { item.innerHTML = `<span>${t("ADD THUMBNAIL", "थंबनेल जोड़ें")} ${String(i + 1).padStart(2,"0")}</span>`; };
      item.appendChild(img);
      photoGrid.appendChild(item);
    });
    const link = document.getElementById("downloadAlbum");
    const note = document.getElementById("linkNote");
    if (isRealLink(album.downloadUrl)) {
      link.href = album.downloadUrl;
      link.style.display = "inline-flex";
      note.textContent = t("You will open the original photo folder on MEGA.", "ओरिजिनल तस्वीरों का फ़ोल्डर MEGA पर खुलेगा।");
    } else {
      link.removeAttribute("href");
      link.style.display = "none";
      note.textContent = t("The album download link has not been added yet. Paste its MEGA folder link in config.js.", "डाउनलोड लिंक अभी नहीं जोड़ा गया है। config.js में MEGA फ़ोल्डर लिंक डालें।");
    }
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeModal() {
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }
  modal.querySelectorAll("[data-close]").forEach(el => el.addEventListener("click", closeModal));
  document.addEventListener("keydown", e => { if (e.key === "Escape") closeModal(); });

  langToggle.addEventListener("click", () => {
    language = language === "en" ? "hi" : "en";
    document.body.classList.toggle("hindi-mode", language === "hi");
    langToggle.textContent = language === "en" ? "हिंदी" : "English";
    document.querySelectorAll("[data-en][data-hi]").forEach(el => el.textContent = language === "hi" ? el.dataset.hi : el.dataset.en);
    renderAlbums();
  });

  document.getElementById("shareButton").addEventListener("click", async () => {
    const shareData = { title: "Ashutosh & Nitu — Wedding Memories", text: "Explore our wedding memories!" , url: window.location.href };
    try {
      if (navigator.share) await navigator.share(shareData);
      else if (navigator.clipboard) { await navigator.clipboard.writeText(window.location.href); alert("Gallery link copied!"); }
      else alert("Copy this page URL from your browser address bar.");
    } catch (_) { /* Share sheet closed by user. */ }
  });

  renderAlbums();
})();