(() => {
  const cfg = window.BARBER_CONFIG || {};
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const make = (tag, props = {}, kids = []) => {
    const e = document.createElement(tag);
    Object.entries(props).forEach(([k, v]) => k === "text" ? e.textContent = v : e.setAttribute(k, v));
    kids.forEach(k => e.append(k));
    return e;
  };
  const name = cfg.businessName || "Barbershop";
  const waNumber = String(cfg.whatsapp || "").replace(/\D/g, "");
  const waReady = waNumber.length > 8 && waNumber !== "390000000000";
  const waLink = text => `https://wa.me/${waNumber}?text=${encodeURIComponent(text)}`;

  // Tema
  if (cfg.accentColor) document.documentElement.style.setProperty("--accent", cfg.accentColor), document.documentElement.style.setProperty("--accent-2", cfg.accentColor), document.documentElement.style.setProperty("--accent-dark", cfg.accentColor);

  // SEO
  document.title = `${name} ${cfg.tagline || "Barbershop"}${cfg.city ? " " + cfg.city : ""} | Taglio, barba e stile`;
  $('meta[name="description"]').setAttribute("content", cfg.seoDescription || "");
  const ld = {
    "@context": "https://schema.org",
    "@type": "BarberShop",
    name: `${name} ${cfg.tagline || ""}`.trim(),
    description: cfg.seoDescription,
    image: cfg.heroImage,
    ...(cfg.phone ? { telephone: cfg.phone } : {}),
    ...(cfg.email ? { email: cfg.email } : {}),
    ...(cfg.address || cfg.city ? { address: {
      "@type": "PostalAddress",
      ...(cfg.address ? { streetAddress: cfg.address } : {}),
      ...(cfg.city ? { addressLocality: cfg.city } : {}),
      addressCountry: "IT"
    } } : {}),
    ...(cfg.instagram || cfg.facebook ? { sameAs: [cfg.instagram, cfg.facebook].filter(Boolean) } : {})
  };
  $("#ld-json").textContent = JSON.stringify(ld);

  // Testi
  $$("[data-business-name]").forEach(e => e.textContent = name);
  $$("[data-tagline]").forEach(e => e.textContent = (cfg.tagline || "").toUpperCase());
  $$("[data-initial]").forEach(e => e.textContent = name.trim().charAt(0).toUpperCase());
  $$("[data-address]").forEach(e => { e.textContent = cfg.address || ""; if (!cfg.address) e.closest("div")?.classList.add("hidden"); });
  $$("[data-phone]").forEach(e => { e.textContent = cfg.phone || ""; if (cfg.phone) e.href = "tel:" + cfg.phone.replace(/\s/g, ""); });
  $$("[data-email]").forEach(e => { e.textContent = cfg.email || ""; if (cfg.email) e.href = "mailto:" + cfg.email; else e.closest("p")?.classList.add("hidden"); });
  $$('[data-phone]').forEach(e => { if (!cfg.phone) e.closest("p")?.classList.add("hidden"); });
  $$("[data-hero-text]").forEach(e => e.textContent = cfg.heroText || "");
  $$("[data-founded]").forEach(e => {
    e.replaceChildren();
    if (cfg.founded) e.append(document.createTextNode(`EST. ${cfg.founded}`), make("br"), make("b", { text: "GOOD STYLE" }));
    else e.append(make("b", { text: "GOOD STYLE" }));
  });
  $$("[data-vat]").forEach(e => e.textContent = cfg.vatNumber || "");
  $("[data-hours]").replaceChildren(...(cfg.hours || []).flatMap((h, i) => i ? [make("br"), document.createTextNode(h)] : [document.createTextNode(h)]));
  $("[data-about]").replaceChildren(...(cfg.aboutText || []).map(t => make("p", { text: t })));
  $(".hero-bg").style.backgroundImage = `url('${cfg.heroImage}')`;
  $("#about-img").src = cfg.aboutImage || "";
  $("#year").textContent = new Date().getFullYear();

  // Social
  [["instagram", "Instagram"], ["facebook", "Facebook"]].forEach(([k]) => {
    const a = $(`[data-${k}-link]`);
    if (!a) return;
    cfg[k] ? (a.href = cfg[k], a.target = "_blank", a.rel = "noopener") : a.parentElement.classList.add("hidden");
  });
  if (!cfg.instagram && !cfg.facebook) $("#social-block").classList.add("hidden");

  // Servizi
  const grid = $("#service-grid");
  (cfg.services || []).forEach((s, i) => {
    const img = make("img", { src: s.image || "", alt: `Servizio: ${s.name}`, loading: "lazy" });
    grid.append(make("article", { class: "service-card reveal" }, [
      make("div", { class: "service-img" }, [img, make("span", { text: String(i + 1).padStart(2, "0") })]),
      make("div", { class: "service-body" }, [
        make("div", { class: "service-title" }, [make("h3", { text: s.name }), make("b", { text: s.price })]),
        make("p", { text: s.description }),
        make("small", { text: `${(s.duration || "").toUpperCase()} · SU PRENOTAZIONE` })
      ])
    ]));
  });
  const select = $("#service-choice");
  [...(cfg.services || []).map(s => s.name), "Vorrei un consiglio"].forEach(n => select.append(make("option", { text: n })));

  // Gallery
  if (cfg.gallery && cfg.gallery.length) {
    cfg.gallery.forEach((src, i) => $("#gallery-grid").append(make("img", { src, alt: `${name} - foto ${i + 1}`, loading: "lazy" })));
  } else { $("#gallery").classList.add("hidden"); $$('a[href="#gallery"]').forEach(a => a.classList.add("hidden")); }

  // Recensioni
  if (cfg.reviews && cfg.reviews.length) {
    cfg.reviews.forEach(r => $("#review-grid").append(make("article", { class: "review reveal" }, [
      make("div", { class: "stars", text: "★".repeat(Math.min(5, Math.max(1, Number(r.stars) || 5))), "aria-label": `${Math.min(5, Math.max(1, Number(r.stars) || 5))} stelle su 5` }),
      make("p", { text: `“${r.text}”` }), make("b", { text: (r.name || "").toUpperCase() })
    ])));
  } else $("#reviews").classList.add("hidden");

  // Mappa
  if (cfg.mapsEmbedUrl && /^https:\/\/(www\.)?google\.com\/maps\/embed\?/.test(cfg.mapsEmbedUrl)) {
    $("#map").append(make("iframe", { src: cfg.mapsEmbedUrl, title: `Mappa ${name}`, loading: "lazy", referrerpolicy: "no-referrer-when-downgrade", allowfullscreen: "" }));
  } else $("#map").classList.add("hidden");

  // WhatsApp
  $$("[data-whatsapp-link]").forEach(el => {
    el.href = waReady ? waLink("Ciao! Vorrei informazioni e disponibilità per un appuntamento.") : "#contatti";
    if (waReady) { el.target = "_blank"; el.rel = "noopener"; }
  });

  // Menu mobile
  const btn = $(".menu-toggle"), nav = $(".nav");
  const setMenu = open => { nav.classList.toggle("open", open); btn.setAttribute("aria-expanded", String(open)); btn.textContent = open ? "×" : "☰"; };
  btn.addEventListener("click", () => setMenu(!nav.classList.contains("open")));
  $$("a", nav).forEach(a => a.addEventListener("click", () => setMenu(false)));
  document.addEventListener("keydown", e => e.key === "Escape" && setMenu(false));

  // Form prenotazione
  const dateInput = $("#preferred-date");
  const today = new Date();
  dateInput.min = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;
  const err = $("#form-error");
  $("#booking-form").addEventListener("submit", e => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const nm = String(f.get("name") || "").trim();
    if (nm.length < 2) { err.textContent = "Inserisci il tuo nome."; return; }
    if (!waReady) { err.textContent = "Servizio non ancora attivo: contattaci telefonicamente."; return; }
    err.textContent = "";
    const d = f.get("date") ? new Date(f.get("date") + "T12:00:00").toLocaleDateString("it-IT", { weekday: "long", day: "numeric", month: "long" }) : "da concordare";
    const msg = `Ciao! Sono ${nm}. Vorrei prenotare: ${f.get("service")}.\nGiorno preferito: ${d}.\nNote: ${String(f.get("message") || "").trim() || "nessuna"}`;
    window.open(waLink(msg), "_blank", "noopener");
  });

  // Pulsante WhatsApp flottante
  if (waReady) {
    const a = make("a", { class: "wa-float", href: waLink("Ciao! Vorrei informazioni."), target: "_blank", rel: "noopener", "aria-label": "Scrivici su WhatsApp" });
    a.innerHTML = '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16 3C9 3 3.4 8.6 3.4 15.5c0 2.3.6 4.4 1.7 6.3L3 29l7.4-1.9c1.8 1 3.8 1.5 5.6 1.5 7 0 12.600-5.600 12.600-12.500S23 3 16 3zm6.300 17.300c-.3.800-1.600 1.500-2.200 1.600-.600.100-1.300.100-2.100-.100-.5-.200-1.200-.400-2-.800-3.500-1.500-5.700-5-5.900-5.200-.2-.2-1.400-1.900-1.400-3.600s.9-2.500 1.200-2.900c.3-.3.700-.4.900-.4h.6c.2 0 .5-.1.700.5l1 2.300c.1.200.1.400 0 .6l-.4.600c-.2.200-.3.400-.1.700.2.300.800 1.300 1.700 2.100 1.100 1 2.100 1.300 2.400 1.500.3.100.5.100.7-.1l1-1.200c.2-.3.400-.2.700-.1l2.200 1c.3.200.5.200.6.400.100.200.100.900-.200 1.700z"/></svg>';
    document.body.append(a);
  }

  // Animazioni allo scroll
  const io = "IntersectionObserver" in window ? new IntersectionObserver(es => es.forEach(x => x.isIntersecting && (x.target.classList.add("in"), io.unobserve(x.target))), { threshold: .12 }) : null;
  $$(".reveal").forEach(el => io ? io.observe(el) : el.classList.add("in"));
})();
