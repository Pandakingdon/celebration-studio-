(function () {
  const BIRTHDAY_THEMES = [
    {
      id: "cozy-celebration",
      name: "Cozy Celebration",
      tagline: "Tap the candles to make a wish & pop confetti",
      badge: "🕯️ Interactive Cake"
    },
    {
      id: "dreamland",
      name: "Dreamland",
      tagline: "Float lanterns across a pastel night sky",
      badge: "🌙 Sky Lanterns"
    },
    {
      id: "royal-celebration",
      name: "Royal Celebration",
      tagline: "Golden curtains, crown emblem & spotlight frames",
      badge: "👑 VIP Gala"
    },
    {
      id: "fun-factory",
      name: "Fun Factory",
      tagline: "Tap mystery boxes to unwrap surprises",
      badge: "🎁 Gift Boxes"
    },
    {
      id: "memory-lane",
      name: "Memory Lane",
      tagline: "Flip through your real photos in framed cards",
      badge: "📸 Photo Album"
    }
  ];

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function renderPhotoFrames(photos, frameStyle) {
    if (!photos || !photos.length) {
      return `<div class="bday-empty-photo">✨ No photos added — your animated wish still shines!</div>`;
    }
    return `
      <div class="bday-photo-grid">
        ${photos
          .map(
            (src, i) => `
          <figure class="bday-frame ${frameStyle}">
            <img src="${src}" alt="Memory ${i + 1}" />
            <figcaption>#${i + 1}</figcaption>
          </figure>`
          )
          .join("")}
      </div>
    `;
  }

  function renderThemeStage(themeId, data) {
    const sender = escapeHtml(data.sender || "Someone Special");
    const recipient = escapeHtml(data.recipient || "Birthday Star");
    const message = escapeHtml(
      data.message || `Wishing you the brightest year ahead, ${recipient}!`
    );
    const photos = data.photoUrls || [];

    if (themeId === "cozy-celebration") {
      return `
        <div class="bday-stage stage-cozy">
          <div class="bday-header">
            <span class="bday-chip">Cozy Celebration</span>
            <h3>Happy Birthday, ${recipient}! 🎂</h3>
            <p class="bday-msg">"${message}" — <strong>${sender}</strong></p>
          </div>
          <div class="cake-area">
            <div class="candles" id="cozyCandles" title="Tap to blow out">
              <button type="button" class="candle lit" data-candle="1">🕯️<span>✨</span></button>
              <button type="button" class="candle lit" data-candle="2">🕯️<span>✨</span></button>
              <button type="button" class="candle lit" data-candle="3">🕯️<span>✨</span></button>
            </div>
            <div class="cake-base">🍰 Tap any candle to blow it out &amp; trigger confetti!</div>
          </div>
          ${renderPhotoFrames(photos, "frame-cozy")}
        </div>
      `;
    }

    if (themeId === "dreamland") {
      return `
        <div class="bday-stage stage-dream">
          <div class="bday-header">
            <span class="bday-chip">Dreamland</span>
            <h3>Under Starlit Skies, ${recipient} ✨</h3>
            <p class="bday-msg">"${message}" — <strong>${sender}</strong></p>
          </div>
          <div class="lantern-row">
            <button type="button" class="lantern-btn" data-wish="More laughter &amp; calm days">🏮 Release Lantern 1</button>
            <button type="button" class="lantern-btn" data-wish="Big dreams coming true">🏮 Release Lantern 2</button>
            <button type="button" class="lantern-btn" data-wish="Endless good health">🏮 Release Lantern 3</button>
          </div>
          <div class="wish-banner" id="dreamWish">Tap a lantern to send a wish into the sky.</div>
          ${renderPhotoFrames(photos, "frame-dream")}
        </div>
      `;
    }

    if (themeId === "royal-celebration") {
      return `
        <div class="bday-stage stage-royal">
          <div class="bday-header">
            <span class="bday-chip">Royal Celebration</span>
            <h3>All Hail ${recipient}! 👑</h3>
            <p class="bday-msg">"${message}" — <strong>${sender}</strong></p>
          </div>
          <div class="royal-banner">
            <button type="button" class="royal-btn" id="royalBurstBtn">🥂 Unveil Royal Applause</button>
            <div class="wish-banner" id="royalStatus">Red carpet ready for ${recipient}.</div>
          </div>
          ${renderPhotoFrames(photos, "frame-royal")}
        </div>
      `;
    }

    if (themeId === "fun-factory") {
      return `
        <div class="bday-stage stage-factory">
          <div class="bday-header">
            <span class="bday-chip">Fun Factory</span>
            <h3>Surprise Drop for ${recipient}! 🎁</h3>
            <p class="bday-msg">"${message}" — <strong>${sender}</strong></p>
          </div>
          <div class="gift-grid">
            <button type="button" class="gift-box" data-prize="🎉 Extra Cake Slice!">🎁 Box 1</button>
            <button type="button" class="gift-box" data-prize="🌟 Main Character Energy!">🎁 Box 2</button>
            <button type="button" class="gift-box" data-prize="🎈 VIP Hug Pass!">🎁 Box 3</button>
          </div>
          <div class="wish-banner" id="factoryStatus">Tap all 3 boxes to open your surprises.</div>
          ${renderPhotoFrames(photos, "frame-factory")}
        </div>
      `;
    }

    // memory-lane
    const activeSrc = photos[0] || "";
    return `
      <div class="bday-stage stage-memory">
        <div class="bday-header">
          <span class="bday-chip">Memory Lane</span>
          <h3>Snapshots With ${recipient} 📸</h3>
          <p class="bday-msg">"${message}" — <strong>${sender}</strong></p>
        </div>
        ${
          photos.length
            ? `
          <div class="album-viewer">
            <figure class="bday-frame frame-polaroid album-main">
              <img id="albumImg" src="${activeSrc}" alt="Featured memory" />
              <figcaption id="albumCaption">Memory 1 of ${photos.length}</figcaption>
            </figure>
            <div class="album-controls">
              <button type="button" class="album-btn" id="albumPrev">← Prev</button>
              <button type="button" class="album-btn" id="albumNext">Next →</button>
            </div>
          </div>`
            : `<div class="bday-empty-photo">Add up to 5 photos on the form to flip through your album here.</div>`
        }
      </div>
    `;
  }

  function bindStageInteractions(container, data, onCelebrate) {
    // Cozy candles
    const candles = container.querySelectorAll(".candle");
    let litCount = candles.length;
    candles.forEach((btn) => {
      btn.addEventListener("click", () => {
        if (!btn.classList.contains("lit")) return;
        btn.classList.remove("lit");
        btn.querySelector("span").textContent = "💨";
        litCount--;
        if (onCelebrate) onCelebrate();
        const label = container.querySelector(".cake-base");
        if (label) {
          label.textContent =
            litCount === 0
              ? "🎉 All candles blown out! May your wish come true!"
              : `✨ ${litCount} candle(s) left — keep tapping!`;
        }
      });
    });

    // Dream lanterns
    const wishBanner = container.querySelector("#dreamWish");
    container.querySelectorAll(".lantern-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        btn.classList.add("launched");
        if (wishBanner) wishBanner.textContent = `✨ Lantern sent: ${btn.dataset.wish}`;
        if (onCelebrate) onCelebrate();
      });
    });

    // Royal burst
    const royalBtn = container.querySelector("#royalBurstBtn");
    if (royalBtn) {
      royalBtn.addEventListener("click", () => {
        const status = container.querySelector("#royalStatus");
        if (status) status.textContent = `👑 Confetti showered for ${data.recipient || "the birthday star"}!`;
        if (onCelebrate) onCelebrate();
      });
    }

    // Fun factory boxes
    const factoryStatus = container.querySelector("#factoryStatus");
    let opened = 0;
    const boxes = container.querySelectorAll(".gift-box");
    boxes.forEach((box) => {
      box.addEventListener("click", () => {
        if (box.dataset.opened) return;
        box.dataset.opened = "1";
        box.textContent = box.dataset.prize;
        box.classList.add("opened");
        opened++;
        if (factoryStatus) {
          factoryStatus.textContent =
            opened === boxes.length
              ? "🥳 Every gift box unlocked!"
              : `Opened ${opened}/${boxes.length} boxes.`;
        }
        if (onCelebrate) onCelebrate();
      });
    });

    // Memory lane album
    const photos = data.photoUrls || [];
    if (photos.length) {
      let idx = 0;
      const img = container.querySelector("#albumImg");
      const cap = container.querySelector("#albumCaption");
      const updateAlbum = () => {
        if (img) img.src = photos[idx];
        if (cap) cap.textContent = `Memory ${idx + 1} of ${photos.length}`;
      };
      container.querySelector("#albumPrev")?.addEventListener("click", () => {
        idx = (idx - 1 + photos.length) % photos.length;
        updateAlbum();
      });
      container.querySelector("#albumNext")?.addEventListener("click", () => {
        idx = (idx + 1) % photos.length;
        updateAlbum();
      });
    }
  }

  window.CelebrationBirthdayThemes = {
    themes: BIRTHDAY_THEMES,
    renderThemeStage,
    bindStageInteractions
  };
})();
