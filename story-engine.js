(function () {
  const THEME_SCENES = {
    "sky-lanterns": [
      { type: "gate", title: "Ready for your surprise?", sub: "Tap Yes to start the show" },
      { type: "balloons", title: "Balloon Shower!", sub: "Pop 5 balloons to light the sky" },
      { type: "cake", title: "Make a Wish", sub: "Tap the cake to blow out the candles" },
      { type: "gifts", title: "Pick a Gift", sub: "Open one box for a bonus perk" },
      { type: "memories", title: "Your Memories", sub: "Framed snapshots & final wish" }
    ],
    "cute-sweet": [
      { type: "gate", title: "Are you my birthday star?", sub: "No is shy today" },
      { type: "cake", title: "Sweetest Cake", sub: "Tap to light & blow candles" },
      { type: "balloons", title: "Candy Pop", sub: "Pop balloons for sparkles" },
      { type: "gifts", title: "Cute Drops", sub: "Unwrap your treat" },
      { type: "memories", title: "Scrapbook", sub: "Real photos + love note" }
    ],
    "miles-apart": [
      { type: "gate", title: "Across the miles...", sub: "Ready to open this?" },
      { type: "balloons", title: "Lanterns Up", sub: "Send 5 wishes across distance" },
      { type: "gifts", title: "Care Package", sub: "Tap to unpack" },
      { type: "cake", title: "Virtual Toast", sub: "Blow out the candle" },
      { type: "memories", title: "Us Together", sub: "Memories & wish" }
    ],
    "classic": [
      { type: "gate", title: "VIP Entry", sub: "Confirm attendance" },
      { type: "cake", title: "Grand Cake", sub: "Make your toast" },
      { type: "gifts", title: "Royal Vault", sub: "Pick a badge" },
      { type: "balloons", title: "Gold Confetti", sub: "Pop for applause" },
      { type: "memories", title: "Spotlight", sub: "Photos & tribute" }
    ],
    "arcade": [
      { type: "gate", title: "PRESS START", sub: "Player 1 ready?" },
      { type: "balloons", title: "Combo Pop", sub: "Hit 5 targets" },
      { type: "gifts", title: "Loot Crate", sub: "Claim power-up" },
      { type: "cake", title: "Boss Cake", sub: "Clear stage" },
      { type: "memories", title: "High Score", sub: "Memories & GG note" }
    ],
    "rose-garden": [
      { type: "gate", title: "Will you open my letter?", sub: "No keeps running!" },
      { type: "balloons", title: "Heart Shower", sub: "Pop 5 hearts" },
      { type: "gifts", title: "Petal Box", sub: "Pick a rose" },
      { type: "cake", title: "Candle Glow", sub: "Make a wish for us" },
      { type: "memories", title: "Our Frames", sub: "Photos & Valentine note" }
    ],
    "love-letter": [
      { type: "gate", title: "Sealed for you", sub: "Tap Yes to break the seal" },
      { type: "gifts", title: "Keepsakes", sub: "Tap to reveal" },
      { type: "balloons", title: "Floating Notes", sub: "Pop 5 bubbles" },
      { type: "cake", title: "Sweet Treat", sub: "Tap to celebrate" },
      { type: "memories", title: "Forever Album", sub: "Photos & message" }
    ]
  };

  function esc(s) {
    return String(s || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }

  function autoWish(data) {
    if (data.message && data.message.trim()) return data.message.trim();
    if (data.occasion === "valentine") {
      return `Every moment with ${data.recipient} feels like my favorite song. Happy Valentine's Day!`;
    }
    return `Wishing ${data.recipient} big laughs, warm cake, and a year full of wins!`;
  }

  function mountStory(container, data, onBurst) {
    const scenes = THEME_SCENES[data.themeId] || THEME_SCENES["sky-lanterns"];
    let step = 0;
    let popped = 0;
    let blown = false;
    let giftPicked = "";

    function render() {
      const sc = scenes[step];
      const wish = esc(autoWish(data));
      const sender = esc(data.sender || "Someone Special");
      const recipient = esc(data.recipient || "You");
      const photos = (data.photos || []).slice(0, 5);

      let body = "";
      if (sc.type === "gate") {
        body = `
          <div class="story-arena" id="gateArena">
            <div class="story-big">💌</div>
            <div class="story-heading">${esc(sc.title)}</div>
            <div class="story-sub">${recipient} — ${esc(sc.sub)}</div>
            <div class="gate-btns">
              <button type="button" class="story-yes" id="yesBtn">Yes! 💖</button>
              <button type="button" class="story-no" id="noBtn">No</button>
            </div>
          </div>`;
      } else if (sc.type === "balloons") {
        body = `
          <div class="story-arena">
            <div class="story-heading">${esc(sc.title)} (${popped}/5)</div>
            <div class="story-sub">${esc(sc.sub)}</div>
            <div class="balloon-field">
              ${[0, 1, 2, 3, 4]
                .map((i) => `<button type="button" class="balloon-chip" data-i="${i}">🎈</button>`)
                .join("")}
            </div>
            <button type="button" class="story-next" id="nextSceneBtn">Next Scene →</button>
          </div>`;
      } else if (sc.type === "cake") {
        body = `
          <div class="story-arena">
            <div class="story-heading">${esc(sc.title)}</div>
            <div class="story-sub">${blown ? "Wish locked in! ✨" : esc(sc.sub)}</div>
            <button type="button" class="cake-tap" id="cakeBtn">${blown ? "🎂💨" : "🕯️🎂🕯️"}</button>
            <button type="button" class="story-next" id="nextSceneBtn">Next Scene →</button>
          </div>`;
      } else if (sc.type === "gifts") {
        body = `
          <div class="story-arena">
            <div class="story-heading">${esc(sc.title)}</div>
            <div class="story-sub">${giftPicked ? esc(giftPicked) : esc(sc.sub)}</div>
            <div class="gift-row">
              <button type="button" class="gift-pick" data-p="🎟️ Unlimited Hugs">🎁 1</button>
              <button type="button" class="gift-pick" data-p="🍰 Extra Cake Slice">🎁 2</button>
              <button type="button" class="gift-pick" data-p="🌟 Main Character Luck">🎁 3</button>
            </div>
            <button type="button" class="story-next" id="nextSceneBtn">Next Scene →</button>
          </div>`;
      } else {
        const imgs = photos.length
          ? `<div class="story-photos">${photos.map((p) => `<img src="${p}" alt="Memory" />`).join("")}</div>`
          : `<div class="story-sub">No photos uploaded — still 100% iconic.</div>`;
        body = `
          <div class="story-arena">
            <div class="story-heading">For ${recipient} ✨</div>
            <blockquote class="story-quote">"${wish}"</blockquote>
            <div class="story-sub">— ${sender}</div>
            ${imgs}
            <button type="button" class="story-next" id="replayBtn">↻ Replay Story</button>
          </div>`;
      }

      container.innerHTML = `
        <div class="story-dots">
          ${scenes.map((_, i) => `<span class="dot ${i === step ? "on" : ""}"></span>`).join("")}
        </div>
        ${body}
      `;

      // Runaway NO button
      const arena = container.querySelector("#gateArena");
      const noBtn = container.querySelector("#noBtn");
      const dodge = () => {
        if (!arena || !noBtn) return;
        const maxX = Math.max(20, arena.clientWidth - noBtn.offsetWidth - 16);
        const maxY = Math.max(20, arena.clientHeight - noBtn.offsetHeight - 16);
        noBtn.style.position = "absolute";
        noBtn.style.left = Math.floor(Math.random() * maxX) + "px";
        noBtn.style.top = Math.floor(Math.random() * maxY) + "px";
      };
      noBtn?.addEventListener("pointerenter", dodge);
      noBtn?.addEventListener("touchstart", (e) => { e.preventDefault(); dodge(); }, { passive: false });
      noBtn?.addEventListener("click", (e) => { e.preventDefault(); dodge(); });

      container.querySelector("#yesBtn")?.addEventListener("click", () => {
        if (onBurst) onBurst();
        step = 1;
        render();
      });

      container.querySelectorAll(".balloon-chip").forEach((b) => {
        b.addEventListener("click", () => {
          if (b.dataset.done) return;
          b.dataset.done = "1";
          b.textContent = "💥";
          popped = Math.min(5, popped + 1);
          if (onBurst) onBurst();
          container.querySelector(".story-heading").textContent = `${esc(sc.title)} (${popped}/5)`;
        });
      });

      container.querySelector("#cakeBtn")?.addEventListener("click", () => {
        blown = true;
        if (onBurst) onBurst();
        render();
      });

      container.querySelectorAll(".gift-pick").forEach((g) => {
        g.addEventListener("click", () => {
          giftPicked = g.dataset.p;
          if (onBurst) onBurst();
          render();
        });
      });

      container.querySelector("#nextSceneBtn")?.addEventListener("click", () => {
        step = Math.min(scenes.length - 1, step + 1);
        render();
      });

      container.querySelector("#replayBtn")?.addEventListener("click", () => {
        step = 0;
        popped = 0;
        blown = false;
        giftPicked = "";
        render();
      });
    }

    render();
  }

  window.CelebrationStoryEngine = { mountStory, autoWish };
})();
