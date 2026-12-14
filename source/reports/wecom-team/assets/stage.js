(() => {
  "use strict";
  const stage = document.querySelector("#stage");
  const pages = Array.from(stage.children);
  const progress = document.querySelector("input[type=range]");
  const counter = document.querySelector("output");
  const chapters = Array.from(document.querySelectorAll("nav a"));
  const previous = document.querySelector("#previous");
  const next = document.querySelector("#next");
  const fullscreen = document.querySelector("#fullscreen");
  const zoom = document.querySelector("dialog");
  const image = zoom.querySelector("img");
  const last = pages.length - 1;
  progress.max = String(last);
  const pad = n => String(n).padStart(2, "0");
  let current = -1;

  // Fragment links also work when the HTML file opens directly from disk.
  function fromHash() {
    const value = Number(location.hash.slice(1));
    return Number.isInteger(value) && value >= 0 && value <= last ? value : 0;
  }
  function show(value) {
    const index = Math.max(0, Math.min(last, value));
    if (current === index) return;
    const returnFocus = stage.contains(document.activeElement);
    // At startup only the cover is visible, including on a direct link to another page.
    pages[current === -1 ? 0 : current].hidden = true;
    current = index;
    pages[current].hidden = false;
    stage.scrollTop = 0;
    if (returnFocus) stage.focus({preventScroll:true});
    previous.disabled = current === 0;
    next.disabled = current === last;
    progress.value = current;
    counter.value = current ? pad(current) + " / " + last : "封面";
    progress.setAttribute("aria-valuetext", counter.value);
    const active = chapters.filter(link => Number(link.hash.slice(1)) <= current).at(-1);
    for (const link of chapters) {
      if (link === active) link.setAttribute("aria-current","location");
      else link.removeAttribute("aria-current");
    }
    if (fromHash() !== current) history.replaceState(null, "", "#" + current);
  }
  show(fromHash());
  window.addEventListener("hashchange", () => show(fromHash()));
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener("click", event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      show(Number(link.hash.slice(1)));
    });
  });
  progress.addEventListener("input", () => show(progress.valueAsNumber));
  previous.addEventListener("click", () => show(current - 1));
  next.addEventListener("click", () => show(current + 1));

  async function toggleScreen() {
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else await document.documentElement.requestFullscreen();
    } catch {
      fullscreen.title = "浏览器拒绝进入全屏，请尝试浏览器全屏快捷键";
    }
  }
  fullscreen.hidden = !document.fullscreenEnabled;
  fullscreen.addEventListener("click", toggleScreen);
  document.addEventListener("fullscreenchange", () => {
    const text = document.fullscreenElement ? "退出全屏" : "全屏";
    fullscreen.title = text + "（F）";
    fullscreen.setAttribute("aria-label", text);
    fullscreen.querySelector("path").setAttribute("d", document.fullscreenElement
      ? "M9 3v6H3m18 0h-6V3M3 15h6v6m6 0v-6h6"
      : "M3 9V3h6m6 0h6v6m0 6v6h-6M9 21H3v-6");
  });

  // The dialog zooms to natural size for long screenshots and allows native panning.
  for (const button of document.querySelectorAll(".zoom")) {
    button.addEventListener("click", () => {
      const target = button.querySelector("img");
      image.src = target.src;
      image.alt = target.alt;
      zoom.classList.remove("actual");
      zoom.showModal();
    });
  }
  image.addEventListener("click", () => zoom.classList.toggle("actual"));
  zoom.addEventListener("click", event => { if (event.target === zoom) zoom.close(); });
  document.querySelector("#close").addEventListener("click", () => zoom.close());

  document.addEventListener("keydown", event => {
    if (zoom.open || event.ctrlKey || event.altKey || event.metaKey) return;
    const key = event.key;
    if (event.target === progress && key !== "f" && key !== "F") return;
    if (key === " " && event.target.closest("button, a")) return;
    if (key === "ArrowRight" || key === "PageDown" || key === " ") show(current + 1);
    else if (key === "ArrowLeft" || key === "PageUp") show(current - 1);
    else if (key === "Home") show(0);
    else if (key === "End") show(last);
    else if (key === "f" || key === "F") {
      if (!event.repeat && !fullscreen.hidden) toggleScreen();
    } else if (key === "ArrowDown" || key === "ArrowUp") {
      const delta = key === "ArrowDown" ? 1 : -1;
      if (canScroll(delta)) {
        stage.scrollBy(0, delta * stage.clientHeight * .7);
      } else show(current + delta);
    } else return;
    event.preventDefault();
  });

  function canScroll(delta) {
    if (delta < 0) return stage.scrollTop > 2;
    return stage.scrollHeight - stage.clientHeight - stage.scrollTop > 2;
  }

  // On small screens, finish reading the current page before a wheel gesture can advance.
  let lastWheel = 0, total = 0, locked = false;
  stage.addEventListener("wheel", event => {
    const dy = event.deltaY;
    if (event.ctrlKey || zoom.open || Math.abs(event.deltaX) >= Math.abs(dy)) return;
    const time = performance.now();
    if (time - lastWheel > 220) {
      total = 0;
      locked = false;
    }
    lastWheel = time;
    if (canScroll(dy)) {
      locked = true;
      return;
    }
    event.preventDefault();
    if (locked) return;
    total += event.deltaMode ? dy * 35 : dy;
    if (Math.abs(total) >= 36) {
      locked = true;
      show(current + Math.sign(total));
    }
  }, {passive:false});

  let origin;
  stage.addEventListener("touchstart", event => {
    origin = event.touches.length === 1 ? event.touches[0] : null;
  }, {passive:true});
  stage.addEventListener("touchend", event => {
    if (!origin || event.touches.length || zoom.open) return;
    const end = event.changedTouches[0];
    const dx = origin.clientX - end.clientX;
    const dy = origin.clientY - end.clientY;
    origin = null;
    if (Math.abs(dx) > 55 && Math.abs(dx) > 1.5 * Math.abs(dy)) show(current + Math.sign(dx));
  }, {passive:true});
})();
