// Shared by all pages. Without this file the videos keep the controls of the browser and the menu still works.
(() => {
  "use strict";

  const lessMotion = matchMedia("(prefers-reduced-motion: reduce)");
  const phone = matchMedia("(max-width: 699px)"); // the same width as in style.css and in the source elements

  // Videos: they play only while they are in view and wanted. The reader's button decides what is wanted.
  const clips = new Map();

  const follow = (video) => {
    const clip = clips.get(video);
    if (clip.inView && clip.wanted) video.play().catch(() => {}); // the browser may refuse; the button then says "Play"
    else video.pause();
  };

  const inView = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      clips.get(entry.target).inView = entry.isIntersecting;
      follow(entry.target);
    }
  }, { threshold: 0.25 });

  const choosePoster = (video) => {
    const clip = clips.get(video);
    if (video.dataset.phonePoster) video.poster = phone.matches ? video.dataset.phonePoster : clip.poster;
  };

  for (const video of document.querySelectorAll(".video video")) {
    const clip = { inView: false, wanted: !lessMotion.matches, poster: video.getAttribute("poster") };
    clips.set(video, clip);
    video.muted = true;
    video.controls = false;
    choosePoster(video);

    const button = document.createElement("button");
    button.type = "button";
    button.className = "play";
    button.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true">'
      + '<path class="play-sign" d="M7 4l13 8-13 8z"/><path class="pause-sign" d="M6 4h4v16H6zM14 4h4v16h-4z"/></svg>';
    const show = () => {
      const label = `${video.paused ? "Play" : "Pause"} video: ${video.dataset.name}`;
      button.toggleAttribute("data-playing", !video.paused);
      button.setAttribute("aria-label", label);
      button.title = label;
    };
    button.addEventListener("click", () => {
      clip.wanted = video.paused;
      clip.inView = true;
      follow(video);
    });
    video.addEventListener("play", show);
    video.addEventListener("pause", show);
    show();
    video.after(button);
    inView.observe(video);
  }

  lessMotion.addEventListener("change", () => {
    for (const [video, clip] of clips) {
      clip.wanted = !lessMotion.matches;
      follow(video);
    }
  });

  // A phone that is turned gets the other version of the video.
  phone.addEventListener("change", () => {
    for (const video of clips.keys()) {
      if (!video.querySelector("source[media]")) continue;
      choosePoster(video);
      video.load();
      follow(video);
    }
  });

  // Menu: mark the section that is being read.
  const menu = document.querySelector(".bar nav");
  if (menu) {
    const links = new Map();
    for (const link of menu.querySelectorAll('a[href^="#"]')) {
      const section = document.getElementById(link.hash.slice(1));
      if (section) links.set(section, link);
    }
    const reading = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        const link = links.get(entry.target);
        if (!entry.isIntersecting) {
          link.removeAttribute("aria-current");
          continue;
        }
        link.setAttribute("aria-current", "true");
        menu.scrollLeft = link.offsetLeft - (menu.clientWidth - link.offsetWidth) / 2;
      }
    }, { rootMargin: "-25% 0px -74% 0px" });
    for (const section of links.keys()) reading.observe(section);
  }

  // Tables: a column that holds only numbers is aligned to the right, with its heading.
  const number = /^[-\u2212]?\$?\d[\d.,]*( ?(%|ms|s))?$/;
  for (const table of document.querySelectorAll(".table table")) {
    const rows = [...table.tBodies].flatMap((body) => [...body.rows]);
    for (let i = 1; i < (rows[0]?.cells.length ?? 0); i++) {
      const cells = rows.map((row) => row.cells[i]);
      const words = cells.map((cell) => cell ? cell.textContent.trim() : "no cell");
      if (!words.some(Boolean) || !words.every((word) => !word || number.test(word))) continue;
      for (const cell of [table.tHead?.rows[0].cells[i], ...cells]) cell?.classList.add("number");
    }
  }

  // A link to a fold-out part opens it.
  const unfold = () => {
    const part = document.getElementById(location.hash.slice(1))?.closest("details");
    if (part) part.open = true;
  };
  addEventListener("hashchange", unfold);
  unfold();
})();
