(function () {
  "use strict";
  var S = window.SITE || {};
  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };
  var get = function (path) { return path.split(".").reduce(function (o, k) { return o == null ? o : o[k]; }, S); };
  function el(tag, attrs, text) {
    var n = document.createElement(tag);
    Object.keys(attrs || {}).forEach(function (k) { n.setAttribute(k, attrs[k]); });
    if (text != null) n.textContent = text;
    return n;
  }

  // ---- Fill text + links from config ----
  $$("[data-field]").forEach(function (n) {
    var v = get(n.getAttribute("data-field"));
    if (v) n.textContent = v;
  });
  $$("[data-link]").forEach(function (a) {
    var url = (S.links || {})[a.getAttribute("data-link")];
    if (url) { a.href = url; a.target = "_blank"; a.rel = "noopener"; }
  });
  var y = $("[data-year]"); if (y) y.textContent = new Date().getFullYear();

  var emailLine = $("[data-email-line]");
  if (emailLine) {
    if (S.email) {
      var ea = $("[data-field-link='email']", emailLine);
      ea.href = "mailto:" + S.email; ea.textContent = S.email;
    } else {
      emailLine.hidden = true;
    }
  }


  // ---- Media helpers ----
  var MEDIA = S.media || {};
  var credits = [];
  function addCredit(text, url) {
    if (!text || credits.some(function (c) { return c.text === text; })) return;
    credits.push({ text: text, url: url });
  }
  function figure(img, cls) {
    var f = el("figure", { "class": cls || "photo" });
    var i = el("img", { src: img.src, alt: img.alt || "", loading: "lazy", decoding: "async" });
    i.addEventListener("error", function () {
      f.hidden = true;
      var band = f.closest(".gallery-band");
      if (band && !band.querySelector("figure:not([hidden])")) band.hidden = true;
    });
    f.appendChild(i);
    if (img.credit === "AI") addCredit(MEDIA.aiNote);
    else addCredit(img.credit, img.url);
    return f;
  }

  // ---- Hero video ----
  var vid = $("[data-hero-video]"), vbtn = $("[data-hero-toggle]");
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (vid && MEDIA.hero) {
    var h = MEDIA.hero;
    var portrait = window.matchMedia("(max-width: 700px) and (orientation: portrait)").matches;
    var list = portrait && h.mobile ? h.mobile : h.desktop;
    vid.poster = portrait && h.mobilePoster ? h.mobilePoster : h.poster;
    list.forEach(function (src) {
      vid.appendChild(el("source", { src: src, type: /\.webm$/.test(src) ? "video/webm" : "video/mp4" }));
    });
    addCredit(h.credit);
    function setBtn(playing) {
      vbtn.textContent = playing ? "Pause video" : "Play video";
      vbtn.setAttribute("aria-pressed", String(!playing));
    }
    if (reduce) { setBtn(false); }
    else {
      vid.autoplay = true;
      var pr = vid.play(); if (pr && pr.catch) pr.catch(function () { setBtn(false); });
    }
    vbtn.addEventListener("click", function () {
      if (vid.paused) { vid.play(); setBtn(true); } else { vid.pause(); setBtn(false); }
    });
    vid.addEventListener("error", function () { vbtn.hidden = true; }, true);
  } else if (vbtn) { vbtn.hidden = true; }

  // ---- Gallery + section photos ----
  var gal = $("[data-gallery]");
  if (gal) (MEDIA.gallery || []).forEach(function (img) { gal.appendChild(figure(img, "gallery-item")); });
  var youth = $("[data-photo='youth']");
  if (youth && MEDIA.youth) {
    var yf = figure(MEDIA.youth, "photo");
    youth.replaceWith(yf); yf.classList.add("involve-photo");
  }

  // ---- Mobile nav ----
  var toggle = $(".nav-toggle"), nav = $("#site-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
    });
    nav.addEventListener("click", function (e) {
      if (e.target.closest("a")) { nav.classList.remove("open"); toggle.setAttribute("aria-expanded", "false"); }
    });
  }

  // ---- Launch countdown ----
  var b = S.banquet || {};
  var target = b.date ? new Date(b.date).getTime() : NaN;
  var status = $("[data-countdown-status]");
  var units = { days: $("[data-unit='days']"), hours: $("[data-unit='hours']"), minutes: $("[data-unit='minutes']"), seconds: $("[data-unit='seconds']") };
  var pad = function (n) { return n < 10 ? "0" + n : String(n); };
  function tick() {
    if (isNaN(target)) { status.textContent = "Launch date coming soon. Check back or follow along on Facebook."; return false; }
    var diff = target - Date.now();
    if (diff <= 0) {
      Object.keys(units).forEach(function (k) { units[k].textContent = "00"; });
      status.textContent = diff > -1000 * 60 * 60 * (b.durationHours || 4)
        ? "Liftoff. The banquet is happening now."
        : "Thanks to everyone who came out. Next year's date is coming soon.";
      return false;
    }
    var s = Math.floor(diff / 1000);
    units.days.textContent = Math.floor(s / 86400);
    units.hours.textContent = pad(Math.floor(s % 86400 / 3600));
    units.minutes.textContent = pad(Math.floor(s % 3600 / 60));
    units.seconds.textContent = pad(s % 60);
    status.textContent = "T-minus and counting. Tables fill up, so get yours early.";
    return true;
  }
  if (tick()) { var timer = setInterval(function () { if (!tick()) clearInterval(timer); }, 1000); }

  // ---- Calendar (.ics) download ----
  var ics = $("[data-ics]");
  if (ics) {
    if (isNaN(target)) {
      ics.removeAttribute("href"); ics.textContent = "Calendar file available once the date is set";
    } else {
      var fmt = function (t) { return new Date(t).toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, ""); };
      var body = [
        "BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Rocket City Delta Waterfowl//EN",
        "BEGIN:VEVENT",
        "UID:banquet-" + target + "@rocketcitydelta",
        "DTSTAMP:" + fmt(Date.now()),
        "DTSTART:" + fmt(target),
        "DTEND:" + fmt(target + (b.durationHours || 4) * 3600000),
        "SUMMARY:" + (b.calendarTitle || "Delta Waterfowl Banquet"),
        "LOCATION:" + (b.calendarLocation || "Huntsville, AL"),
        "END:VEVENT", "END:VCALENDAR"
      ].join("\r\n");
      ics.href = URL.createObjectURL(new Blob([body], { type: "text/calendar" }));
      ics.setAttribute("download", "rocket-city-delta-banquet.ics");
    }
  }

  // ---- Pre-launch checklist (saved on this device) ----
  var KEY = "rcdw-checklist";
  var saved = {};
  try { saved = JSON.parse(localStorage.getItem(KEY) || "{}"); } catch (e) {}
  var boxes = $$("[data-check]");
  var bar = $("[data-progress]"), label = $("[data-progress-label]");
  function updateProgress() {
    var done = boxes.filter(function (x) { return x.checked; }).length;
    bar.style.width = (done / boxes.length * 100) + "%";
    label.textContent = done === boxes.length ? "All set. See you on banquet night." : done + " of " + boxes.length + " complete";
  }
  boxes.forEach(function (x) {
    x.checked = !!saved[x.getAttribute("data-check")];
    x.addEventListener("change", function () {
      saved[x.getAttribute("data-check")] = x.checked;
      try { localStorage.setItem(KEY, JSON.stringify(saved)); } catch (e) {}
      updateProgress();
    });
  });
  if (boxes.length) updateProgress();

  // ---- Pillar tabs ----
  var tabs = $$(".pillars [role=tab]");
  function selectTab(t, focus) {
    tabs.forEach(function (x) {
      var on = x === t;
      x.setAttribute("aria-selected", String(on));
      x.tabIndex = on ? 0 : -1;
      document.getElementById(x.getAttribute("aria-controls")).hidden = !on;
    });
    if (focus) t.focus();
  }
  tabs.forEach(function (t, i) {
    t.addEventListener("click", function () { selectTab(t); });
    t.addEventListener("keydown", function (e) {
      var n = null;
      if (e.key === "ArrowRight") n = tabs[(i + 1) % tabs.length];
      if (e.key === "ArrowLeft") n = tabs[(i - 1 + tabs.length) % tabs.length];
      if (e.key === "Home") n = tabs[0];
      if (e.key === "End") n = tabs[tabs.length - 1];
      if (n) { e.preventDefault(); selectTab(n, true); }
    });
  });

  // ---- Flyway map ----
  var spots = S.spots || [];
  var pinLayer = $("[data-pins]"), body = $("[data-spot-body]"), list = $("[data-spot-list]");
  var NS = "http://www.w3.org/2000/svg";
  var pins = {}, chips = {};
  function showSpot(id) {
    var s = spots.filter(function (x) { return x.id === id; })[0];
    if (!s) return;
    Object.keys(pins).forEach(function (k) { pins[k].classList.toggle("active", k === id); });
    Object.keys(chips).forEach(function (k) { chips[k].setAttribute("aria-pressed", String(k === id)); });
    var ph = $("[data-spot-photo]");
    if (ph) {
      ph.innerHTML = "";
      if (s.photo) {
        var im = el("img", { src: s.photo.src, alt: s.photo.alt, decoding: "async" });
        im.addEventListener("error", function () { ph.hidden = true; });
        ph.appendChild(im);
        ph.appendChild(el("figcaption", {}, s.photo.credit));
        ph.hidden = false;
      } else { ph.hidden = true; }
    }
    body.innerHTML = "";
    body.appendChild(el("p", { "class": "spot-kicker" }, s.kicker));
    body.appendChild(el("h3", {}, s.name));
    body.appendChild(el("p", {}, s.text));
  }
  spots.forEach(function (s) { if (s.photo) addCredit(s.photo.credit, s.photo.url); });
  if (pinLayer) {
    spots.forEach(function (s) {
      var g = document.createElementNS(NS, "g");
      g.setAttribute("class", "pin" + (s.type === "home" ? " home" : ""));
      g.setAttribute("transform", "translate(" + s.x + "," + s.y + ")");
      g.setAttribute("tabindex", "0");
      g.setAttribute("role", "button");
      g.setAttribute("aria-label", s.name);
      var hit = document.createElementNS(NS, "circle"); hit.setAttribute("r", "22"); hit.setAttribute("class", "pin-hit");
      var ring = document.createElementNS(NS, "circle"); ring.setAttribute("r", "9"); ring.setAttribute("class", "pin-ring");
      var dot = document.createElementNS(NS, "circle"); dot.setAttribute("r", "3.5"); dot.setAttribute("class", "pin-dot");
      var t = document.createElementNS(NS, "text");
      t.setAttribute("class", "pin-label"); t.setAttribute("x", "15"); t.setAttribute("y", "-12");
      t.textContent = s.type === "home" ? "Huntsville" : s.name.replace(" National Wildlife Refuge", " NWR");
      g.appendChild(hit); g.appendChild(ring); g.appendChild(dot); g.appendChild(t);
      g.addEventListener("click", function () { showSpot(s.id); });
      g.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); showSpot(s.id); } });
      pinLayer.appendChild(g);
      pins[s.id] = g;

      var c = el("button", { "class": "chip", type: "button", "aria-pressed": "false" }, s.type === "home" ? "Huntsville" : s.name.replace(" National Wildlife Refuge", " NWR"));
      c.addEventListener("click", function () { showSpot(s.id); });
      list.appendChild(c);
      chips[s.id] = c;
    });
  }

  // ---- Events ----
  var ev = $("[data-events]");
  (S.events || []).forEach(function (e) {
    var card = el("article", { "class": "event" });
    if (e.image) card.appendChild(figure(e.image, "event-photo"));
    card.appendChild(el("p", { "class": "event-when" }, e.when));
    card.appendChild(el("h3", {}, e.title));
    card.appendChild(el("p", { "class": "event-where" }, e.where));
    card.appendChild(el("p", {}, e.blurb));
    if (e.cta) {
      var a = el("a", { "class": "btn btn-outline btn-small" }, e.cta.label);
      if (e.cta.link && S.links && S.links[e.cta.link]) { a.href = S.links[e.cta.link]; a.target = "_blank"; a.rel = "noopener"; }
      else { a.href = "#contact"; if (e.cta.prefill) a.setAttribute("data-prefill", e.cta.prefill); }
      card.appendChild(a);
    }
    ev.appendChild(card);
  });

  // ---- Sponsors ----
  var sp = $("[data-sponsors]");
  (S.sponsors || []).forEach(function (t) {
    var tier = el("div", { "class": "tier" });
    tier.appendChild(el("h3", {}, t.tier));
    if (t.note) tier.appendChild(el("p", { "class": "tier-note" }, t.note));
    var grid = el("div", { "class": "tier-grid" });
    (t.items || []).forEach(function (s) {
      var card = el(s.url ? "a" : "div", { "class": "sponsor" });
      if (s.url) { card.href = s.url; card.target = "_blank"; card.rel = "noopener"; }
      if (s.logo) card.appendChild(el("img", { src: s.logo, alt: s.name + " logo" }));
      else card.textContent = s.name;
      grid.appendChild(card);
    });
    if (!(t.items || []).length) {
      grid.appendChild(el("a", { "class": "sponsor sponsor-open", href: "#contact", "data-prefill": "sponsor" }, "Open for this year"));
    }
    tier.appendChild(grid);
    sp.appendChild(tier);
  });

  // ---- Contact form ----
  var topic = $("#cf-topic");
  document.addEventListener("click", function (e) {
    var a = e.target.closest("[data-prefill]");
    if (a && topic) topic.value = a.getAttribute("data-prefill");
  });

  var form = $("[data-contact]");
  if (form) {
    var note = $("[data-form-note]");
    if (!S.email) note.textContent = "Chapter email is being set up. In the meantime, reach out through DeltaWaterfowl.org.";
    var fields = [
      { input: $("#cf-name"), err: $("#cf-name-err"), ok: function (v) { return v.trim().length > 0; } },
      { input: $("#cf-email"), err: $("#cf-email-err"), ok: function (v) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()); } }
    ];
    function check(f) {
      var good = f.ok(f.input.value);
      f.err.hidden = good;
      f.input.setAttribute("aria-invalid", String(!good));
      if (!good) f.input.setAttribute("aria-describedby", f.err.id); else f.input.removeAttribute("aria-describedby");
      return good;
    }
    fields.forEach(function (f) {
      f.input.addEventListener("blur", function () { if (f.input.value) check(f); });
      f.input.addEventListener("input", function () { if (f.input.getAttribute("aria-invalid") === "true" && f.ok(f.input.value)) check(f); });
    });
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var bad = fields.filter(function (f) { return !check(f); });
      if (bad.length) { bad[0].input.focus(); return; }
      if (!S.email) { window.open("https://deltawaterfowl.org", "_blank", "noopener"); return; }
      var t = topic.options[topic.selectedIndex].text;
      var subject = "Rocket City Delta: " + t;
      var msg = $("#cf-msg").value + "\n\n" + $("#cf-name").value + "\n" + $("#cf-email").value;
      window.location.href = "mailto:" + S.email + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(msg);
      note.textContent = "Your email app should open with the message ready to send.";
    });
  }

  // ---- Credits ----
  var cl = $("[data-credits]");
  if (cl) credits.forEach(function (c) {
    var li = el("li");
    if (c.url) { var a = el("a", { href: c.url, target: "_blank", rel: "noopener" }, c.text); li.appendChild(a); }
    else li.textContent = c.text;
    cl.appendChild(li);
  });
})();
