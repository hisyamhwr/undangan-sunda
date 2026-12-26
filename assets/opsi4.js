/* Option 4 · living plants: vines and bouquets grow from both sides of every
   section and keep swaying; petals and butterflies drift over the whole page. */
(function () {
  "use strict";
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const V = "assets/img/vb/";
  // file, width in % of the column, how much of it shows past the edge
  const TANAMAN = [["sulur-3", 34, .74], ["sulur-1", 25, .8], ["buket-anggrek", 46, .56], ["sulur-4", 40, .58], ["sulur-2", 33, .74], ["buket", 46, .54]];

  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) e.target.classList.add("in"); e.target.classList.toggle("diam", !e.isIntersecting); }), { rootMargin: "0px 0px -6% 0px" });

  function tanam() {
    $$(".tanaman").forEach((n) => n.remove());
    const lebar = document.querySelector(".lambar").offsetWidth;
    let n = 0;
    $$(".bagian").forEach((sec) => {
      const h = sec.offsetHeight; if (!h) return;
      const kartu = !!sec.querySelector(".kartu, .kartu-acara");       // cards: plants stay slimmer
      const awal = lebar * .52, akhir = h - lebar * .62, jarak = lebar * (kartu ? .62 : .5);
      const tipis = kartu ? .72 : /salam|penutup/.test(sec.id + sec.className) ? .55 : 1;   // long lines of text need room
      ["kiri", "kanan"].forEach((sisi, s) => {
        for (let y = awal + s * jarak * .5; y < akhir; y += jarak) {
          const [f, w, tampak] = TANAMAN[(n * 5 + s * 2 + 1) % TANAMAN.length]; n++;
          const b = document.createElement("span"), img = new Image();
          b.className = `tanaman tanaman--${sisi}` + (kartu ? " tanaman--kartu" : ""); b.setAttribute("aria-hidden", "true");
          b.style.top = Math.round(y) + "px"; b.style.width = (kartu ? w * .82 : w) + "%";
          b.style.setProperty("--luar", -(100 - tampak * tipis * 100) + "%");
          img.alt = ""; img.decoding = "async"; img.src = V + f + ".webp";
          img.style.setProperty("--lama", (4.2 + (n * 7 % 5) * .55) + "s"); img.style.setProperty("--mulai", -(n * 1.3 % 5) + "s");
          b.appendChild(img); sec.appendChild(b); io.observe(b);
        }
      });
    });
  }

  function terbang() {
    if (reduce) return;
    const box = document.createElement("div"); box.className = "udara"; box.setAttribute("aria-hidden", "true");
    for (let i = 0; i < 16; i++) {
      const k = document.createElement("i"); k.className = "kelopak kelopak--" + (i % 3);
      k.style.left = (i * 37 % 97) + "%"; k.style.animationDuration = (9 + i * 5 % 8) + "s"; k.style.animationDelay = -(i * 1.7) + "s";
      box.appendChild(k);
    }
    for (let i = 1; i < 3; i++) {
      const k = document.createElement("span"); k.className = "kupu kupu--" + i;
      const img = new Image(); img.alt = ""; img.src = V + "kupu.webp"; k.appendChild(img); box.appendChild(k);
    }
    document.querySelector(".lambar").appendChild(box);
  }
  terbang();

  const buka = document.getElementById("bukaUndangan");
  buka.addEventListener("click", () => { tanam(); setTimeout(() => document.body.classList.add("hidup"), 1200); }, { once: true });
  let w0 = innerWidth, t;
  addEventListener("resize", () => { if (innerWidth === w0 || !document.body.classList.contains("dibuka")) return; w0 = innerWidth; clearTimeout(t); t = setTimeout(tanam, 250); });
  document.getElementById("bukaHadiah").addEventListener("click", () => setTimeout(tanam, 60));

  // "reduce motion" phones: opsi3.js shows everything at once; keep a soft fade instead
  if (reduce) $$(".reveal").forEach((e) => { e.classList.remove("in"); io.observe(e); });
})();
