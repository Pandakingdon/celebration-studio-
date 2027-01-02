(function () {
  const VALENTINE_THEMES = [
    {
      id: "rose-garden",
      name: "Rose Garden",
      tagline: "Tap roses to bloom the garden with hearts",
      badge: "🌹 Roses"
    },
    {
      id: "love-letter",
      name: "Love Letter",
      tagline: "Break the wax seal to open a handwritten note",
      badge: "💌 Envelope"
    },
    {
      id: "forever-garden",
      name: "Forever Garden",
      tagline: "Plant little keepsake blooms alongside your photos",
      badge: "🌷 Keepsakes"
    },
    {
      id: "love-carnival",
      name: "Love Carnival",
      tagline: "Pop heart balloons for sweet compliments",
      badge: "🎈 Balloons"
    }
  ];

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function renderPhotoFrames(photos) {
    if (!photos || !photos.length) {
      return `<div class="val-empty-photo">💖 No photos added — your romantic note is still front and center.</div>`;
    }
    return `
      <div class="val-photo-grid">
        ${photos
          .map(
            (src, i) => `
          <figure class="val-frame">
            <img src="${src}" alt="Valentine memory ${i + 1}" />
            <figcaption>Us #${i + 1}</figcaption>
          </figure>`
          )
          .join("")}
      </div>
    `;
  }

  function renderThemeStage(themeId, data) {
    const sender = escapeHtml(data.sender || "Your Valentine");
    const recipient = escapeHtml(data.recipient || "My Love");
    const message = escapeHtml(
      data.message || `Every day feels brighter with you, ${recipient}.`
    );
    const photos = data.photoUrls || [];

    if (themeId === "rose-garden") {
      return `
        <div class="val-stage stage-rose">
          <div class="val-header">
            <span class="val-chip">Rose Garden</span>
            <h3>Happy Valentine's Day, ${recipient} 🌹</h3>
            <p class="val-msg">"${message}" — <strong>${sender}</strong></p>
          </div>
          <div class="val-actions">
            <button type="button" class="val-btn rose-bloom" data-rose="1">🥀 Rose 1</button>
            <button type="button" class="val-btn rose-bloom" data-rose="2">🥀 Rose 2</button>
            <button type="button" class="val-btn rose-bloom" data-rose="3">🥀 Rose 3</button>
          </div>
          <div class="val-status" id="roseStatus">Tap each rose to make it bloom.</div>
          ${renderPhotoFrames(photos)}
        </div>
      `;
    }

    if (themeId === "love-letter") {
      return `
        <div class="val-stage stage-letter">
          <div class="val-header">
            <span class="val-chip">Love Letter</span>
            <h3>For ${recipient} 💌</h3>
          </div>
          <div class="letter-box">
            <button type="button" class="val-btn" id="openSealBtn">wax seal: Tap to Unseal 💌</button>
            <div class="letter-body hidden" id="letterBody">
              <p>"${message}"</p>
              <p><strong>Forever yours, ${sender}</strong></p>
            </div>
          </div>
          ${renderPhotoFrames(photos)}
        </div>
      `;
    }

    if (themeId === "forever-garden") {
      return `
        <div class="val-stage stage-forever">
          <div class="val-header">
            <span class="val-chip">Forever Garden</span>
            <h3>Growing With You, ${recipient} 🌷</h3>
            <p class="val-msg">"${message}" — <strong>${sender}</strong></p>
          </div>
          <div class="val-actions">
            <button type="button" class="val-btn" id="plantBloomBtn">🌱 Plant a Keepsake Bloom</button>
          </div>
          <div class="val-status" id="gardenRow"></div>
          ${renderPhotoFrames(photos)}
        </div>
      `;
    }

    // love-carnival
    return `
      <div class="val-stage stage-carnival">
        <div class="val-header">
          <span class="val-chip">Love Carnival</span>
          <h3>Sweet Picks for ${recipient} 🎈</h3>
          <p class="val-msg">"${message}" — <strong>${sender}</strong></p>
        </div>
        <div class="val-actions">
          <button type="button" class="val-btn balloon-pop" data-note="💖 You make ordinary moments unforgettable.">🎈 Pop 1</button>
          <button type="button" class="val-btn balloon-pop" data-note="✨ Best smile in my universe.">🎈 Pop 2</button>
          <button type="button" class="val-btn balloon-pop" data-note="🍫 Extra dessert privileges unlocked.">🎈 Pop 3</button>
        </div>
        <div class="val-status" id="carnivalStatus">Pop a heart balloon to reveal a note.</div>
        ${renderPhotoFrames(photos)}
      </div>
    `;
  }

  function bindStageInteractions(container, data, onCelebrate) {
    // Rose Garden
    const roseStatus = container.querySelector("#roseStatus");
    let bloomed = 0;
    const roses = container.querySelectorAll(".rose-bloom");
    roses.forEach((btn) => {
      btn.addEventListener("click", () => {
        if (btn.dataset.bloomed) return;
        btn.dataset.bloomed = "1";
        btn.textContent = "🌹 Bloomed";
        btn.classList.add("active");
        bloomed++;
        if (roseStatus) {
          roseStatus.textContent =
            bloomed === roses.length
              ? `🌹 Full garden in bloom for ${data.recipient || "your Valentine"}!`
              : `${bloomed}/${roses.length} roses bloomed.`;
        }
        if (onCelebrate) onCelebrate();
      });
    });

    // Love Letter
    const openSealBtn = container.querySelector("#openSealBtn");
    const letterBody = container.querySelector("#letterBody");
    if (openSealBtn && letterBody) {
      openSealBtn.addEventListener("click", () => {
        letterBody.classList.remove("hidden");
        openSealBtn.textContent = "💌 Letter Opened";
        openSealBtn.classList.add("active");
        if (onCelebrate) onCelebrate();
      });
    }

    // Forever Garden
    const plantBtn = container.querySelector("#plantBloomBtn");
    const gardenRow = container.querySelector("#gardenRow");
    if (plantBtn && gardenRow) {
      const blooms = ["🌷", "🌸", "🌺", "🌻", "💐"];
      let count = 0;
      plantBtn.addEventListener("click", () => {
        gardenRow.textContent += blooms[count % blooms.length] + " ";
        count++;
        if (onCelebrate) onCelebrate();
      });
    }

    // Love Carnival
    const carnivalStatus = container.querySelector("#carnivalStatus");
    container.querySelectorAll(".balloon-pop").forEach((btn) => {
      btn.addEventListener("click", () => {
        btn.textContent = "💥 Popped";
        btn.classList.add("active");
        if (carnivalStatus) carnivalStatus.textContent = btn.dataset.note;
        if (onCelebrate) onCelebrate();
      });
    });
  }

  window.CelebrationValentineThemes = {
    themes: VALENTINE_THEMES,
    renderThemeStage,
    bindStageInteractions
  };
})();
