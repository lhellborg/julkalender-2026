(function () {
  "use strict";

  const AR = KALENDER.ar;

  // Luckornas placering på kalendern (blandad ordning, som en riktig julkalender)
  const ORDNING = [7, 18, 2, 13, 22, 9, 15, 4, 20, 11, 1, 16, 24, 6, 19, 10, 3, 14, 21, 8, 12, 23, 5, 17];

  // ---------- Datum (alltid svensk tid) ----------
  // Testläge: lägg till ?datum=2026-12-10 i adressen för att låtsas att det är ett annat datum.
  const params = new URLSearchParams(location.search);
  const testDatum = params.get("datum");
  const testlage = /^\d{4}-\d{2}-\d{2}$/.test(testDatum || "");

  function idagISverige() {
    if (testlage) return testDatum;
    // sv-SE ger formatet ÅÅÅÅ-MM-DD
    return new Intl.DateTimeFormat("sv-SE", { timeZone: "Europe/Stockholm" }).format(new Date());
  }

  function kanOppnas(dag) {
    const luckansDatum = `${AR}-12-${String(dag).padStart(2, "0")}`;
    return idagISverige() >= luckansDatum;
  }

  function dagensDag() {
    const [a, m, d] = idagISverige().split("-").map(Number);
    return a === AR && m === 12 && d <= 24 ? d : null;
  }

  // ---------- Sparade öppnade luckor ----------
  const NYCKEL = `julkalender-${AR}` + (testlage ? "-test" : "");

  function lasOppnade() {
    try {
      return new Set(JSON.parse(localStorage.getItem(NYCKEL) || "[]"));
    } catch (e) {
      return new Set();
    }
  }
  const oppnade = lasOppnade();

  function sparaOppnade() {
    try {
      localStorage.setItem(NYCKEL, JSON.stringify([...oppnade]));
    } catch (e) { /* t.ex. privat läge – då stängs luckorna igen vid omladdning */ }
  }

  // ---------- Hjälpfunktioner ----------
  function el(tagg, klass, text) {
    const e = document.createElement(tagg);
    if (klass) e.className = klass;
    if (text != null) e.textContent = text;
    return e;
  }

  function platshallare(text) {
    const div = el("div", "bild-platshallare");
    div.append(el("span", null, "🎅"), el("div", null, text));
    return div;
  }

  // ---------- Bygg kalendern ----------
  const kalender = document.getElementById("kalender");
  document.getElementById("titel").textContent = KALENDER.titel;
  document.getElementById("undertitel").textContent = KALENDER.undertitel;
  document.title = `${KALENDER.titel} – ${KALENDER.undertitel}`;

  const idag = dagensDag();
  const status = document.getElementById("status");
  const idagStr = idagISverige();
  if (idagStr < `${AR}-12-01`) {
    status.textContent = "Första luckan öppnas den 1 december. Snart så!";
  } else if (idag) {
    status.textContent = oppnade.has(idag)
      ? `Dagens lucka är öppnad. Ny lucka i morgon!`
      : `Idag får ni öppna lucka ${idag}!`;
  } else {
    status.textContent = "God jul och gott nytt år! ❤️";
  }

  if (testlage) {
    document.body.append(el("div", "testlage", `Testläge: ${testDatum}`));
  }

  function byggBakom(dag) {
    const data = LUCKOR[dag];
    const bakom = el("div", "bakom");
    if (!data) return bakom;
    if (data.bild) {
      const img = new Image();
      img.alt = "";
      img.loading = "lazy";
      img.src = data.bild;
      img.onerror = () => img.replaceWith(el("span", "platshallare", "📷"));
      bakom.append(img);
      // Liten symbol så att man ser vilka luckor som har en inbjudan
      if (data.typ === "inbjudan") bakom.append(el("span", "marke", data.ikon || "💌"));
    } else {
      bakom.append(el("span", "ikon", data.ikon || "💌"));
    }
    return bakom;
  }

  ORDNING.forEach((dag) => {
    const knapp = el("button", "lucka");
    knapp.type = "button";
    knapp.dataset.dag = dag;
    knapp.setAttribute("aria-label", `Lucka ${dag}`);

    const dorr = el("div", "dorr");
    const fram = el("div", "dorr-fram");
    fram.append(el("span", "nummer", String(dag)));
    dorr.append(fram, el("div", "dorr-bak"));

    knapp.append(dorr);

    if (oppnade.has(dag)) {
      knapp.classList.add("oppen");
      knapp.prepend(byggBakom(dag));
    }
    if (!kanOppnas(dag)) knapp.classList.add("last");
    if (dag === idag && !oppnade.has(dag)) knapp.classList.add("dagens");

    knapp.addEventListener("click", () => klickaLucka(knapp, dag));
    kalender.append(knapp);
  });

  // ---------- Klick ----------
  function klickaLucka(knapp, dag) {
    if (oppnade.has(dag)) {
      visa(dag);
      return;
    }
    if (!kanOppnas(dag)) {
      knapp.classList.remove("skaka");
      void knapp.offsetWidth; // starta om animationen
      knapp.classList.add("skaka");
      meddela(KALENDER.forTidigt.replace("{dag}", dag));
      return;
    }
    oppnade.add(dag);
    sparaOppnade();
    knapp.prepend(byggBakom(dag));
    knapp.classList.remove("dagens");
    requestAnimationFrame(() => knapp.classList.add("oppen"));
    if (dag === idag) status.textContent = "Dagens lucka är öppnad. Ny lucka i morgon!";
    setTimeout(() => visa(dag), 850);
  }

  // ---------- Meddelande ----------
  const meddelande = document.getElementById("meddelande");
  let meddelandeTimer;
  function meddela(text) {
    meddelande.textContent = text;
    meddelande.classList.add("syns");
    clearTimeout(meddelandeTimer);
    meddelandeTimer = setTimeout(() => meddelande.classList.remove("syns"), 3000);
  }

  // ---------- Visa innehåll ----------
  const dialog = document.getElementById("visning");
  const innehall = document.getElementById("visning-innehall");
  document.getElementById("stang").addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", (e) => { if (e.target === dialog) dialog.close(); });

  function visa(dag) {
    const data = LUCKOR[dag];
    innehall.replaceChildren();
    if (!data) {
      innehall.append(el("div", "innehall", `Lucka ${dag} är tom.`));
    } else if (data.typ === "bild") {
      const img = new Image();
      img.alt = data.rubrik || `Bild för lucka ${dag}`;
      img.src = data.bild;
      img.onerror = () => img.replaceWith(platshallare("Här kommer en bild på familjen"));
      const text = el("div", "innehall");
      text.append(el("p", "dag", `${dag} december`));
      if (data.rubrik) text.append(el("h2", null, data.rubrik));
      if (data.text) text.append(el("p", null, data.text));
      innehall.append(img, text);
    } else {
      const kort = el("div", "inbjudan");
      kort.append(
        el("div", "stor-ikon", data.ikon || "💌"),
        el("div", "etikett", "Inbjudan"),
        el("h2", null, data.rubrik || "Inbjudan"),
      );
      if (data.text) kort.append(el("p", null, data.text));
      if (data.nar || data.var) {
        const det = el("div", "detaljer");
        if (data.nar) det.append(el("div", null, `🗓️  ${data.nar}`));
        if (data.var) det.append(el("div", null, `📍  ${data.var}`));
        kort.append(det);
      }
      if (data.bild) {
        const img = new Image();
        img.alt = `Bild för lucka ${dag}`;
        img.src = data.bild;
        img.onerror = () => img.remove();
        innehall.append(img);
      }
      innehall.append(kort);
    }
    dialog.showModal();
  }

  // ---------- Snö ----------
  const canvas = document.getElementById("sno");
  const ctx = canvas.getContext("2d");
  const reducera = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let flingor = [];

  function storlek() {
    canvas.width = innerWidth * devicePixelRatio;
    canvas.height = innerHeight * devicePixelRatio;
    const antal = Math.min(120, Math.floor(innerWidth / 10));
    flingor = Array.from({ length: antal }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: (Math.random() * 2.2 + 0.8) * devicePixelRatio,
      v: (Math.random() * 0.6 + 0.3) * devicePixelRatio,
      s: Math.random() * Math.PI * 2,
    }));
  }

  function rita() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "rgba(255,255,255,0.8)";
    for (const f of flingor) {
      f.y += f.v;
      f.s += 0.01;
      f.x += Math.sin(f.s) * 0.4;
      if (f.y > canvas.height) { f.y = -5; f.x = Math.random() * canvas.width; }
      ctx.beginPath();
      ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
      ctx.fill();
    }
    if (!reducera) requestAnimationFrame(rita);
  }

  addEventListener("resize", storlek);
  storlek();
  rita();
})();
