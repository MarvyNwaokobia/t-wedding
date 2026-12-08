(() => {
  const $ = (sel) => document.querySelector(sel);
  let code = sessionStorage.getItem("passcode") || "";

  const call = (path, options = {}) =>
    fetch(path, { ...options, headers: { "x-passcode": code, "content-type": "application/json" } });

  const draw = (grid, photos, actions) => {
    grid.replaceChildren(...photos.map((photo) => {
      const figure = document.createElement("figure");
      const img = document.createElement("img");
      img.src = photo.url;
      img.alt = "Guest picture";
      const caption = document.createElement("figcaption");
      const who = document.createElement("span");
      who.textContent = photo.name || "No name";
      caption.append(who, ...actions.map(([label, action, style]) => {
        const button = document.createElement("button");
        button.type = "button";
        button.className = style;
        button.textContent = label;
        button.addEventListener("click", async () => {
          button.disabled = true;
          await call("/api/photos", { method: "PATCH", body: JSON.stringify({ id: photo.id, action }) });
          load();
        });
        return button;
      }));
      figure.append(img, caption);
      return figure;
    }));
    if (!photos.length) grid.textContent = "Nothing here yet.";
  };

  const load = async () => {
    const waiting = await call("/api/photos?pending=1");
    if (!waiting.ok) {
      $("#message").textContent = waiting.status === 401 ? "That passcode isn't right." : "Couldn't load pictures.";
      return;
    }
    sessionStorage.setItem("passcode", code);
    $("#message").textContent = "";
    $("#login").hidden = true;
    $("#panel").hidden = false;
    draw($("#pending"), (await waiting.json()).photos, [["Approve", "approve", "yes"], ["Delete", "reject", "no"]]);
    draw($("#approved"), (await (await call("/api/photos")).json()).photos, [["Take down", "remove", "no"]]);
  };

  $("#login").addEventListener("submit", (event) => {
    event.preventDefault();
    code = $("#code").value.trim();
    load();
  });
  $("#refresh").addEventListener("click", load);
  if (code) load();
})();
