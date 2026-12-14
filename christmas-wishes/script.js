/* ==========================================================================
   CẤU HÌNH TRANG GIÁNG SINH (DỄ DÀNG TÙY CHỈNH)
   ========================================================================== */
const CHRISTMAS_CONFIG = {
  password: "giangsinhanlanh",
  recipientName: "Em",
  senderName: "Ken",
  coupleBadge: "♥ Giáng Sinh Cùng Nhau ♥",

  letterParagraphs: [
    "Giáng Sinh lại tới òi! Cảm ơn em vì suốt thời gian qua đã luôn ở bên, cùng anh đi qua biết bao khoảnh khắc từ những buổi học, những lần chụp ảnh chung cho tới những cái nắm tay thật ấm.",
    "Mùa đông năm nay có thể lạnh, nhưng chỉ cần nhìn thấy em cười là anh đã thấy ấm áp hơn rất rất nhìu òiiiii.",
    "Chúc em một mùa Giáng Sinh thật an lành, luôn rạng rỡ, vui vẻ và mãi đồng hành cùng anh trong thật nhiều mùa Noel sau nữa nhé!",
    "Mãi yêu bảo bối cụa anh!"
  ],

  closingWish: "All I Want for Christmas Is You — Giáng Sinh An Lành ♥",

  // 13 tấm ảnh đôi bao quanh thiệp trung tâm
  couplePhotos: [
    { src: "assets/images/couple-01.jpg", caption: "Cùng nhau trước gương ♥" },
    { src: "assets/images/couple-02.jpg", caption: "Những buổi học cùng nhau" },
    { src: "assets/images/couple-03.jpg", caption: "Ngoắc tay hứa nhé" },
    { src: "assets/images/couple-04.jpg", caption: "Mùa Noel đi chơi cùng nhau" },
    { src: "assets/images/couple-05.jpg", caption: "Chụp ảnh đôi thật xinh" },
    { src: "assets/images/couple-06.jpg", caption: "Góc gương tròn kỷ niệm" },
    { src: "assets/images/couple-07.jpg", caption: "Ghép tim cùng em ♥" },
    { src: "assets/images/couple-08.jpg", caption: "Cạnh nhau là vui nhất" },
    { src: "assets/images/couple-09.jpg", caption: "Đội mũ bông siêu ấm" },
    { src: "assets/images/couple-10.jpg", caption: "Khoảnh khắc nhí nhố", pos: "20% 30%" },
    { src: "assets/images/couple-11.jpg", caption: "Nắm chặt tay nhau", pos: "24% 35%" },
    { src: "assets/images/couple-12.jpg", caption: "Áo đôi thật hợp" },
    { src: "assets/images/couple-13.jpg", caption: "Bên cây thông Noel rực rỡ" }
  ],

  // 2 tấm ảnh riêng quan trọng ở phần cuối
  importantPhotos: [
    {
      src: "assets/images/important-1.jpg",
      tag: "Mảnh Ghép Số 1 • Ken",
      title: "Chàng Trai Mùa Đông",
      caption: "Đứng cạnh cây thông rực rỡ, nhưng điều anh mong nhất đêm Noel vẫn chỉ là được thấy em cười."
    },
    {
      src: "assets/images/important-2.jpg",
      tag: "Mảnh Ghép Số 2 • Diệu Hiền",
      title: "Bảo Bối Của Anh",
      caption: "Khoác chung chiếc khăn ấm giữa phố đêm lung linh — nhìn em là thấy trọn vẹn cả mùa Giáng Sinh rồi."
    }
  ]
};

/* ==========================================================================
   ÁP DỤNG TÊN & NỘI DUNG
   ========================================================================== */
function initTexts() {
  document.querySelectorAll("[data-recipient]").forEach((el) => {
    el.textContent = CHRISTMAS_CONFIG.recipientName;
  });
  document.querySelectorAll("[data-sender]").forEach((el) => {
    el.textContent = CHRISTMAS_CONFIG.senderName;
  });

  document.getElementById("couple-days").textContent = CHRISTMAS_CONFIG.coupleBadge;
  document.getElementById("closing-wish").textContent = CHRISTMAS_CONFIG.closingWish;

  const letterBox = document.getElementById("letter-box");
  letterBox.innerHTML = "";
}

let letterTypingTimer = null;

function startTypingLetter() {
  if (letterTypingTimer) {
    clearTimeout(letterTypingTimer);
    letterTypingTimer = null;
  }

  const letterBox = document.getElementById("letter-box");
  const signEl = document.querySelector(".letter-sign");
  letterBox.innerHTML = "";
  signEl.classList.remove("visible");

  const lines = CHRISTMAS_CONFIG.letterParagraphs;
  let lineIdx = 0;
  let charIdx = 0;

  const cursor = document.createElement("span");
  cursor.className = "typing-cursor";

  let currentP = document.createElement("p");
  letterBox.appendChild(currentP);
  currentP.appendChild(cursor);

  function typeNextChar() {
    if (lineIdx >= lines.length) {
      cursor.remove();
      signEl.classList.add("visible");
      return;
    }

    const line = lines[lineIdx];
    if (charIdx < line.length) {
      const ch = line[charIdx];
      cursor.insertAdjacentText("beforebegin", ch);
      charIdx += 1;
      const pause = ch === "," || ch === "." || ch === "!" ? 95 : 22;
      letterTypingTimer = setTimeout(typeNextChar, pause);
    } else {
      lineIdx += 1;
      charIdx = 0;
      if (lineIdx < lines.length) {
        currentP = document.createElement("p");
        letterBox.appendChild(currentP);
        currentP.appendChild(cursor);
        letterTypingTimer = setTimeout(typeNextChar, 260);
      } else {
        letterTypingTimer = setTimeout(typeNextChar, 220);
      }
    }
  }

  typeNextChar();
}

/* ==========================================================================
   DÀN 13 ẢNH ĐÔI XUNG QUANH & 2 ẢNH QUAN TRỌNG CUỐI
   ========================================================================== */
const allLightboxItems = [];

function createPolaroidCard(photo, index, tiltDeg) {
  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = "polaroid-card";
  btn.style.setProperty("--tilt", `${tiltDeg}deg`);

  const img = document.createElement("img");
  img.src = photo.src;
  img.alt = photo.caption;
  img.loading = "lazy";
  if (photo.pos) {
    img.style.objectPosition = photo.pos;
  }

  const cap = document.createElement("span");
  cap.className = "polaroid-caption";
  cap.textContent = photo.caption;

  btn.append(img, cap);
  btn.addEventListener("click", () => openLightbox(index));
  return btn;
}

function renderPhotos() {
  const leftEl = document.getElementById("polaroid-left");
  const rightEl = document.getElementById("polaroid-right");
  const bottomEl = document.getElementById("polaroid-bottom");
  const finaleEl = document.getElementById("finale-cards");

  leftEl.innerHTML = "";
  rightEl.innerHTML = "";
  bottomEl.innerHTML = "";
  finaleEl.innerHTML = "";
  allLightboxItems.length = 0;

  const tilts = [-2.5, 2, -2, 2.5, -2, 2, -2.5, 2, 0, 0, 0, 0, 0];

  CHRISTMAS_CONFIG.couplePhotos.forEach((photo, idx) => {
    const lbIndex = allLightboxItems.push({ src: photo.src, caption: photo.caption }) - 1;
    const card = createPolaroidCard(photo, lbIndex, tilts[idx % tilts.length]);
    card.style.setProperty("--arrive-delay", `${(0.06 * idx).toFixed(2)}s`);

    if (idx < 4) {
      card.style.setProperty("--from-x", "220px");
      card.style.setProperty("--from-y", "20px");
      leftEl.appendChild(card);
    } else if (idx < 8) {
      card.style.setProperty("--from-x", "-220px");
      card.style.setProperty("--from-y", "20px");
      rightEl.appendChild(card);
    } else {
      card.style.setProperty("--from-x", "0px");
      card.style.setProperty("--from-y", "-160px");
      bottomEl.appendChild(card);
    }
  });

  CHRISTMAS_CONFIG.importantPhotos.forEach((photo) => {
    const lbIndex =
      allLightboxItems.push({ src: photo.src, caption: `${photo.title} — ${photo.caption}` }) - 1;

    const card = document.createElement("button");
    card.type = "button";
    card.className = "important-card";

    const img = document.createElement("img");
    img.src = photo.src;
    img.alt = photo.title;

    const body = document.createElement("div");
    body.className = "important-card-body";

    const tag = document.createElement("span");
    tag.className = "important-tag";
    tag.textContent = photo.tag;

    const title = document.createElement("h3");
    title.textContent = photo.title;

    const desc = document.createElement("p");
    desc.textContent = photo.caption;

    body.append(tag, title, desc);
    card.append(img, body);
    card.addEventListener("click", () => openLightbox(lbIndex));
    finaleEl.appendChild(card);
  });
}

/* ==========================================================================
   LIGHTBOX XEM ẢNH PHÓNG TO
   ========================================================================== */
let currentLightboxIdx = 0;

function updateLightbox() {
  const item = allLightboxItems[currentLightboxIdx];
  if (!item) return;
  const img = document.getElementById("lightbox-img");
  const cap = document.getElementById("lightbox-caption");
  img.src = item.src;
  img.alt = item.caption;
  cap.textContent = item.caption;
}

function openLightbox(idx) {
  currentLightboxIdx = idx;
  updateLightbox();
  document.getElementById("lightbox").classList.remove("hidden");
}

function closeLightbox() {
  document.getElementById("lightbox").classList.add("hidden");
}

function setupLightbox() {
  const modal = document.getElementById("lightbox");
  document.getElementById("lightbox-close").addEventListener("click", closeLightbox);
  document.getElementById("lightbox-prev").addEventListener("click", () => {
    currentLightboxIdx = (currentLightboxIdx - 1 + allLightboxItems.length) % allLightboxItems.length;
    updateLightbox();
  });
  document.getElementById("lightbox-next").addEventListener("click", () => {
    currentLightboxIdx = (currentLightboxIdx + 1) % allLightboxItems.length;
    updateLightbox();
  });

  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeLightbox();
  });

  document.addEventListener("keydown", (e) => {
    if (modal.classList.contains("hidden")) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") document.getElementById("lightbox-prev").click();
    if (e.key === "ArrowRight") document.getElementById("lightbox-next").click();
  });
}

/* ==========================================================================
   NHẠC NỀN: MP3 MARIAH CAREY + GIAI ĐIỆU CHUÔNG GIÁNG SINH FALLBACK
   ========================================================================== */
const ChristmasMusic = (() => {
  const audioEl = document.getElementById("bg-audio");
  const btn = document.getElementById("music-toggle");
  const statusEl = document.getElementById("music-status");

  let mode = "mp3"; // "mp3" | "chime"
  let isPlaying = false;
  let userManuallyPaused = false;
  let audioCtx = null;
  let chimeTimer = null;
  let step = 0;

  // Giai điệu chuông Giáng sinh lấy cảm hứng từ đoạn điệp khúc All I Want for Christmas Is You (G major)
  const melody = [
    { f: 783.99, d: 300 }, { f: 987.77, d: 300 }, { f: 1174.66, d: 450 }, { f: 1046.5, d: 300 },
    { f: 987.77, d: 450 }, { f: 880.0, d: 300 }, { f: 783.99, d: 600 },
    { f: 659.25, d: 300 }, { f: 783.99, d: 300 }, { f: 987.77, d: 450 }, { f: 880.0, d: 300 },
    { f: 783.99, d: 450 }, { f: 659.25, d: 300 }, { f: 587.33, d: 650 },
    { f: 659.25, d: 300 }, { f: 783.99, d: 300 }, { f: 880.0, d: 450 }, { f: 987.77, d: 300 },
    { f: 880.0, d: 450 }, { f: 783.99, d: 300 }, { f: 659.25, d: 600 },
    { f: 587.33, d: 300 }, { f: 659.25, d: 300 }, { f: 783.99, d: 450 }, { f: 880.0, d: 450 },
    { f: 783.99, d: 900 }
  ];

  function playBellNote(freq) {
    if (!audioCtx) return;
    const now = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    const harmonic = audioCtx.createOscillator();
    const gain = audioCtx.createGain();

    osc.type = "sine";
    harmonic.type = "triangle";
    osc.frequency.setValueAtTime(freq, now);
    harmonic.frequency.setValueAtTime(freq * 2, now);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(0.055, now + 0.025);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.85);

    osc.connect(gain);
    harmonic.connect(gain);
    gain.connect(audioCtx.destination);

    osc.start(now);
    harmonic.start(now);
    osc.stop(now + 0.9);
    harmonic.stop(now + 0.9);
  }

  function tickChime() {
    if (!isPlaying || mode !== "chime") return;
    const note = melody[step % melody.length];
    playBellNote(note.f);
    step += 1;
    chimeTimer = setTimeout(tickChime, note.d);
  }

  function updateUI(waitingAutoplay = false) {
    btn.classList.toggle("playing", isPlaying);
    btn.classList.toggle("waiting-hint", !isPlaying && waitingAutoplay);
    if (!isPlaying) {
      statusEl.textContent = waitingAutoplay
        ? "Mariah Carey • Chạm màn hình để bật nhạc"
        : "Mariah Carey • Đang tạm dừng";
      return;
    }
    statusEl.textContent =
      mode === "mp3"
        ? "Mariah Carey • Đang phát"
        : "Chuông Giáng sinh • Đang phát";
  }

  function startChimeFallback() {
    mode = "chime";
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    if (!audioCtx) audioCtx = new AudioCtx();
    if (audioCtx.state === "suspended") audioCtx.resume();

    if (chimeTimer) clearTimeout(chimeTimer);
    isPlaying = true;
    updateUI();
    tickChime();
  }

  let unlockBound = false;
  function bindFirstInteractionUnlock() {
    if (unlockBound) return;
    unlockBound = true;
    const events = ["click", "touchend", "keydown"];

    const detach = () => {
      unlockBound = false;
      events.forEach((ev) => window.removeEventListener(ev, unlock, true));
    };

    const unlock = async (e) => {
      if (e.target instanceof Element && e.target.closest("#music-toggle")) {
        detach();
        return;
      }
      if (isPlaying || userManuallyPaused) {
        detach();
        return;
      }
      const ok = await start(true);
      if (ok) detach();
    };

    events.forEach((ev) => window.addEventListener(ev, unlock, { capture: true, passive: true }));
  }

  async function start(fromAutoplay = false) {
    if (chimeTimer) {
      clearTimeout(chimeTimer);
      chimeTimer = null;
    }
    mode = "mp3";
    try {
      await audioEl.play();
      isPlaying = true;
      userManuallyPaused = false;
      updateUI();
      return true;
    } catch (err) {
      if (err && err.name === "NotAllowedError") {
        isPlaying = false;
        updateUI(true);
        if (fromAutoplay) bindFirstInteractionUnlock();
        return false;
      }
      startChimeFallback();
      return true;
    }
  }

  function stop() {
    isPlaying = false;
    userManuallyPaused = true;
    audioEl.pause();
    if (chimeTimer) {
      clearTimeout(chimeTimer);
      chimeTimer = null;
    }
    updateUI();
  }

  function toggle() {
    if (isPlaying) {
      stop();
    } else {
      userManuallyPaused = false;
      start();
    }
  }

  btn.addEventListener("click", (e) => {
    e.stopPropagation();
    toggle();
  });

  return {
    start,
    toggle,
    tryAutoPlayOnLoad: () => start(true),
    ensurePlaying: () => {
      if (!isPlaying && !userManuallyPaused) start();
    }
  };
})();

/* ==========================================================================
   HIỆU ỨNG TUYẾT RƠI TRÊN CANVAS
   ========================================================================== */
const snowCanvas = document.getElementById("snow-canvas");
const snowCtx = snowCanvas.getContext("2d");
const snowflakes = [];

function resizeSnow() {
  snowCanvas.width = window.innerWidth;
  snowCanvas.height = window.innerHeight;
}

function makeFlake(startTop = false, burst = false) {
  return {
    x: Math.random() * snowCanvas.width,
    y: startTop ? -12 : Math.random() * snowCanvas.height,
    r: burst ? 2.5 + Math.random() * 4 : 1.4 + Math.random() * 3.4,
    vy: burst ? 2.2 + Math.random() * 3.2 : 0.7 + Math.random() * 1.6,
    vx: (Math.random() - 0.5) * (burst ? 2.4 : 0.8),
    alpha: 0.45 + Math.random() * 0.55,
    swayOffset: Math.random() * Math.PI * 2,
    burst
  };
}

function initSnow(count = 110) {
  snowflakes.length = 0;
  for (let i = 0; i < count; i += 1) {
    snowflakes.push(makeFlake(false, false));
  }
}

function burstSnow(extra = 55) {
  for (let i = 0; i < extra; i += 1) {
    snowflakes.push(makeFlake(true, true));
  }
}

function animateSnow(time) {
  snowCtx.clearRect(0, 0, snowCanvas.width, snowCanvas.height);

  for (let i = snowflakes.length - 1; i >= 0; i -= 1) {
    const f = snowflakes[i];
    f.x += f.vx + Math.sin(time * 0.001 + f.swayOffset) * 0.45;
    f.y += f.vy;

    snowCtx.beginPath();
    snowCtx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
    snowCtx.fillStyle = `rgba(255, 255, 255, ${f.alpha})`;
    snowCtx.fill();

    if (f.y > snowCanvas.height + 16) {
      if (f.burst && snowflakes.length > 110) {
        snowflakes.splice(i, 1);
      } else {
        Object.assign(f, makeFlake(true, false));
      }
    }
    if (f.x < -16) f.x = snowCanvas.width + 12;
    if (f.x > snowCanvas.width + 16) f.x = -12;
  }

  requestAnimationFrame(animateSnow);
}

/* ==========================================================================
   MÀN HÌNH KHÓA MẬT KHẨU
   ========================================================================== */
function spawnEnvelopePhotos() {
  const container = document.getElementById("flying-photos");
  container.innerHTML = "";

  const trajectories = [
    { tx: "-225px", ty: "-170px", rot: "-16deg", midRot: "-7deg", delay: "0.45s" },
    { tx: "225px", ty: "-165px", rot: "16deg", midRot: "7deg", delay: "0.70s" },
    { tx: "-280px", ty: "-35px", rot: "-20deg", midRot: "-9deg", delay: "0.95s" },
    { tx: "280px", ty: "-30px", rot: "20deg", midRot: "9deg", delay: "1.20s" },
    { tx: "-140px", ty: "-245px", rot: "-12deg", midRot: "-5deg", delay: "1.45s" },
    { tx: "140px", ty: "-240px", rot: "12deg", midRot: "5deg", delay: "1.70s" },
    { tx: "-215px", ty: "110px", rot: "-14deg", midRot: "-6deg", delay: "1.95s" },
    { tx: "215px", ty: "115px", rot: "14deg", midRot: "6deg", delay: "2.20s" },
    { tx: "-58px", ty: "-270px", rot: "-7deg", midRot: "-3deg", delay: "2.45s" },
    { tx: "62px", ty: "-265px", rot: "7deg", midRot: "3deg", delay: "2.70s" }
  ];

  const photos = CHRISTMAS_CONFIG.couplePhotos.slice(0, trajectories.length);
  photos.forEach((photo, idx) => {
    const t = trajectories[idx];
    const item = document.createElement("div");
    item.className = "flying-photo";
    item.style.setProperty("--tx", t.tx);
    item.style.setProperty("--ty", t.ty);
    item.style.setProperty("--rot", t.rot);
    item.style.setProperty("--mid-rot", t.midRot);
    item.style.setProperty("--delay", t.delay);

    const img = document.createElement("img");
    img.src = photo.src;
    img.alt = "";
    item.appendChild(img);
    container.appendChild(item);
  });
}

function setupLockScreen() {
  const form = document.getElementById("password-form");
  const input = document.getElementById("password-input");
  const eyeBtn = document.getElementById("toggle-password");
  const errorEl = document.getElementById("password-error");
  const lockCard = document.getElementById("lock-card");
  const lockScreen = document.getElementById("lock-screen");
  const xmasEnvelope = document.getElementById("xmas-envelope");
  const envelopeStatus = document.getElementById("envelope-status");
  const mainStage = document.getElementById("main-stage");
  let unlocked = false;

  eyeBtn.addEventListener("click", () => {
    const isPwd = input.type === "password";
    input.type = isPwd ? "text" : "password";
  });

  function handleEnvelopeClick() {
    if (unlocked) return;
    if (input.value.trim().length > 0) {
      form.requestSubmit();
    } else {
      input.focus();
    }
  }

  xmasEnvelope.addEventListener("click", handleEnvelopeClick);
  xmasEnvelope.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      handleEnvelopeClick();
    }
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (unlocked) return;
    const entered = input.value.trim();

    if (entered === CHRISTMAS_CONFIG.password) {
      unlocked = true;
      errorEl.textContent = "";
      lockCard.classList.add("collapsing");
      envelopeStatus.classList.remove("hidden");
      spawnEnvelopePhotos();
      burstSnow(75);
      ChristmasMusic.ensurePlaying();

      setTimeout(() => {
        xmasEnvelope.classList.add("opening");
      }, 220);

      setTimeout(() => {
        envelopeStatus.textContent = "Và cuối cùng là lá thư dành cho em... ♥";
      }, 2950);

      setTimeout(() => {
        lockScreen.classList.add("fading-out");
      }, 4750);

      setTimeout(() => {
        lockScreen.classList.add("hidden");
        mainStage.classList.remove("hidden");
        mainStage.classList.add("reveal-animate");
        burstSnow(70);
        startTypingLetter();
      }, 5350);
    } else {
      errorEl.textContent = "Mật khẩu sai òi, baby nhập lại nhooo!!";
      lockCard.classList.remove("shake");
      void lockCard.offsetWidth;
      lockCard.classList.add("shake");
      input.select();
    }
  });
}

/* ==========================================================================
   INTRO LED GIÁNG SINH (MỞ ĐẦU GIỐNG VIDEO DOT-MATRIX)
   ========================================================================== */
function initLedIntro() {
  const section = document.getElementById("led-intro");
  const canvas = document.getElementById("led-canvas");
  const continueBtn = document.getElementById("led-continue-btn");
  const controlsWrap = document.querySelector(".led-intro-controls");
  const lockScreen = document.getElementById("lock-screen");
  const curtain = document.getElementById("blackout-curtain");
  if (!section || !canvas) return;

  const ctx = canvas.getContext("2d");
  const COLS = 152;
  const ROWS = 86;
  let finished = false;
  let leavingStarted = false;
  let rafId = null;

  // Quỹ đạo đốm sáng chậm rãi, chill (vẽ cây thông từ dưới lên trên)
  const cometStops = [
    { t: 0.0, x: 21, y: 24 },
    { t: 0.45, x: 13, y: 31 },
    { t: 0.9, x: 31, y: 35 },
    { t: 1.35, x: 13, y: 45 },
    { t: 1.8, x: 31, y: 49 },
    { t: 2.25, x: 21, y: 55 },

    // Quét vẽ cái thảm đỏ trước lò sưởi
    { t: 2.75, x: 47, y: 76 },
    { t: 3.3, x: 76, y: 77 },
    { t: 3.85, x: 105, y: 75 },

    // Vẽ lò sưởi & lửa cháy
    { t: 4.35, x: 100, y: 58 },
    { t: 4.85, x: 76, y: 58 },
    { t: 5.35, x: 52, y: 54 },
    { t: 5.8, x: 52, y: 35 },
    { t: 6.3, x: 100, y: 35 },

    // Vẽ vòng nguyệt quế trên lò sưởi
    { t: 6.75, x: 83, y: 23 },
    { t: 7.05, x: 76, y: 16 },
    { t: 7.35, x: 69, y: 23 },
    { t: 7.65, x: 76, y: 29 },

    // Vẽ hộp quà và cây thông từ DƯỚI LÊN TRÊN tới ngôi sao đỉnh
    { t: 8.2, x: 114, y: 68 },
    { t: 8.65, x: 138, y: 68 },
    { t: 9.1, x: 115, y: 57 },
    { t: 9.55, x: 138, y: 52 },
    { t: 10.0, x: 118, y: 43 },
    { t: 10.45, x: 134, y: 35 },
    { t: 10.85, x: 121, y: 27 },
    { t: 11.2, x: 130, y: 21 },
    { t: 11.55, x: 126, y: 15 },

    // Cuối cùng quét ngang chữ "Merry Christmas"
    { t: 12.05, x: 28, y: 11 },
    { t: 13.45, x: 124, y: 11 }
  ];
  const COMET_END = 13.6;

  function sampleComet(time) {
    if (time <= cometStops[0].t) return { x: cometStops[0].x, y: cometStops[0].y };
    for (let i = 0; i < cometStops.length - 1; i += 1) {
      const a = cometStops[i];
      const b = cometStops[i + 1];
      if (time <= b.t) {
        const u = (time - a.t) / (b.t - a.t);
        const s = u * u * (3 - 2 * u);
        return { x: a.x + (b.x - a.x) * s, y: a.y + (b.y - a.y) * s };
      }
    }
    const last = cometStops[cometStops.length - 1];
    return { x: last.x, y: last.y };
  }

  // Lấy mẫu quỹ đạo để xác định thời điểm đốm sáng chạm tới từng điểm ảnh
  const cometSamples = [];
  for (let st = 0; st <= COMET_END; st += 0.03) {
    const pos = sampleComet(st);
    cometSamples.push({ t: st, x: pos.x, y: pos.y });
  }

  function findUnlockTime(x, y, radius = 8.8) {
    let bestTime = Infinity;
    let nearestTime = COMET_END;
    let nearestDist = Infinity;

    for (let i = 0; i < cometSamples.length; i += 1) {
      const s = cometSamples[i];
      const d = Math.hypot(s.x - x, s.y - y);
      if (d <= radius) {
        bestTime = s.t + (d / radius) * 0.08;
        break;
      }
      if (d < nearestDist) {
        nearestDist = d;
        nearestTime = s.t;
      }
    }
    return bestTime !== Infinity ? bestTime : nearestTime + 0.12;
  }

  // Tạo toàn bộ các điểm LED của cảnh Giáng sinh
  const sceneDots = [];
  function addDot(x, y, type, color, glow = 0, customUnlock = null) {
    sceneDots.push({
      x,
      y,
      type,
      color,
      glow,
      unlockTime: customUnlock ?? findUnlockTime(x, y)
    });
  }

  // 1) Cửa sổ đêm tuyết (x: 10..33, y: 24..55)
  for (let y = 24; y <= 55; y += 1) {
    for (let x = 10; x <= 33; x += 1) {
      const isBorder = x <= 11 || x >= 32 || y <= 25 || y >= 54 || x === 21 || x === 22 || y === 39;
      if (isBorder) {
        addDot(x, y, "win_frame", y >= 54 ? "#c96f3b" : "#914622", 0);
      } else {
        addDot(x, y, "win_sky", "#0f2e6b", 2);
      }
    }
  }

  // 2) Lò sưởi gạch & lò lửa (x: 50..102, y: 32..71)
  for (let y = 32; y <= 71; y += 1) {
    for (let x = 50; x <= 102; x += 1) {
      const inArch =
        x >= 61 &&
        x <= 91 &&
        y >= 47 &&
        (y >= 54 || ((x - 76) * (x - 76)) / 225 + ((y - 54) * (y - 54)) / 64 <= 1);
      if (inArch) {
        addDot(x, y, "hearth", "#12090b", 0);
      } else if (y <= 36) {
        addDot(x, y, "mantel", y === 32 ? "#b87439" : "#7c3f1d", 0);
      } else if (y === 37 || (y === 38 && x % 2 === 0)) {
        if (x % 6 === 0) {
          addDot(x, y, "garland_bulb", "#ffd166", 8);
        } else {
          addDot(x, y, "garland", "#1b7a43", 2);
        }
      } else {
        const brick = (x + Math.floor(y / 2) * 3) % 6 === 0 || y % 3 === 0;
        addDot(x, y, "brick", brick ? "#781d22" : "#b83236", 0);
      }
    }
  }

  // 3) Thảm đỏ lớn viền vàng nổi bật trước lò sưởi
  for (let y = 72; y <= 81; y += 1) {
    for (let x = 44; x <= 108; x += 1) {
      const nx = (x - 76) / 31.5;
      const ny = (y - 76.5) / 4.4;
      const dist = nx * nx + ny * ny;
      if (dist <= 1) {
        const outerGold = dist > 0.8;
        const innerRing = dist > 0.42 && dist < 0.54;
        const rugColor = outerGold
          ? "#ffd166"
          : innerRing
            ? "#d62839"
            : "#9e1422";
        addDot(x, y, "rug", rugColor, outerGold ? 6 : 2);
      }
    }
  }

  // 4) Vòng nguyệt quế trên lò sưởi
  for (let y = 16; y <= 30; y += 1) {
    for (let x = 69; x <= 83; x += 1) {
      const d = Math.hypot(x - 76, y - 23);
      if (d >= 3.8 && d <= 6.8) {
        const isBerry = (x + y) % 7 === 0;
        addDot(x, y, "wreath", isBerry ? "#ff3b5c" : "#24a854", isBerry ? 6 : 3);
      }
    }
  }
  for (let x = 74; x <= 78; x += 1) addDot(x, 28, "bow", "#ff2e4c", 6);
  addDot(74, 29, "bow", "#ff2e4c", 6);
  addDot(78, 29, "bow", "#ff2e4c", 6);

  // 5) Cây thông Noel + ngôi sao + hộp quà
  for (let y = 18; y <= 63; y += 1) {
    const progress = (y - 18) / (63 - 18);
    const tierWave = ((y - 18) % 10) * 0.45;
    const halfW = Math.max(1, Math.floor(progress * 15 + tierWave));
    for (let x = 126 - halfW; x <= 126 + halfW; x += 1) {
      const hash = (x * 17 + y * 31) % 19;
      if (hash === 0 || hash === 7) {
        addDot(x, y, "ornament", "#ffd166", 9);
      } else {
        addDot(x, y, "tree", (x + y) % 3 === 0 ? "#28c76f" : "#15803d", 2);
      }
    }
  }

  [
    [126, 14], [125, 16], [126, 16], [127, 16],
    [124, 16], [128, 16], [125, 17], [127, 17]
  ].forEach(([sx, sy]) => addDot(sx, sy, "star", "#ffe066", 12));

  for (let y = 64; y <= 69; y += 1) {
    for (let x = 124; x <= 128; x += 1) {
      addDot(x, y, "trunk", "#7c4a2d", 0);
    }
  }

  [
    { x1: 112, x2: 119, y1: 64, y2: 70, box: "#e63946", rib: "#ffd166" },
    { x1: 121, x2: 127, y1: 66, y2: 71, box: "#3a86ff", rib: "#ffffff" },
    { x1: 130, x2: 138, y1: 63, y2: 70, box: "#ffbe0b", rib: "#d62839" }
  ].forEach((g) => {
    const midX = Math.floor((g.x1 + g.x2) / 2);
    const midY = Math.floor((g.y1 + g.y2) / 2);
    for (let y = g.y1; y <= g.y2; y += 1) {
      for (let x = g.x1; x <= g.x2; x += 1) {
        const isRib = x === midX || y === midY;
        addDot(x, y, "gift", isRib ? g.rib : g.box, isRib ? 5 : 2);
      }
    }
  });

  // 6) Chữ "Merry Christmas" phát sáng theo nét quét của đốm sáng
  (function buildTextDots() {
    const off = document.createElement("canvas");
    off.width = COLS;
    off.height = 20;
    const octx = off.getContext("2d");
    octx.fillStyle = "#ffffff";
    octx.font = "italic bold 13px Georgia, serif";
    octx.textAlign = "center";
    octx.textBaseline = "middle";
    octx.fillText("Merry Christmas", COLS / 2, 10);

    const data = octx.getImageData(0, 0, off.width, off.height).data;
    for (let y = 0; y < off.height; y += 1) {
      for (let x = 0; x < off.width; x += 1) {
        if (data[(y * off.width + x) * 4 + 3] > 95) {
          const textT = 12.05 + Math.min(1, Math.max(0, (x - 28) / 96)) * 1.4;
          addDot(x, y + 3, "text", "#ffd166", 9, textT);
        }
      }
    }
  })();

  const winSnow = Array.from({ length: 18 }, () => ({
    x: 12 + Math.random() * 19,
    y: 26 + Math.random() * 27,
    v: 0.04 + Math.random() * 0.05
  }));

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener("resize", resize);

  // Chỉ chuyển trang khi người dùng bấm nút, hiệu ứng tối dần rồi mới sáng dần trang sau
  function leaveIntro() {
    if (leavingStarted) return;
    leavingStarted = true;
    ChristmasMusic.ensurePlaying();
    curtain.classList.add("active");

    setTimeout(() => {
      finished = true;
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      section.classList.add("hidden");
      lockScreen.classList.remove("hidden");
    }, 820);

    setTimeout(() => {
      curtain.classList.remove("active");
    }, 940);
  }

  continueBtn.addEventListener("click", leaveIntro);

  const startTime = performance.now();
  setTimeout(() => {
    if (!leavingStarted) controlsWrap.classList.add("ready");
  }, 12800);

  function drawLed(gx, gy, color, glow, ox, oy, step, radius) {
    const px = ox + gx * step + step * 0.5;
    const py = oy + gy * step + step * 0.5;
    ctx.beginPath();
    ctx.arc(px, py, radius, 0, Math.PI * 2);
    if (glow > 0) {
      ctx.shadowColor = color;
      ctx.shadowBlur = glow;
    } else {
      ctx.shadowBlur = 0;
    }
    ctx.fillStyle = color;
    ctx.fill();
  }

  function render(now) {
    if (finished) return;
    const t = (now - startTime) / 1000;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    const padX = Math.min(48, canvas.width * 0.04);
    const padY = Math.min(72, canvas.height * 0.12);
    const step = Math.max(3, Math.min((canvas.width - padX * 2) / COLS, (canvas.height - padY * 2) / ROWS));
    const gridW = COLS * step;
    const gridH = ROWS * step;
    const ox = (canvas.width - gridW) / 2;
    const oy = (canvas.height - gridH) / 2 - 10;
    const radius = Math.max(1.1, step * 0.36);

    // Vẽ nền ma trận chấm LED tối
    ctx.shadowBlur = 0;
    ctx.fillStyle = "#171014";
    for (let y = 0; y < ROWS; y += 1) {
      const py = oy + y * step + step * 0.5;
      for (let x = 0; x < COLS; x += 1) {
        const px = ox + x * step + step * 0.5;
        ctx.beginPath();
        ctx.arc(px, py, radius * 0.88, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // Cập nhật tuyết rơi bên trong cửa sổ
    winSnow.forEach((s) => {
      s.y += s.v;
      if (s.y > 53) s.y = 26;
    });

    const bulbPalette = ["#ff4d6d", "#ffd166", "#4cc9f0", "#52b788"];
    const orbPalette = ["#ff4d6d", "#ffd166", "#4cc9f0", "#ff99c8"];

    // Chỉ vẽ những chấm LED mà đốm sáng đã đi qua
    for (let i = 0; i < sceneDots.length; i += 1) {
      const dot = sceneDots[i];
      if (t < dot.unlockTime) continue;

      const age = t - dot.unlockTime;
      let color = dot.color;
      let glow = dot.glow;

      if (dot.type === "hearth") {
        const dist = Math.abs(dot.x - 76);
        const flameHeight = 14 - dist * 0.72 + Math.sin(t * 9 + dot.x * 0.6) * 2.3;
        const fy = 71 - dot.y;
        if (fy <= flameHeight && fy >= 0) {
          color =
            fy < flameHeight * 0.35
              ? "#fff7b2"
              : fy < flameHeight * 0.68
                ? "#ffb703"
                : "#fb5607";
          glow = 8;
        }
      } else if (dot.type === "garland_bulb") {
        color = bulbPalette[(Math.floor(dot.x / 6) + Math.floor(t * 2)) % bulbPalette.length];
      } else if (dot.type === "ornament") {
        color = orbPalette[(dot.x + dot.y + Math.floor(t * 2.5)) % orbPalette.length];
      } else if (dot.type === "text") {
        color = Math.sin(t * 5 + dot.x * 0.15) > 0.35 ? "#fff3b0" : "#ffd166";
      }

      // Hiệu ứng lóe sáng trắng vàng ngay khoảnh khắc đốm sáng vừa chạm vào điểm đó
      if (age < 0.24) {
        drawLed(dot.x, dot.y, "#fff7d6", Math.max(glow, 12), ox, oy, step, radius * 1.15);
      } else {
        drawLed(dot.x, dot.y, color, glow, ox, oy, step, radius);
      }
    }

    // Vẽ tuyết trắng rơi trên những ô cửa sổ đã được đốm sáng mở
    winSnow.forEach((s) => {
      const sx = Math.round(s.x);
      const sy = Math.round(s.y);
      if (sx !== 21 && sx !== 22 && sy !== 39 && t >= findUnlockTime(sx, sy)) {
        drawLed(sx, sy, "#eef7ff", 6, ox, oy, step, radius);
      }
    });

    // Vẽ đốm sáng dẫn đường cùng đuôi sao băng
    if (t <= COMET_END) {
      for (let tail = 10; tail >= 1; tail -= 1) {
        const tt = Math.max(0, t - tail * 0.028);
        const pos = sampleComet(tt);
        const alpha = (1 - tail / 11) * 0.72;
        drawLed(
          pos.x,
          pos.y,
          `rgba(255, 240, 175, ${alpha.toFixed(2)})`,
          12,
          ox,
          oy,
          step,
          radius * (1.4 - tail * 0.08)
        );
      }
      const head = sampleComet(t);
      drawLed(head.x, head.y, "#ffffff", 20, ox, oy, step, radius * 1.75);
    }

    ctx.shadowBlur = 0;
    rafId = requestAnimationFrame(render);
  }

  rafId = requestAnimationFrame(render);
}

function setupStoryPages() {
  const pages = {
    letter: document.getElementById("page-letter"),
    memories: document.getElementById("page-memories"),
    finale: document.getElementById("page-finale")
  };
  const stepPills = document.querySelectorAll(".step-pill[data-go-page]");
  const navButtons = document.querySelectorAll("[data-go-page]");
  let currentPage = "letter";
  let isTransitioning = false;

  function goToPage(targetKey) {
    if (isTransitioning || targetKey === currentPage || !pages[targetKey]) return;
    isTransitioning = true;

    const currentEl = pages[currentPage];
    const nextEl = pages[targetKey];

    currentEl.classList.add("page-leaving");
    stepPills.forEach((pill) => {
      pill.classList.toggle("active", pill.dataset.goPage === targetKey);
    });

    setTimeout(() => {
      currentEl.classList.add("hidden");
      currentEl.classList.remove("page-leaving", "page-entering");

      nextEl.classList.remove("hidden");
      nextEl.classList.add("page-entering");
      currentPage = targetKey;
      isTransitioning = false;

      window.scrollTo({ top: 0, behavior: "smooth" });
      burstSnow(35);
    }, 320);
  }

  navButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      goToPage(btn.dataset.goPage);
    });
  });
}

document.addEventListener("DOMContentLoaded", () => {
  ChristmasMusic.tryAutoPlayOnLoad();
  initTexts();
  renderPhotos();
  setupLightbox();
  setupStoryPages();
  setupLockScreen();
  initLedIntro();

  document.getElementById("snow-burst-btn").addEventListener("click", () => {
    burstSnow(60);
  });
  document.getElementById("snow-burst-finale-btn").addEventListener("click", () => {
    burstSnow(70);
  });

  resizeSnow();
  initSnow(115);
  window.addEventListener("resize", resizeSnow);
  requestAnimationFrame(animateSnow);
});
