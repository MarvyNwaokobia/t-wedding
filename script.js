(() => {
  const W = window.WEDDING;
  const $ = (sel) => document.querySelector(sel);
  const fill = (attr, text) =>
    document.querySelectorAll(`[data-${attr}]`).forEach((el) => (el.textContent = text));
  const el = (tag, className, text) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text) node.textContent = text;
    return node;
  };

  // ?now=2027-04-17T14:35:00%2B01:00 previews how the page looks on the day
  const preview = Date.parse(new URLSearchParams(location.search).get("now"));
  const offset = preview ? preview - Date.now() : 0;
  const now = () => Date.now() + offset;
  const at = (time) => Date.parse(`${W.date}T${time}:00${W.utcOffset}`);

  const ICONS = {
    church: "M12 2v5M10 4h4M5 21v-9l7-5 7 5v9M3 21h18M10 21v-4a2 2 0 0 1 4 0v4",
    rings: "M9 9a6 6 0 1 0 0 12 6 6 0 0 0 0-12zM15 9a6 6 0 1 0 0 12 6 6 0 0 0 0-12zM10 5l2-2 2 2-2 2z",
    camera: "M4 8h3l2-3h6l2 3h3v11H4zM12 10a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7z",
    door: "M5 21V8a7 7 0 0 1 14 0v13M3 21h18M15 13h.01",
    mic: "M12 3a3 3 0 0 0-3 3v5a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3zM6 11a6 6 0 0 0 12 0M12 17v4M8 21h8",
    couple: "M8 4a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5zM16 4a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5zM8 11l-4 10h8zM13 21v-6a3 3 0 0 1 6 0v6",
    dinner: "M3 18h18M5 18a7 7 0 0 1 14 0M12 11V9M10 8h4M4 21h16",
    cake: "M4 21h16M5 21v-6h14v6M8 15v-5h8v5M12 10V7M12 3c2 2 1 3 0 3s-2-1 0-3zM5 17c2 2 3-1 5 0s3 2 4 0 3 1 5 0",
    toast: "M4 4l6 1-1 6a3 3 0 0 1-6-1zM6 13l-1 7M3 20h5M20 4l-6 1 1 6a3 3 0 0 0 6-1zM18 13l1 7M16 20h5M12 2v1",
    dance: "M9 18V5l11-2v13M9 9l11-2M6 15a3 3 0 1 0 0 6 3 3 0 0 0 0-6zM17 13a3 3 0 1 0 0 6 3 3 0 0 0 0-6z",
    bouquet: "M12 3a3 3 0 1 0 0 6 3 3 0 0 0 0-6zM7 6a3 3 0 1 0 0 6 3 3 0 0 0 0-6zM17 6a3 3 0 1 0 0 6 3 3 0 0 0 0-6zM8 12l4 9 4-9M12 9v12",
    gift: "M4 11h16v10H4zM3 7h18v4H3zM12 7v14M12 7C8 7 7 5 8 4s4 0 4 3zM12 7c4 0 5-2 4-3s-4 0-4 3z",
    heart: "M12 20s-8-5-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 9c0 6-8 11-8 11z",
  };

  /* ---------- Words ---------- */
  const names = `${W.bride} & ${W.groom}`;
  const dateText = new Intl.DateTimeFormat("en-GB", {
    weekday: "long", day: "numeric", month: "long", year: "numeric", timeZone: "UTC",
  }).format(new Date(`${W.date}T00:00:00Z`));

  document.title = `${names} · Order of Activities`;
  fill("names", names);
  fill("bride", W.bride);
  fill("groom", W.groom);
  fill("monogram", `${W.bride[0]}&${W.groom[0]}`);
  fill("date", dateText);
  fill("hashtag", W.hashtag);
  fill("verse", `“${W.verse.text}”`);
  fill("source", W.verse.source);
  fill("dressnote", W.dressCode.note);

  /* ---------- Programme ---------- */
  const clock = (time) => {
    const [h, m] = time.split(":").map(Number);
    return `${h % 12 || 12}:${String(m).padStart(2, "0")} ${h < 12 ? "AM" : "PM"}`;
  };

  // A little wedding car driving from one venue to the next
  const road = (from, to) => {
    const scene = el("section", "road page");
    scene.dataset.label = "On the way";
    scene.dataset.dwell = "1";
    scene.innerHTML = `
      <span class="sun"></span><span class="cloud"></span><span class="cloud two"></span>
      <span class="stop from">⛪</span><span class="stop to">🥂</span>
      <span class="tree a">🌳</span><span class="tree b">🌴</span><span class="tree c">🌷</span>
      <div class="car">
        <svg viewBox="0 0 130 66" aria-hidden="true">
          <path d="M24 46l-16 6M24 46l-19 14" stroke="#5f746b" fill="none"/>
          <rect x="2" y="48" width="8" height="10" rx="2" fill="#b9b9c2"/><rect x="0" y="56" width="8" height="9" rx="2" fill="#d4d4dc"/>
          <path d="M24 50V34q0-5 6-6l14-2 10-17q3-5 9-5h24q7 0 11 6l10 17 12 4q6 2 6 8v11z" fill="#fffdf9" stroke="#0b2f26" stroke-width="2.5"/>
          <path d="M52 26l9-15h12v15zM79 11h8q4 0 7 4l8 11H79z" fill="#cfe6ee" stroke="#0b2f26" stroke-width="2"/>
          <text x="76" y="37" text-anchor="middle" font-size="6.5" font-weight="600" fill="#0b2f26" font-family="Jost,sans-serif">JUST MARRIED</text>
          <g class="wheel"><circle cx="48" cy="50" r="11" fill="#0b2f26"/><path d="M48 42v16M40 50h16" stroke="#ecd9a8" stroke-width="2"/></g>
          <g class="wheel"><circle cx="104" cy="50" r="11" fill="#0b2f26"/><path d="M104 42v16M96 50h16" stroke="#ecd9a8" stroke-width="2"/></g>
        </svg>
        <i>♥</i><i>♥</i><i>♥</i>
      </div>`;
    const caption = el("p", "road-caption", `Next stop: ${to.venue}`);
    scene.setAttribute("aria-label", `From ${from.venue} to ${to.venue}`);
    scene.append(caption);
    return scene;
  };

  fill("time", clock(W.parts[0].events[0].time));
  const rows = [];
  W.parts.forEach((part, i) => {
    const block = el("section", i % 2 ? "part page evening" : "part page");
    block.dataset.label = part.name.replace(/^The /, "");
    block.dataset.mark = i ? "Party" : "Vows";
    block.dataset.dwell = "0.6";
    const map = el("a", "map", "Get directions →");
    map.href = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${part.venue}, ${part.address}`)}`;
    map.target = "_blank";
    map.rel = "noopener";
    block.append(
      el("p", "kicker", "Order of Activities"),
      el("h3", "", part.name),
      el("p", "place", `${part.venue} · ${part.address}`),
      map,
    );

    const list = el("ol", "timeline");
    part.events.forEach((event) => {
      const row = el("li", "event");
      row.dataset.anim = "up";
      const icon = el("span", "icon");
      icon.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${ICONS[event.icon] || ICONS.heart}"/></svg>`;
      const card = el("div", "card");
      const time = el("time", "", clock(event.time));
      time.dateTime = `${W.date}T${event.time}`;
      card.append(time, el("h4", "", event.title), el("p", "", event.note));
      row.append(icon, card);
      row.dataset.anim = list.children.length % 2 ? "right" : "left";
      list.append(row);
      rows.push({ row, start: at(event.time), time });
    });
    list.append(el("li", "traveller", "♥"));
    block.append(list);
    if (i > 0) $(".share").before(road(W.parts[i - 1], part));
    $(".share").before(block);
  });

  W.dressCode.colours.forEach((colour, i) => {
    const item = el("li");
    item.dataset.anim = "zoom";
    item.style.setProperty("--d", `${i * 0.15}s`);
    const dot = el("i");
    dot.style.background = colour.hex;
    item.append(dot, el("span", "", colour.name));
    $("#swatches").append(item);
  });

  /* ---------- Countdown + "happening now" ---------- */
  const firstStart = Math.min(...rows.map((r) => r.start));
  const lastEnd = Math.max(...rows.map((r) => r.start)) + 60 * 60 * 1000;

  const tick = () => {
    const t = now();
    const box = $("#countdown");
    const left = firstStart - t;

    if (left > 0) {
      const units = [
        ["days", left / 864e5],
        ["hours", (left / 36e5) % 24],
        ["mins", (left / 6e4) % 60],
        ["secs", (left / 1e3) % 60],
      ];
      if (box.children.length !== units.length) {
        box.replaceChildren(...units.map(([label]) => {
          const unit = el("div");
          unit.append(el("b"), el("span", "", label));
          return unit;
        }));
      }
      units.forEach(([, value], i) => {
        const digit = box.children[i].firstChild;
        const text = String(Math.floor(value)).padStart(2, "0");
        if (digit.textContent === text) return;
        digit.textContent = text;
        digit.classList.remove("flip");
        void digit.offsetWidth; // restart the animation
        digit.classList.add("flip");
      });
    } else {
      box.replaceChildren(el("p", "", t < lastEnd ? "Today is the day! 💕" : "Happily ever after 💕"));
    }

    // The current item is the latest one that has started
    const current = t < lastEnd ? rows.filter((r) => r.start <= t).pop() : undefined;
    rows.forEach((r) => {
      const isNow = r === current;
      r.row.classList.toggle("now", isNow);
      r.row.classList.toggle("done", r.start <= t && !isNow);
      const badge = r.time.parentNode.querySelector(".badge");
      if (isNow && !badge) r.time.after(el("span", "badge", "Now"));
      if (!isNow && badge) badge.remove();
    });
  };
  tick();
  setInterval(tick, 1000);

  /* ---------- Flowers ---------- */
  const sprig = (svg) => {
    const ns = "http://www.w3.org/2000/svg";
    const add = (tag, attrs) => {
      const node = document.createElementNS(ns, tag);
      Object.entries(attrs).forEach(([k, v]) => node.setAttribute(k, v));
      svg.append(node);
    };
    let i = 0;
    const leaf = (x, y, angle, size) =>
      add("path", {
        d: `M0 0Q${size / 2} ${-size / 2.6} ${size} 0Q${size / 2} ${size / 2.6} 0 0`,
        transform: `translate(${x} ${y}) rotate(${angle})`,
        fill: i++ % 2 ? "#c9a45c" : "#8fa87c", opacity: ".85",
      });
    const flower = (x, y, r, colour) => {
      for (let i = 0; i < 5; i++) {
        add("ellipse", {
          cx: x, cy: y - r * 0.62, rx: r * 0.48, ry: r * 0.65,
          transform: `rotate(${i * 72} ${x} ${y})`, fill: colour, opacity: ".85",
        });
      }
      add("circle", { cx: x, cy: y, r: r * 0.28, fill: "#c9a45c" });
    };

    add("path", { d: "M4 180Q10 40 180 8M20 100Q60 70 78 80M90 30Q110 55 135 58", fill: "none", stroke: "#c9a45c", "stroke-width": "1.5" });
    [[8, 150, 40], [7, 140, 150], [14, 112, -10], [30, 70, 100], [42, 56, -25], [70, 36, 75],
     [105, 22, -45], [118, 19, 45], [150, 12, 25], [176, 8, -10], [75, 79, 30], [58, 74, -70],
     [135, 58, 15], [112, 52, 95]].forEach(([x, y, a]) => leaf(x, y, a, 24));
    flower(38, 38, 24, "#f8f4ea");
    flower(76, 22, 14, "#ecd9a8");
    flower(18, 76, 16, "#ecd9a8");
    flower(10, 182, 7, "#f8f4ea");
    flower(184, 8, 8, "#ecd9a8");
    flower(80, 82, 9, "#f8f4ea");
  };
  document.querySelectorAll(".sprig").forEach(sprig);

  /* ---------- Hero photo ---------- */
  $("#heroPhoto").src = W.heroPhoto;

  // Names always fit on one line, however long they are
  const title = $("#names");
  const fitNames = () => {
    title.style.fontSize = "100px";
    const room = Math.min(title.parentNode.clientWidth * 0.94, 1000);
    const size = Math.min((100 * room) / title.scrollWidth, innerHeight * 0.17, 170);
    title.style.fontSize = `${size}px`;
  };
  fitNames();
  document.fonts.ready.then(fitNames);
  addEventListener("resize", fitNames);

  /* ---------- Love story + collage ---------- */
  W.story.forEach((chapter, i) => {
    const card = el("article", "chapter");
    card.dataset.anim = ["left", "up", "right"][i % 3];
    card.style.setProperty("--d", `${(i % 3) * 0.12}s`);
    card.append(el("b", "", ["I", "II", "III", "IV", "V"][i]), el("small", "", chapter.when), el("h3", "script", chapter.title), el("p", "", chapter.text));
    $("#story").append(card);
  });

  const speeds = [0.07, -0.05, 0.11, -0.08];
  W.collage.forEach((photo, i) => {
    const shot = el("div", "shot"); // tilt lives here, motion on the layers inside
    const drift = el("div");
    drift.dataset.speed = speeds[i % speeds.length];
    const figure = el("figure");
    figure.dataset.anim = "up";
    figure.style.setProperty("--d", `${i * 0.12}s`);
    const img = el("img");
    img.src = photo.src;
    img.alt = photo.caption;
    figure.append(img, el("figcaption", "", photo.caption));
    drift.append(figure);
    shot.append(drift);
    $("#collage").append(shot);
  });

  const words = W.welcome.split(" ").map((word) => el("span", "", `${word} `));
  $("#welcome").append(...words);

  /* ---------- Card game ---------- */
  let dare = Math.floor(Math.random() * W.dares.length);
  $("#deck").addEventListener("click", () => {
    const face = $("#face");
    face.classList.remove("turn");
    void face.offsetWidth;
    face.classList.add("turn");
    const next = W.dares[dare++ % W.dares.length];
    setTimeout(() => (face.textContent = next), still ? 0 : 250); // swap while edge-on
  });

  /* ---------- Pages that slide over one another ---------- */
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const clamp = (n) => Math.min(1, Math.max(0, n));
  const pages = [...document.querySelectorAll(".page")];
  const cue = $(".scroll-cue");
  let starts = [];
  let heights = [];
  let screen = innerHeight;
  let length = 1;

  const dots = pages.map((page, i) => {
    page.style.zIndex = i + 1;
    const dot = el("button");
    dot.type = "button";
    dot.append(el("span", "", page.dataset.label), el("i"));
    dot.addEventListener("click", () => scrollTo(0, starts[i]));
    $("#dots").append(dot);
    return dot;
  });

  // A page taller than the screen scrolls through fully before it sticks
  const dwellOf = (i) => Number(pages[i].dataset.dwell || 0) * screen;
  const layout = () => {
    screen = innerHeight;
    heights = pages.map((page) => page.offsetHeight);
    let y = 0;
    starts = pages.map((page, i) => {
      const start = y;
      page.style.top = `${Math.min(0, screen - heights[i])}px`;
      page.style.marginBottom = `${dwellOf(i)}px`;
      page.style.transformOrigin = `50% ${Math.max(0, heights[i] - screen) + screen / 2}px`;
      y += heights[i] + dwellOf(i);
      return start;
    });
    length = Math.max(1, y - screen);
  };

  // 0 → 1 while a page arrives and stays on screen
  const travel = (page, lead) => {
    const i = pages.indexOf(page);
    const from = starts[i] - screen * lead;
    const to = starts[i] + Math.max(0, heights[i] - screen) + dwellOf(i) * 0.8;
    return clamp((scrollY - from) / (to - from));
  };

  /* ---------- Everything that moves as you scroll ---------- */
  let queued = false;
  const drifters = [...document.querySelectorAll("[data-speed]")];
  const timelines = [...document.querySelectorAll(".timeline")];
  const roads = [...document.querySelectorAll(".road")];
  const sprigs = [...document.querySelectorAll(".sprig")];
  const onScroll = () => {
    queued = false;
    $("#progress").style.transform = `scaleX(${clamp(scrollY / length)})`;

    let current = 0;
    pages.forEach((page, i) => {
      // how far the following page has slid over this one
      const top = i + 1 < pages.length ? starts[i + 1] - scrollY : screen;
      const covered = Math.round(clamp((screen - top) / screen) * 500) / 500;
      if (top < screen * 0.5) current = i + 1;
      if (page.covered === covered) return;
      page.covered = covered;
      page.style.visibility = covered === 1 ? "hidden" : "";
      page.style.transform = still || !covered ? "" : `scale(${1 - covered * 0.07})`;
      page.style.filter = still || !covered ? "" : `brightness(${1 - covered * 0.5})`;
    });
    dots.forEach((dot, i) => dot.setAttribute("aria-current", String(i === current)));
    $("#dots").classList.toggle("on-dark", pages[current].matches(".hero, .story, .duo, .closing, .part.evening"));

    timelines.forEach((list) => list.style.setProperty("--p", travel(list.closest(".page"), 0.4).toFixed(3)));
    if (still) return;

    // the car drives as you scroll
    roads.forEach((road) => road.style.setProperty("--p", travel(road, 0.4).toFixed(3)));

    // the welcome words light up one by one
    const lit = travel($(".welcome"), 0.6) * words.length;
    words.forEach((word, i) => (word.style.opacity = i < lit ? 1 : 0.15));

    // photos float at different speeds
    drifters.forEach((node) => {
      const off = (0.5 - travel($(".moments"), 1)) * 500;
      node.style.translate = innerWidth >= 820 ? `0 ${(off * node.dataset.speed).toFixed(1)}px` : "";
    });

    // the flowers part as the next page comes up
    const gone = clamp(scrollY / screen);
    cue.style.opacity = clamp(1 - gone * 8);
    sprigs.forEach((sprig) => {
      const x = sprig.matches(".tl, .bl") ? -1 : 1;
      const y = sprig.matches(".tl, .tr") ? -1 : 1;
      sprig.style.translate = `${x * gone * 120}px ${y * gone * 90}px`;
    });
  };
  const schedule = () => {
    if (!queued) requestAnimationFrame(onScroll);
    queued = true;
  };
  const relayout = () => {
    layout();
    schedule();
  };
  addEventListener("scroll", schedule, { passive: true });
  addEventListener("resize", relayout);
  const sizes = new ResizeObserver(relayout);
  pages.forEach((page) => sizes.observe(page));
  layout();
  onScroll();

  cue.addEventListener("click", (event) => {
    event.preventDefault();
    scrollTo(0, starts[pages.indexOf($(".part"))]);
  });

  // keyboard users: bring a covered page back when something in it gets focus
  $("#main").addEventListener("focusin", (event) => {
    const i = pages.findIndex((page) => page.contains(event.target));
    if (pages[i]?.covered > 0.5) scrollTo(0, starts[i]);
  });

  /* ---------- Reveal on scroll ---------- */
  const watcher = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("in");
      watcher.unobserve(entry.target);
    });
  }, { rootMargin: "0px 0px -2% 0px" });
  document.querySelectorAll("[data-anim]").forEach((node) => watcher.observe(node));

  /* ---------- Envelope + petals ---------- */
  const petals = () => {
    for (let i = 0; i < 12; i++) {
      const petal = el("i", "petal");
      petal.style.left = `${Math.random() * 100}%`;
      petal.style.scale = String(0.6 + Math.random() * 0.7);
      petal.style.setProperty("--drift", `${Math.random() * 160 - 80}px`);
      petal.style.animationDuration = `${9 + Math.random() * 10}s`;
      petal.style.animationDelay = `${Math.random() * 10}s`;
      $("#petals").append(petal);
    }
  };

  const confetti = () => {
    const colours = [...W.dressCode.colours.map((c) => c.hex), "#ffffff"];
    for (let i = 0; i < 70; i++) {
      const bit = el("i", "confetti");
      bit.style.background = colours[i % colours.length];
      bit.style.setProperty("--x", `${Math.random() * 110 - 55}vw`);
      bit.style.setProperty("--y", `${Math.random() * -55 - 5}vh`);
      bit.style.setProperty("--r", `${Math.random() * 900 - 450}deg`);
      bit.style.animationDelay = `${Math.random() * 0.2}s`;
      $("#petals").append(bit);
      setTimeout(() => bit.remove(), 3200);
    }
  };

  const cover = $("#cover");
  const main = $("#main");
  main.inert = true;
  history.scrollRestoration = "manual";
  scrollTo(0, 0);
  document.body.style.overflow = "hidden";

  $("#open").addEventListener("click", () => {
    cover.classList.add("opening");
    setTimeout(() => {
      cover.classList.add("gone");
      main.inert = false;
      document.body.style.overflow = "";
      document.body.classList.add("opened");
      relayout();
      confetti();
      petals();
    }, still ? 0 : 1600);
  }, { once: true });

  /* ---------- Send love ---------- */
  $("#love").addEventListener("click", (event) => {
    const box = event.currentTarget.getBoundingClientRect();
    for (let i = 0; i < 14; i++) {
      const heart = el("span", "burst", "♥");
      heart.style.left = `${box.left + box.width / 2}px`;
      heart.style.top = `${box.top}px`;
      heart.style.fontSize = `${14 + Math.random() * 22}px`;
      heart.style.setProperty("--x", `${Math.random() * 220 - 110}px`);
      heart.style.setProperty("--y", `${-60 - Math.random() * 200}px`);
      document.body.append(heart);
      setTimeout(() => heart.remove(), 1500);
    }
  });

  /* ---------- Calendar ---------- */
  $("#calendar").addEventListener("click", () => {
    const stamp = (ms) => new Date(ms).toISOString().replace(/[-:]|\.\d{3}/g, "");
    const place = `${W.parts[0].venue}, ${W.parts[0].address}`.replace(/([,;\\])/g, "\\$1");
    const ics = [
      "BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//wedding//EN", "BEGIN:VEVENT",
      `UID:${W.date}@wedding`, `DTSTAMP:${stamp(Date.now())}`,
      `DTSTART:${stamp(firstStart)}`, `DTEND:${stamp(lastEnd)}`,
      `SUMMARY:${names}'s Wedding`, `LOCATION:${place}`,
      "END:VEVENT", "END:VCALENDAR",
    ].join("\r\n");
    const link = el("a");
    link.href = URL.createObjectURL(new Blob([ics], { type: "text/calendar" }));
    link.download = "wedding.ics";
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 1000);
  });
})();
