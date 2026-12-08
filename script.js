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
})();
