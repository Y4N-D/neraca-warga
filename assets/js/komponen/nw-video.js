/* Neraca Warga · komponen/nw-video.js · fasad video; tidak ada permintaan ke luar sebelum diketuk (docs/spek/NW-06.md S4.7; IM-08) */

class NwVideo extends HTMLElement {
  #pengendali = null;

  connectedCallback() {
    if (this.#pengendali) return;
    this.#pengendali = new AbortController();
    const { signal } = this.#pengendali;
    this.querySelector(".video-sampul")?.addEventListener("click", () => this.#putar(), { signal });
    addEventListener("online", () => this.#perbarui(), { signal });
    addEventListener("offline", () => this.#perbarui(), { signal });
    this.#perbarui();
  }

  disconnectedCallback() {
    this.#pengendali?.abort();
    this.#pengendali = null;
  }

  #perbarui() {
    const tombol = this.querySelector(".video-sampul");
    const luring = this.querySelector(".video-luring");
    if (!tombol || !luring) return;
    const putus = navigator.onLine === false;
    tombol.hidden = putus;
    luring.hidden = !putus;
  }

  #putar() {
    const id = this.getAttribute("id-video");
    if (!id) return;
    if (navigator.onLine === false) {
      this.#perbarui();
      return;
    }
    const f = document.createElement("iframe");
    f.className = "video-bingkai";
    f.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}?autoplay=1&rel=0`;
    f.title = this.getAttribute("judul") ?? "";
    f.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
    f.allowFullscreen = true;
    f.referrerPolicy = "strict-origin-when-cross-origin";
    this.querySelector(".video-sampul")?.replaceWith(f);
    f.focus();
  }
}

if (!customElements.get("nw-video")) customElements.define("nw-video", NwVideo);
