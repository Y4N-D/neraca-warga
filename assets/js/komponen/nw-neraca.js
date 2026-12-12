/* Neraca Warga · komponen/nw-neraca.js · Nara sebagai neraca permainan, hiasan (docs/spek/NW-06.md S4.2; IM-04, IM-05) */

import "./nw-nara.js";
import { TEKS } from "../inti/teks.js";

class NwNeraca extends HTMLElement {
  #nara = null;
  #deret = {};

  connectedCallback() {
    if (this.#nara) return;
    this.setAttribute("aria-hidden", "true");
    this.#nara = document.createElement("nw-nara");
    this.#nara.className = "hk-nara";
    this.#nara.setAttribute("pose", "bertanya");
    const piring = document.createElement("div");
    piring.className = "hk-piring";
    for (const sisi of ["kewajiban", "hak"]) {
      const p = document.createElement("p");
      p.className = `hk-sisi hk-sisi-${sisi}`;
      const deret = document.createElement("span");
      deret.className = "hk-token-deret";
      p.append(TEKS[sisi], " ", deret);
      piring.append(p);
      this.#deret[sisi] = deret;
    }
    this.append(this.#nara, piring);
  }

  /** @param {"hak"|"kewajiban"|"datar"} arah */
  miring(arah) {
    if (!this.#nara) return;
    if (arah === "datar") {
      this.#nara.pose = "seimbang";
      this.#nara.gerak?.("seimbang");
      return;
    }
    this.#nara.pose = "miring";
    this.#nara.gerak?.(arah);
  }

  /** @param {"hak"|"kewajiban"} sisi */
  tambahToken(sisi) {
    const t = document.createElement("span");
    t.className = "hk-token";
    this.#deret[sisi]?.append(t);
  }

  seimbangkan() {
    this.miring("datar");
  }

  kosongkan() {
    for (const d of Object.values(this.#deret)) d.replaceChildren();
    if (this.#nara) this.#nara.pose = "bertanya";
  }
}

if (!customElements.get("nw-neraca")) customElements.define("nw-neraca", NwNeraca);
