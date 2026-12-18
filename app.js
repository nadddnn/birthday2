/**
 * ============================================================================
 *  "A Little Journey Through Our Memories" — Interactive Story Engine
 * ============================================================================
 */

(function () {
  "use strict";

  const config = window.BIRTHDAY_CONFIG;
  if (!config) {
    console.error("BIRTHDAY_CONFIG not found. Please ensure config.js is loaded.");
    return;
  }

  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  // --------------------------------------------------------------------------
  // Helpers
  // --------------------------------------------------------------------------
  const $ = (id) => document.getElementById(id);

  function setText(id, value) {
    const el = $(id);
    if (el && value !== undefined && value !== null) {
      el.textContent = value;
    }
  }

  function triggerTempClass(el, className, duration = 500) {
    if (!el) return;
    el.classList.remove(className);
    // Force reflow to restart animation cleanly
    void el.offsetWidth;
    el.classList.add(className);
    window.setTimeout(() => el.classList.remove(className), duration);
  }

  // --------------------------------------------------------------------------
  // Ambient Floating Petals & Soft Sparkles Canvas
  // --------------------------------------------------------------------------
  const ambient = (function createAmbientLayer() {
    const canvas = $("ambient-canvas");
    if (!canvas || prefersReducedMotion) {
      return { burst: () => {} };
    }

    const ctx = canvas.getContext("2d");
    let width = 0;
    let height = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const idleParticles = [];
    const burstParticles = [];
    const IDLE_COUNT = window.innerWidth < 640 ? 16 : 26;

    const palette = [
      "rgba(229, 188, 183, 0.55)",
      "rgba(241, 212, 207, 0.6)",
      "rgba(208, 174, 134, 0.45)",
      "rgba(255, 250, 245, 0.72)",
    ];

    function resize() {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function makeIdleParticle(randomY = true) {
      const isPetal = Math.random() > 0.45;
      return {
        x: Math.random() * width,
        y: randomY ? Math.random() * height : -20,
        size: isPetal ? 4 + Math.random() * 5 : 1.6 + Math.random() * 2.2,
        speedY: isPetal
          ? 0.18 + Math.random() * 0.28
          : -0.08 - Math.random() * 0.14,
        speedX: (Math.random() - 0.5) * 0.25,
        wobblePhase: Math.random() * Math.PI * 2,
        wobbleSpeed: 0.008 + Math.random() * 0.012,
        rotation: Math.random() * Math.PI * 2,
        rotSpeed: (Math.random() - 0.5) * 0.012,
        color: palette[Math.floor(Math.random() * palette.length)],
        isPetal,
        alpha: 0.35 + Math.random() * 0.45,
      };
    }

    function init() {
      resize();
      idleParticles.length = 0;
      for (let i = 0; i < IDLE_COUNT; i++) {
        idleParticles.push(makeIdleParticle(true));
      }
    }

    function drawPetal(p, alphaOverride) {
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rotation);
      ctx.globalAlpha = alphaOverride ?? p.alpha;
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.ellipse(0, 0, p.size, p.size * 0.56, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    function drawSparkle(p, alphaOverride) {
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.globalAlpha = alphaOverride ?? p.alpha;
      ctx.fillStyle = p.color;
      const r = p.size;
      ctx.beginPath();
      ctx.moveTo(0, -r * 1.4);
      ctx.quadraticCurveTo(0, 0, r * 1.4, 0);
      ctx.quadraticCurveTo(0, 0, 0, r * 1.4);
      ctx.quadraticCurveTo(0, 0, -r * 1.4, 0);
      ctx.quadraticCurveTo(0, 0, 0, -r * 1.4);
      ctx.fill();
      ctx.restore();
    }

    function burst(x = width / 2, y = height / 2, count = 26) {
      for (let i = 0; i < count; i++) {
        const angle = Math.random() * Math.PI * 2;
        const velocity = 0.8 + Math.random() * 2.8;
        const isPetal = Math.random() > 0.42;
        burstParticles.push({
          x,
          y,
          vx: Math.cos(angle) * velocity,
          vy: Math.sin(angle) * velocity - 1.1,
          size: isPetal ? 4.5 + Math.random() * 4.5 : 2 + Math.random() * 2.8,
          rotation: Math.random() * Math.PI * 2,
          rotSpeed: (Math.random() - 0.5) * 0.06,
          color: palette[Math.floor(Math.random() * palette.length)],
          isPetal,
          life: 1,
          decay: 0.008 + Math.random() * 0.009,
        });
      }
    }

    function tick() {
      ctx.clearRect(0, 0, width, height);

      for (const p of idleParticles) {
        p.wobblePhase += p.wobbleSpeed;
        p.x += p.speedX + Math.sin(p.wobblePhase) * 0.28;
        p.y += p.speedY;
        p.rotation += p.rotSpeed;

        if (p.speedY > 0 && p.y > height + 24) {
          p.y = -18;
          p.x = Math.random() * width;
        } else if (p.speedY < 0 && p.y < -24) {
          p.y = height + 18;
          p.x = Math.random() * width;
        }

        if (p.x < -24) p.x = width + 20;
        if (p.x > width + 24) p.x = -20;

        if (p.isPetal) {
          drawPetal(p);
        } else {
          drawSparkle(p);
        }
      }

      for (let i = burstParticles.length - 1; i >= 0; i--) {
        const b = burstParticles[i];
        b.x += b.vx;
        b.y += b.vy;
        b.vy += 0.025; // gentle float gravity
        b.vx *= 0.99;
        b.rotation += b.rotSpeed;
        b.life -= b.decay;

        if (b.life <= 0) {
          burstParticles.splice(i, 1);
          continue;
        }

        const alpha = Math.max(0, b.life);
        if (b.isPetal) {
          drawPetal(b, alpha);
        } else {
          drawSparkle(b, alpha);
        }
      }

      window.requestAnimationFrame(tick);
    }

    window.addEventListener("resize", resize, { passive: true });
    init();
    window.requestAnimationFrame(tick);

    return { burst };
  })();

  // --------------------------------------------------------------------------
  // Background Music Controller (Starts on unlock, loops with fade-in & fade-out)
  // --------------------------------------------------------------------------
  const musicPlayer = (function createMusicPlayer() {
    const audio = $("bg-music");
    const pill = $("music-pill");
    const toggleBtn = $("music-toggle");
    const labelEl = $("music-pill-label");
    const stateEl = $("music-pill-state");
    const musicCfg = config.music || {};

    if (!audio || !musicCfg.src) {
      return { prime: () => {}, startOnUnlock: () => {} };
    }

    const targetVolume = Math.min(
      1,
      Math.max(0.05, Number(musicCfg.targetVolume ?? 0.85))
    );
    const fadeInMs = Math.max(200, Number(musicCfg.fadeInSeconds ?? 3.0) * 1000);
    const fadeOutSec = Math.max(0.5, Number(musicCfg.fadeOutSeconds ?? 4.5));
    const toggleFadeMs = Math.max(
      150,
      Number(musicCfg.toggleFadeSeconds ?? 0.8) * 1000
    );

    audio.src = musicCfg.src;
    audio.loop = false; // Handled manually so every loop gets a smooth fade-out & fade-in
    audio.muted = false;
    audio.volume = 0;

    if (labelEl && musicCfg.title) {
      labelEl.textContent = musicCfg.title;
    }

    let isStarted = false;
    let isPlaying = false;
    let isFadingOutForLoop = false;
    let fadeTimerId = null;
    let loopMonitorId = null;

    function cancelFade() {
      if (fadeTimerId !== null) {
        window.clearInterval(fadeTimerId);
        fadeTimerId = null;
      }
    }

    function updatePillUI(playing, customState) {
      if (!pill || !toggleBtn) return;
      pill.classList.toggle("music-pill--playing", playing);
      toggleBtn.setAttribute("aria-pressed", String(!playing));
      toggleBtn.setAttribute(
        "aria-label",
        playing ? "Pause background music" : "Play background music"
      );
      if (stateEl) {
        stateEl.textContent = customState || (playing ? "Playing" : "Paused");
      }
    }

    // Uses setInterval (not rAF) so audio fades reliably even when frames throttle
    function fadeVolume(fromVol, toVol, durationMs, curve, onComplete) {
      cancelFade();
      const startVol = Math.min(1, Math.max(0, fromVol));
      const endVol = Math.min(1, Math.max(0, toVol));
      const startTime = Date.now();

      audio.muted = false;
      audio.volume = startVol;

      fadeTimerId = window.setInterval(() => {
        const elapsed = Date.now() - startTime;
        const progress = Math.min(1, elapsed / durationMs);
        // Gentle sine ease-out for fade-in (quickly audible), cosine ease for fade-out
        const eased =
          curve === "in"
            ? Math.sin((progress * Math.PI) / 2)
            : 0.5 - 0.5 * Math.cos(progress * Math.PI);

        audio.volume = Math.min(
          1,
          Math.max(0, startVol + (endVol - startVol) * eased)
        );

        if (progress >= 1) {
          cancelFade();
          audio.volume = endVol;
          if (typeof onComplete === "function") onComplete();
        }
      }, 40);
    }

    function startLoopMonitor() {
      if (loopMonitorId !== null) return;
      loopMonitorId = window.setInterval(() => {
        if (!isPlaying || audio.paused) return;
        const duration = audio.duration;
        if (!Number.isFinite(duration) || duration <= fadeOutSec + 1) return;

        const remaining = duration - audio.currentTime;
        if (remaining <= fadeOutSec && !isFadingOutForLoop) {
          isFadingOutForLoop = true;
          const fadeMs = Math.max(300, remaining * 1000);
          fadeVolume(audio.volume, 0, fadeMs, "out");
        }
      }, 150);
    }

    function playWithFadeIn(durationMs = fadeInMs) {
      isFadingOutForLoop = false;
      audio.muted = false;
      audio.volume = 0.02;

      const onPlaybackStarted = () => {
        isPlaying = true;
        updatePillUI(true);
        fadeVolume(audio.volume, targetVolume, durationMs, "in");
        startLoopMonitor();
      };

      const playPromise = audio.play();
      if (playPromise && typeof playPromise.then === "function") {
        playPromise.then(onPlaybackStarted).catch(() => {
          isPlaying = false;
          updatePillUI(false, "Tap to Play");
        });
      } else {
        onPlaybackStarted();
      }
    }

    function pauseWithFadeOut() {
      isPlaying = false;
      isFadingOutForLoop = false;
      updatePillUI(false);
      fadeVolume(audio.volume, 0, toggleFadeMs, "out", () => {
        if (!isPlaying) {
          audio.pause();
        }
      });
    }

    // Seamless loop: when song finishes fading out and ends, restart from 0 with fade-in
    audio.addEventListener("ended", () => {
      if (!isStarted) return;
      isFadingOutForLoop = false;
      audio.currentTime = 0;
      playWithFadeIn(fadeInMs);
    });

    toggleBtn?.addEventListener("click", () => {
      if (isPlaying) {
        pauseWithFadeOut();
      } else {
        playWithFadeIn(toggleFadeMs);
      }
    });

    function prime() {
      if (audio.readyState === 0) {
        audio.load();
      }
    }

    function startOnUnlock() {
      if (isStarted) return;
      isStarted = true;
      if (pill) pill.hidden = false;
      if (audio.readyState > 0) {
        try {
          audio.currentTime = 0;
        } catch (_) {}
      }
      playWithFadeIn(fadeInMs);
    }

    return { prime, startOnUnlock };
  })();

  // --------------------------------------------------------------------------
  // Stage Management (Smooth Multi-Page Transitions)
  // --------------------------------------------------------------------------
  let currentStageId = "stage-gate";
  let isTransitioning = false;

  function transitionToStage(targetId, options = {}) {
    if (isTransitioning || currentStageId === targetId) return;
    const currentEl = $(currentStageId);
    const targetEl = $(targetId);
    if (!currentEl || !targetEl) return;

    isTransitioning = true;
    currentEl.classList.add("stage--leaving");
    currentEl.classList.remove("stage--active");

    const leaveDuration = prefersReducedMotion ? 20 : 520;

    window.setTimeout(() => {
      currentEl.hidden = true;
      currentEl.classList.remove("stage--leaving");

      // Toggle Journey-only chrome
      const isJourney = targetId === "stage-journey";
      const progressBar = $("journey-progress-bar");
      const chapterNav = $("chapter-nav");
      if (progressBar) {
        progressBar.classList.toggle("journey-progress--visible", isJourney);
      }
      if (chapterNav) {
        chapterNav.hidden = !isJourney;
      }

      targetEl.hidden = false;
      window.scrollTo({ top: 0, behavior: "instant" });

      // Trigger entry transition on next paint
      window.requestAnimationFrame(() => {
        window.requestAnimationFrame(() => {
          targetEl.classList.add("stage--active");
          currentStageId = targetId;
          isTransitioning = false;

          if (isJourney) {
            setupScrollObservers();
            updateJourneyProgress();
          }
          if (typeof options.onEntered === "function") {
            options.onEntered();
          }
        });
      });
    }, leaveDuration);
  }

  // --------------------------------------------------------------------------
  // Hydrate Static Text from config.js
  // --------------------------------------------------------------------------
  function hydrateContent() {
    document.title = config.meta.pageTitle || document.title;

    // Stage 1 — Gate
    setText("gate-eyebrow", config.gate.eyebrow);
    setText("gate-heading", config.gate.heading);
    setText("gate-subheading", config.gate.subheading);
    setText("quiz-question", config.gate.quizQuestion);
    setText("btn-quiz-yes", config.gate.yesButton);
    setText("btn-quiz-no", config.gate.noButton);
    setText("password-prompt", config.gate.passwordPrompt);
    setText("btn-password-submit", config.gate.passwordButton);

    const passwordInput = $("password-input");
    if (passwordInput && config.gate.passwordPlaceholder) {
      passwordInput.placeholder = config.gate.passwordPlaceholder;
    }

    // Stage 2 — Welcome
    setText("welcome-eyebrow", config.welcome.eyebrow);
    setText("welcome-heading", config.welcome.heading);
    setText("welcome-subheading", config.welcome.subheading);
    setText("btn-start-journey", config.welcome.buttonText);

    // Stage 3 — Journey Headers
    setText("journey-eyebrow", config.journey.eyebrow);
    setText("journey-title", config.journey.title);
    setText("journey-subtitle", config.journey.subtitle);
    setText("btn-to-pause", config.journey.continueButton);
    setText("gallery-eyebrow", config.journey.gallery.eyebrow);
    setText("gallery-title", config.journey.gallery.title);
    setText("gallery-subtitle", config.journey.gallery.subtitle);

    // Stage 4 — Pause & Envelope
    setText("pause-eyebrow", config.pause.eyebrow);
    setText("pause-heading", config.pause.heading);
    setText("pause-subheading", config.pause.subheading);
    setText("envelope-to", config.pause.envelopeTo);
    setText("envelope-hint", config.pause.envelopeHint);
    setText("btn-open-surprise", config.pause.buttonText);

    // Stage 5 — Birthday Letter
    setText("letter-date", config.letter.dateStamp);
    setText("letter-heading", config.letter.heading);
    const salutation =
      config.letter.salutation && config.letter.salutation.trim().length > 0
        ? config.letter.salutation
        : `Dearest ${config.meta.recipientName || "You"},`;
    setText("letter-salutation", salutation);

    const paragraphsWrap = $("letter-paragraphs");
    if (paragraphsWrap && Array.isArray(config.letter.paragraphs)) {
      paragraphsWrap.innerHTML = "";
      config.letter.paragraphs.forEach((text) => {
        const p = document.createElement("p");
        p.textContent = text;
        paragraphsWrap.appendChild(p);
      });
    }

    setText("letter-closing", config.letter.closing);
    setText(
      "letter-signature",
      config.letter.signature || config.meta.senderName
    );
    setText("letter-ps", config.letter.ps);
    setText("btn-make-wish", config.letter.wishButtonText);
    setText("btn-revisit-journey", config.letter.revisitButtonText);
    setText("btn-replay-envelope", config.letter.replayEnvelopeButtonText);
  }

  // --------------------------------------------------------------------------
  // Polaroid Builder & Lightbox Collection
  // --------------------------------------------------------------------------
  const lightboxItems = [];
  let activeLightboxIndex = 0;

  function createPolaroidElement(photo, noteFallback) {
    const index = lightboxItems.length;
    lightboxItems.push({
      src: photo.src,
      alt: photo.alt || photo.caption || "Memory photograph",
      caption: photo.caption || "",
      date: photo.date || "",
      note: photo.note || noteFallback || "",
    });

    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "polaroid";
    btn.style.setProperty("--tilt", `${photo.rotation ?? 0}deg`);
    btn.setAttribute(
      "aria-label",
      `Open memory photo: ${photo.caption || photo.alt || "photograph"}`
    );

    // Translucent Washi Tape
    const tape = document.createElement("span");
    tape.className = `polaroid__tape polaroid__tape--${photo.tape || "blush"}`;
    tape.setAttribute("aria-hidden", "true");
    btn.appendChild(tape);

    // Photo Frame
    const frame = document.createElement("div");
    frame.className = "polaroid__frame";

    const img = document.createElement("img");
    img.src = photo.src;
    img.alt = photo.alt || photo.caption || "Memory photograph";
    img.loading = "lazy";
    img.addEventListener("error", () => {
      img.remove();
      const fallback = document.createElement("div");
      fallback.className = "polaroid__fallback";
      fallback.innerHTML =
        '<span>♡</span><span>Place your photo at<br/><code>' +
        photo.src +
        "</code></span>";
      frame.appendChild(fallback);
    });
    frame.appendChild(img);
    btn.appendChild(frame);

    // Caption & Date
    const footer = document.createElement("div");
    footer.className = "polaroid__footer";

    const caption = document.createElement("p");
    caption.className = "polaroid__caption";
    caption.textContent = photo.caption || "";
    footer.appendChild(caption);

    if (photo.date) {
      const date = document.createElement("span");
      date.className = "polaroid__date";
      date.textContent = photo.date;
      footer.appendChild(date);
    }

    btn.appendChild(footer);
    btn.addEventListener("click", () => openLightbox(index));
    return btn;
  }

  // --------------------------------------------------------------------------
  // Build Timeline Chapters & Scrapbook Gallery
  // --------------------------------------------------------------------------
  function buildJourney() {
    const timelineEl = $("timeline-container");
    const chapterNavEl = $("chapter-nav");
    const galleryGridEl = $("gallery-grid");

    if (!timelineEl || !galleryGridEl) return;

    // Preserve spine element
    const spine = timelineEl.querySelector(".timeline__spine");
    timelineEl.innerHTML = "";
    if (spine) timelineEl.appendChild(spine);
    if (chapterNavEl) chapterNavEl.innerHTML = "";
    galleryGridEl.innerHTML = "";
    lightboxItems.length = 0;

    const chapters = config.journey.chapters || [];

    chapters.forEach((chapter, idx) => {
      const chapterId = `chapter-${idx + 1}`;
      const article = document.createElement("article");
      article.id = chapterId;
      article.className =
        idx % 2 === 1 ? "chapter chapter--reverse reveal" : "chapter reveal";

      // Center Timeline Node
      const node = document.createElement("div");
      node.className = "chapter__node";
      node.setAttribute("aria-hidden", "true");
      node.textContent = String(idx + 1).padStart(2, "0");
      article.appendChild(node);

      // Story Column
      const storyCol = document.createElement("div");
      storyCol.className = "chapter__story-col";

      const card = document.createElement("div");
      card.className = "chapter-card";

      const meta = document.createElement("div");
      meta.className = "chapter-card__meta";

      const numberBadge = document.createElement("span");
      numberBadge.className = "chapter-card__number";
      numberBadge.textContent =
        chapter.number || `CHAPTER ${String(idx + 1).padStart(2, "0")}`;
      meta.appendChild(numberBadge);

      if (chapter.date) {
        const dateBadge = document.createElement("span");
        dateBadge.className = "date-stamp";
        dateBadge.textContent = chapter.date;
        meta.appendChild(dateBadge);
      }
      card.appendChild(meta);

      const title = document.createElement("h2");
      title.className = "chapter-card__title";
      title.textContent = chapter.title;
      card.appendChild(title);

      const body = document.createElement("div");
      body.className = "chapter-card__body";
      const paragraphs = Array.isArray(chapter.story)
        ? chapter.story
        : [chapter.story];
      paragraphs.forEach((paragraph) => {
        const p = document.createElement("p");
        p.textContent = paragraph;
        body.appendChild(p);
      });
      card.appendChild(body);

      if (chapter.marginNote) {
        const note = document.createElement("p");
        note.className = "chapter-card__note";
        note.textContent = `— ${chapter.marginNote}`;
        card.appendChild(note);
      }

      storyCol.appendChild(card);
      article.appendChild(storyCol);

      // Media Column (Polaroids)
      const mediaCol = document.createElement("div");
      mediaCol.className = "chapter__media-col";

      const photos = chapter.photos || [];
      const photosWrap = document.createElement("div");
      photosWrap.className =
        photos.length > 1
          ? "chapter__photos chapter__photos--double"
          : "chapter__photos";

      photos.forEach((photo) => {
        const polaroid = createPolaroidElement(
          photo,
          `${chapter.number} — ${chapter.title}`
        );
        photosWrap.appendChild(polaroid);
      });

      mediaCol.appendChild(photosWrap);
      article.appendChild(mediaCol);
      timelineEl.appendChild(article);

      // Add Chapter Nav Dot (Desktop)
      if (chapterNavEl) {
        const navBtn = document.createElement("button");
        navBtn.type = "button";
        navBtn.className = "chapter-nav__btn";
        navBtn.dataset.target = chapterId;
        navBtn.setAttribute(
          "aria-label",
          `Jump to ${chapter.number}: ${chapter.title}`
        );

        const tooltip = document.createElement("span");
        tooltip.className = "chapter-nav__tooltip";
        tooltip.textContent = `${chapter.number} · ${chapter.title}`;
        navBtn.appendChild(tooltip);

        navBtn.addEventListener("click", () => {
          article.scrollIntoView({ behavior: "smooth", block: "center" });
        });
        chapterNavEl.appendChild(navBtn);
      }
    });

    // Add Gallery dot to nav
    if (chapterNavEl) {
      const galleryNavBtn = document.createElement("button");
      galleryNavBtn.type = "button";
      galleryNavBtn.className = "chapter-nav__btn";
      galleryNavBtn.dataset.target = "scrapbook-gallery";
      galleryNavBtn.setAttribute("aria-label", "Jump to scrapbook photo gallery");

      const tooltip = document.createElement("span");
      tooltip.className = "chapter-nav__tooltip";
      tooltip.textContent = "Scrapbook Wall";
      galleryNavBtn.appendChild(tooltip);

      galleryNavBtn.addEventListener("click", () => {
        $("scrapbook-gallery")?.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      });
      chapterNavEl.appendChild(galleryNavBtn);
    }

    // Build Scrapbook Gallery Grid
    const galleryPhotos = config.journey.gallery.photos || [];
    galleryPhotos.forEach((photo) => {
      const itemWrap = document.createElement("div");
      itemWrap.className = "reveal";
      itemWrap.appendChild(createPolaroidElement(photo));
      galleryGridEl.appendChild(itemWrap);
    });
  }

  // --------------------------------------------------------------------------
  // Scroll Reveal & Journey Progress Tracking
  // --------------------------------------------------------------------------
  let revealObserver = null;
  let chapterObserver = null;

  function setupScrollObservers() {
    if (revealObserver) revealObserver.disconnect();
    if (chapterObserver) chapterObserver.disconnect();

    const revealEls = document.querySelectorAll("#stage-journey .reveal");
    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
      revealEls.forEach((el) => el.classList.add("reveal--visible"));
    } else {
      revealObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("reveal--visible");
              revealObserver.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.14, rootMargin: "0px 0px -40px 0px" }
      );
      revealEls.forEach((el) => revealObserver.observe(el));
    }

    const navDots = document.querySelectorAll(".chapter-nav__btn");
    const sections = document.querySelectorAll(
      "#timeline-container .chapter, #scrapbook-gallery"
    );
    if ("IntersectionObserver" in window && navDots.length > 0) {
      chapterObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const activeId = entry.target.id;
              navDots.forEach((dot) => {
                dot.classList.toggle(
                  "chapter-nav__btn--active",
                  dot.dataset.target === activeId
                );
              });
            }
          });
        },
        { threshold: 0.35 }
      );
      sections.forEach((sec) => chapterObserver.observe(sec));
    }
  }

  function updateJourneyProgress() {
    if (currentStageId !== "stage-journey") return;
    const fill = $("journey-progress-fill");
    if (!fill) return;
    const docHeight =
      document.documentElement.scrollHeight - window.innerHeight;
    const progress =
      docHeight > 0 ? Math.min(100, Math.max(0, (window.scrollY / docHeight) * 100)) : 0;
    fill.style.width = `${progress}%`;
  }

  window.addEventListener("scroll", updateJourneyProgress, { passive: true });

  // --------------------------------------------------------------------------
  // Lightbox Modal Controls
  // --------------------------------------------------------------------------
  const lightboxEl = $("lightbox");
  const lightboxImg = $("lightbox-img");
  const lightboxDate = $("lightbox-date");
  const lightboxCaption = $("lightbox-caption");
  const lightboxNote = $("lightbox-note");
  const lightboxCounter = $("lightbox-counter");

  function renderLightboxItem() {
    const item = lightboxItems[activeLightboxIndex];
    if (!item) return;
    lightboxImg.src = item.src;
    lightboxImg.alt = item.alt;
    lightboxDate.textContent = item.date || "MEMORY";
    lightboxDate.hidden = !item.date;
    lightboxCaption.textContent = item.caption;
    lightboxNote.textContent = item.note;
    lightboxNote.hidden = !item.note;
    lightboxCounter.textContent = `${activeLightboxIndex + 1} / ${lightboxItems.length}`;
  }

  function openLightbox(index) {
    if (!lightboxEl || lightboxItems.length === 0) return;
    activeLightboxIndex = index;
    renderLightboxItem();
    lightboxEl.hidden = false;
    document.body.style.overflow = "hidden";
    window.requestAnimationFrame(() => {
      lightboxEl.classList.add("lightbox--open");
      $("lightbox-close")?.focus();
    });
  }

  function closeLightbox() {
    if (!lightboxEl || lightboxEl.hidden) return;
    lightboxEl.classList.remove("lightbox--open");
    document.body.style.overflow = "";
    window.setTimeout(() => {
      lightboxEl.hidden = true;
    }, 260);
  }

  function stepLightbox(delta) {
    if (lightboxItems.length === 0) return;
    activeLightboxIndex =
      (activeLightboxIndex + delta + lightboxItems.length) %
      lightboxItems.length;
    renderLightboxItem();
  }

  $("lightbox-close")?.addEventListener("click", closeLightbox);
  $("lightbox-backdrop")?.addEventListener("click", closeLightbox);
  $("lightbox-prev")?.addEventListener("click", () => stepLightbox(-1));
  $("lightbox-next")?.addEventListener("click", () => stepLightbox(1));

  document.addEventListener("keydown", (e) => {
    if (!lightboxEl || lightboxEl.hidden) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") stepLightbox(-1);
    if (e.key === "ArrowRight") stepLightbox(1);
  });

  // --------------------------------------------------------------------------
  // Stage 1 — Gate Interactions (Quiz + Password)
  // --------------------------------------------------------------------------
  function initGateInteractions() {
    const stepQuiz = $("gate-step-quiz");
    const stepPassword = $("gate-step-password");
    const btnYes = $("btn-quiz-yes");
    const btnNo = $("btn-quiz-no");
    const quizFeedback = $("quiz-feedback");

    const passwordForm = $("password-form");
    const passwordInput = $("password-input");
    const passwordFieldWrap = $("password-field-wrap");
    const togglePasswordBtn = $("toggle-password");
    const passwordFeedback = $("password-feedback");
    const lockEmblem = $("lock-emblem");

    let noClicks = 0;

    // Step 1: NO button — playful rejection
    btnNo?.addEventListener("click", () => {
      const responses = config.gate.noResponses || [
        "Too bad, there's no escaping this one. Try again! ♡",
      ];
      const message = responses[noClicks % responses.length];
      noClicks += 1;

      quizFeedback.textContent = message;
      quizFeedback.classList.remove("gate-feedback--success");
      quizFeedback.classList.add("gate-feedback--visible");
      triggerTempClass(btnNo, "is-wiggling", 450);
    });

    // Step 1: YES button — cute transition to Step 2
    btnYes?.addEventListener("click", (e) => {
      btnYes.disabled = true;
      if (btnNo) btnNo.disabled = true;
      musicPlayer.prime();

      const rect = btnYes.getBoundingClientRect();
      ambient.burst(rect.left + rect.width / 2, rect.top + rect.height / 2, 22);

      quizFeedback.textContent =
        config.gate.yesTransitionMessage || "I knew you'd say yes ♡";
      quizFeedback.classList.add(
        "gate-feedback--visible",
        "gate-feedback--success"
      );

      window.setTimeout(() => {
        stepQuiz.classList.add("gate-step--fade-out");
        window.setTimeout(() => {
          stepQuiz.hidden = true;
          stepPassword.hidden = false;
          stepPassword.classList.add("gate-step--fade-in");
          passwordInput?.focus();
        }, prefersReducedMotion ? 10 : 380);
      }, prefersReducedMotion ? 10 : 620);
    });

    // Step 2: Password Visibility Toggle
    togglePasswordBtn?.addEventListener("click", () => {
      if (!passwordInput) return;
      const isCurrentlyHidden = passwordInput.type === "password";
      passwordInput.type = isCurrentlyHidden ? "text" : "password";
      togglePasswordBtn.setAttribute("aria-pressed", String(isCurrentlyHidden));
      togglePasswordBtn.setAttribute(
        "aria-label",
        isCurrentlyHidden ? "Hide password" : "Show password"
      );
      passwordInput.focus();
    });

    // Step 2: Password Verification (never reveals password anywhere)
    passwordForm?.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!passwordInput) return;

      const enteredRaw = passwordInput.value.trim();
      const expectedRaw = String(config.security.password || "").trim();
      const caseSensitive = Boolean(config.security.caseSensitive);

      const entered = caseSensitive ? enteredRaw : enteredRaw.toLowerCase();
      const expected = caseSensitive ? expectedRaw : expectedRaw.toLowerCase();

      if (entered.length > 0 && entered === expected) {
        // Unlocked! Start background music immediately with gentle fade-in
        musicPlayer.startOnUnlock();

        passwordInput.disabled = true;
        const submitBtn = $("btn-password-submit");
        if (submitBtn) submitBtn.disabled = true;

        lockEmblem?.classList.add("lock-emblem--unlocked");
        passwordFeedback.textContent =
          config.gate.unlockSuccessMessage || "Unlocked. Welcome in ♡";
        passwordFeedback.classList.add(
          "gate-feedback--visible",
          "gate-feedback--success"
        );

        const rect = (lockEmblem || passwordForm).getBoundingClientRect();
        ambient.burst(
          rect.left + rect.width / 2,
          rect.top + rect.height / 2,
          36
        );

        window.setTimeout(() => {
          transitionToStage("stage-welcome");
        }, prefersReducedMotion ? 50 : 950);
      } else {
        // Wrong password
        passwordFeedback.textContent = config.gate.wrongPasswordMessage;
        passwordFeedback.classList.remove("gate-feedback--success");
        passwordFeedback.classList.add("gate-feedback--visible");
        triggerTempClass(passwordFieldWrap, "is-shaking", 480);
        passwordInput.focus();
        passwordInput.select();
      }
    });
  }

  // --------------------------------------------------------------------------
  // Stage 2, 3, 4 & 5 Navigation and Envelope Animation
  // --------------------------------------------------------------------------
  function initStoryNavigation() {
    // Stage 2 -> Stage 3
    $("btn-start-journey")?.addEventListener("click", (e) => {
      const rect = e.currentTarget.getBoundingClientRect();
      ambient.burst(rect.left + rect.width / 2, rect.top + rect.height / 2, 24);
      transitionToStage("stage-journey");
    });

    // Stage 3 -> Stage 4
    $("btn-to-pause")?.addEventListener("click", () => {
      resetEnvelope();
      transitionToStage("stage-pause");
    });

    // Stage 4 -> Envelope Open Animation -> Stage 5
    let envelopeOpened = false;
    const envelopeEl = $("envelope-trigger");
    const openBtn = $("btn-open-surprise");

    function resetEnvelope() {
      envelopeOpened = false;
      envelopeEl?.classList.remove("envelope--opening");
      if (openBtn) openBtn.disabled = false;
    }

    function openEnvelopeSurprise() {
      if (envelopeOpened) return;
      envelopeOpened = true;
      if (openBtn) openBtn.disabled = true;

      envelopeEl?.classList.add("envelope--opening");

      if (envelopeEl) {
        const rect = envelopeEl.getBoundingClientRect();
        ambient.burst(
          rect.left + rect.width / 2,
          rect.top + rect.height * 0.45,
          44
        );
      }

      window.setTimeout(() => {
        transitionToStage("stage-letter", {
          onEntered: () => {
            // Soft celebratory shimmer once the letter blooms open
            ambient.burst(window.innerWidth * 0.5, window.innerHeight * 0.25, 32);
          },
        });
      }, prefersReducedMotion ? 60 : 1320);
    }

    envelopeEl?.addEventListener("click", openEnvelopeSurprise);
    openBtn?.addEventListener("click", openEnvelopeSurprise);

    // Stage 5 — Birthday Wish Sparkle Button
    const wishBtn = $("btn-make-wish");
    const wishFeedback = $("wish-feedback");
    wishBtn?.addEventListener("click", () => {
      const rect = wishBtn.getBoundingClientRect();
      ambient.burst(rect.left + rect.width / 2, rect.top, 48);
      window.setTimeout(() => {
        ambient.burst(window.innerWidth * 0.28, window.innerHeight * 0.35, 20);
        ambient.burst(window.innerWidth * 0.72, window.innerHeight * 0.35, 20);
      }, 220);

      if (wishFeedback) {
        wishFeedback.textContent = config.letter.wishConfirmedText;
        wishFeedback.classList.add("wish-feedback--visible");
      }
    });

    // Stage 5 — Revisit Our Memories
    $("btn-revisit-journey")?.addEventListener("click", () => {
      transitionToStage("stage-journey");
    });

    // Stage 5 — Replay Envelope Animation
    $("btn-replay-envelope")?.addEventListener("click", () => {
      resetEnvelope();
      transitionToStage("stage-pause");
    });
  }

  // --------------------------------------------------------------------------
  // Initialize Everything
  // --------------------------------------------------------------------------
  hydrateContent();
  buildJourney();
  initGateInteractions();
  initStoryNavigation();
})();
