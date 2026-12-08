// Guests share pictures; approved ones show up in the album
(() => {
  const input = document.querySelector("#pick");
  const status = document.querySelector("#status");
  const album = document.querySelector("#album");
  const viewer = document.querySelector("#viewer");

  // Shrink on the phone before sending. This also removes location data from the photo.
  const shrink = async (file) => {
    const picture = await createImageBitmap(file, { imageOrientation: "from-image" });
    const scale = Math.min(1, 1600 / Math.max(picture.width, picture.height));
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(picture.width * scale);
    canvas.height = Math.round(picture.height * scale);
    canvas.getContext("2d").drawImage(picture, 0, 0, canvas.width, canvas.height);
    return new Promise((done, fail) => canvas.toBlob((blob) => (blob ? done(blob) : fail()), "image/jpeg", 0.82));
  };

  input.addEventListener("change", async () => {
    const files = [...input.files].slice(0, 10);
    if (!files.length) return;
    const name = encodeURIComponent(document.querySelector("#guest").value);
    input.disabled = true;
    let sent = 0;
    let problem = "";
    for (const [i, file] of files.entries()) {
      status.textContent = `Sending ${i + 1} of ${files.length}…`;
      try {
        const response = await fetch(`/api/photos?name=${name}`, { method: "POST", headers: { "content-type": "image/jpeg" }, body: await shrink(file) });
        if (response.ok) sent++;
        else problem = (await response.json().catch(() => ({}))).error || "Uploading isn't available right now";
      } catch {
        problem = "One picture couldn't be sent. Please try again";
      }
    }
    const done = sent ? `Thank you! ${sent} picture${sent > 1 ? "s" : ""} sent. The couple will add ${sent > 1 ? "them" : "it"} soon ♡` : "";
    status.textContent = [done, problem].filter(Boolean).join(" · ");
    input.value = "";
    input.disabled = false;
  });

  const load = async () => {
    const response = await fetch("/api/photos").catch(() => null);
    if (!response?.ok) return;
    const { photos } = await response.json();
    album.replaceChildren(...photos.map((photo) => {
      const button = document.createElement("button");
      button.type = "button";
      const img = document.createElement("img");
      img.src = photo.url;
      img.alt = photo.name ? `Picture from ${photo.name}` : "Picture from a guest";
      img.loading = "lazy";
      button.append(img);
      button.addEventListener("click", () => {
        viewer.querySelector("img").src = photo.url;
        viewer.querySelector("img").alt = img.alt;
        viewer.querySelector("p").textContent = photo.name ? `from ${photo.name}` : "";
        viewer.showModal();
      });
      return button;
    }));
    album.hidden = !photos.length;
  };
  viewer.addEventListener("click", () => viewer.close());
  load();
  document.addEventListener("visibilitychange", () => !document.hidden && load());
  setInterval(() => !document.hidden && load(), 60000);
})();
