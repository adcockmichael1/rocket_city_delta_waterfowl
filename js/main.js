(function () {
  "use strict";
  var S = window.SITE || {};
  var MEDIA = S.media || {};
  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };
  var get = function (path) { return path.split(".").reduce(function (o, k) { return o == null ? o : o[k]; }, S); };
  function el(tag, attrs, text) {
    var n = document.createElement(tag);
    Object.keys(attrs || {}).forEach(function (k) { n.setAttribute(k, attrs[k]); });
    if (text != null) n.textContent = text;
    return n;
  }
  function arrow() { return el("span", { "aria-hidden": "true" }, "→"); }

  // ---- Credits (collected as media is placed, rendered in the footer) ----
  var credits = [];
  function addCredit(text, url) {
    if (!text || credits.some(function (c) { return c.text === text; })) return;
    credits.push({ text: text, url: url });
  }
  function creditFor(img) {
    if (!img) return;
    if (img.credit === "AI") addCredit(MEDIA.aiNote); else addCredit(img.credit, img.url);
  }
  // Photo slots stay hidden until their image loads, so missing files never leave empty boxes.
  function figure(img, cls, onLoad) {
    var f = el("figure", { "class": cls });
    var i = el("img", { src: img.src, alt: img.alt || "", decoding: "async" });
    f.hidden = true;
    i.addEventListener("load", function () { f.hidden = false; creditFor(img); renderCredits(); if (onLoad) onLoad(f); });
    f.appendChild(i);
    return f;
  }

  // ---- Text + links from config ----
  $$("[data-field]").forEach(function (n) { var v = get(n.getAttribute("data-field")); if (v) n.textContent = v; });
  $$("[data-link]").forEach(function (a) {
    var url = (S.links || {})[a.getAttribute("data-link")];
    if (url) { a.href = url; a.target = "_blank"; a.rel = "noopener"; }
  });
  var yr = $("[data-year]"); if (yr) yr.textContent = new Date().getFullYear();
  var emailLine = $("[data-email-line]");
  if (emailLine) {
    if (S.email) { var ea = $("[data-field-link='email']", emailLine); ea.href = "mailto:" + S.email; ea.textContent = S.email; }
    else emailLine.hidden = true;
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

  // ---- Hero video ----
  var vid = $("[data-hero-video]"), vbtn = $("[data-hero-toggle]");
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (vid && MEDIA.hero) {
    var h = MEDIA.hero;
    var portrait = window.matchMedia("(max-width: 700px) and (orientation: portrait)").matches;
    var list = portrait && h.mobile ? h.mobile : h.desktop;
    vid.poster = portrait && h.mobilePoster ? h.mobilePoster : h.poster;
    list.forEach(function (src) { vid.appendChild(el("source", { src: src, type: /\.webm$/.test(src) ? "video/webm" : "video/mp4" })); });
    addCredit(h.credit);
    var setBtn = function (playing) { vbtn.textContent = playing ? "Pause video" : "Play video"; vbtn.setAttribute("aria-pressed", String(!playing)); };
    if (reduce) setBtn(false);
    else { vid.autoplay = true; var pr = vid.play(); if (pr && pr.catch) pr.catch(function () { setBtn(false); }); }
    vbtn.addEventListener("click", function () { if (vid.paused) { vid.play(); setBtn(true); } else { vid.pause(); setBtn(false); } });
    vid.addEventListener("error", function () { vbtn.hidden = true; }, true);
  } else if (vbtn) vbtn.hidden = true;

  // ---- Image bands (background photos) ----
  $$("[data-band]").forEach(function (n) {
    var img = MEDIA[n.getAttribute("data-band")];
    if (!img) return;
    var probe = new Image();
    probe.onload = function () { n.style.backgroundImage = "url('" + img.src + "')"; creditFor(img); renderCredits(); };
    probe.src = img.src;
  });

  // ---- Gallery + Get Involved photo ----
  var gal = $("[data-gallery]");
  if (gal) {
    var band = gal.closest(".gallery-band");
    band.hidden = true;
    (MEDIA.gallery || []).forEach(function (img) {
      gal.appendChild(figure(img, "gallery-item", function () { band.hidden = false; }));
    });
  }
  var youth = $("[data-photo='youth']");
  if (youth) {
    youth.classList.add("empty");
    if (MEDIA.youth) youth.appendChild(figure(MEDIA.youth, "photo", function () { youth.classList.remove("empty"); }));
  }

  // ---- Banquet: date, night, countdown, calendar ----
  var b = S.banquet || {};
  var target = b.date ? new Date(b.date).getTime() : NaN;
  var dateEl = $("[data-banquet-date]");
  if (dateEl && !isNaN(target)) {
    dateEl.textContent = new Date(target).toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric", year: "numeric", timeZone: "America/Chicago" });
  }
  var night = $("[data-night]");
  if (night) (b.night || []).forEach(function (t) { night.appendChild(el("li", {}, t)); });

  var status = $("[data-countdown-status]");
  var units = { days: $("[data-unit='days']"), hours: $("[data-unit='hours']"), minutes: $("[data-unit='minutes']"), seconds: $("[data-unit='seconds']") };
  var pad = function (n) { return n < 10 ? "0" + n : String(n); };
  function tick() {
    if (isNaN(target)) { $(".countdown").hidden = true; status.textContent = "Date coming soon."; return false; }
    var diff = target - Date.now();
    if (diff <= 0) {
      Object.keys(units).forEach(function (k) { units[k].textContent = "00"; });
      status.textContent = diff > -36e5 * (b.durationHours || 4) ? "Happening now." : "Thanks to everyone who came out. Next year's date is coming soon.";
      return false;
    }
    var s = Math.floor(diff / 1000);
    units.days.textContent = Math.floor(s / 86400);
    units.hours.textContent = pad(Math.floor(s % 86400 / 3600));
    units.minutes.textContent = pad(Math.floor(s % 3600 / 60));
    units.seconds.textContent = pad(s % 60);
    status.textContent = "Tables fill up. Get yours early.";
    return true;
  }
  if (status && tick()) { var timer = setInterval(function () { if (!tick()) clearInterval(timer); }, 1000); }

  var ics = $("[data-ics]");
  if (ics) {
    if (isNaN(target)) ics.hidden = true;
    else {
      var fmt = function (t) { return new Date(t).toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, ""); };
      var body = [
        "BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Rocket City Delta Waterfowl//EN", "BEGIN:VEVENT",
        "UID:banquet-" + target + "@rocketcitydelta", "DTSTAMP:" + fmt(Date.now()),
        "DTSTART:" + fmt(target), "DTEND:" + fmt(target + (b.durationHours || 4) * 36e5),
        "SUMMARY:" + (b.calendarTitle || "Delta Waterfowl Banquet"), "LOCATION:" + (b.calendarLocation || "Huntsville, AL"),
        "END:VEVENT", "END:VCALENDAR"
      ].join("\r\n");
      ics.href = URL.createObjectURL(new Blob([body], { type: "text/calendar" }));
      ics.setAttribute("download", "rocket-city-delta-banquet.ics");
    }
  }

  // ---- Flyway map ----
  var spots = S.spots || [];
  var pinLayer = $("[data-pins]"), spotBody = $("[data-spot-body]"), spotList = $("[data-spot-list]"), spotPhoto = $("[data-spot-photo]");
  var NS = "http://www.w3.org/2000/svg";
  var pins = {}, rows = {};
  function svg(tag, attrs) { var n = document.createElementNS(NS, tag); Object.keys(attrs).forEach(function (k) { n.setAttribute(k, attrs[k]); }); return n; }
  function shortName(s) { return s.name.replace(" National Wildlife Refuge", " NWR"); }
  function showSpot(id) {
    var s = spots.filter(function (x) { return x.id === id; })[0];
    if (!s) return;
    Object.keys(pins).forEach(function (k) { pins[k].classList.toggle("active", k === id); });
    Object.keys(rows).forEach(function (k) { rows[k].setAttribute("aria-pressed", String(k === id)); });
    spotPhoto.innerHTML = "";
    spotPhoto.hidden = true;
    if (s.photo) {
      var im = el("img", { src: s.photo.src, alt: s.photo.alt, decoding: "async" });
      im.addEventListener("load", function () { spotPhoto.hidden = false; });
      spotPhoto.appendChild(im);
      spotPhoto.appendChild(el("figcaption", {}, s.photo.credit));
    }
    spotBody.innerHTML = "";
    spotBody.appendChild(el("p", { "class": "spot-kicker" }, s.kicker));
    spotBody.appendChild(el("h3", {}, s.name));
    spotBody.appendChild(el("p", {}, s.text));
  }
  spots.forEach(function (s, i) {
    if (s.photo) {
      var probe = new Image();
      probe.onload = function () { addCredit(s.photo.credit, s.photo.url); renderCredits(); };
      probe.src = s.photo.src;
    }
    var n = String(i + 1);
    if (pinLayer) {
      var g = svg("g", { "class": "pin", transform: "translate(" + s.x + "," + s.y + ")", tabindex: "0", role: "button", "aria-label": n + ". " + s.name });
      g.appendChild(svg("circle", { r: "20", "class": "pin-hit" }));
      g.appendChild(svg("circle", { r: "11", "class": "pin-bg" }));
      var num = svg("text", { "class": "pin-num", "text-anchor": "middle", y: "4" }); num.textContent = n; g.appendChild(num);
      var lbl = svg("text", { "class": "pin-label", x: "17", y: "-10" }); lbl.textContent = shortName(s); g.appendChild(lbl);
      g.addEventListener("click", function () { showSpot(s.id); });
      g.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); showSpot(s.id); } });
      pinLayer.appendChild(g);
      pins[s.id] = g;
    }
    if (spotList) {
      var li = el("li");
      var btn = el("button", { type: "button", "aria-pressed": "false" });
      btn.appendChild(el("span", { "class": "n", "aria-hidden": "true" }, n));
      btn.appendChild(el("span", {}, shortName(s)));
      btn.addEventListener("click", function () { showSpot(s.id); });
      li.appendChild(btn); spotList.appendChild(li);
      rows[s.id] = btn;
    }
  });
  if (spots.length) showSpot(spots[0].id);

  // ---- Events ----
  var ev = $("[data-events]");
  (S.events || []).forEach(function (e) {
    var li = el("li", { "class": "event" });
    li.appendChild(el("p", { "class": "event-when" }, e.when));
    var mid = el("div");
    mid.appendChild(el("h3", {}, e.title));
    mid.appendChild(el("p", { "class": "event-where" }, e.where));
    mid.appendChild(el("p", {}, e.blurb));
    li.appendChild(mid);
    if (e.cta) {
      var a = el("a", { "class": "text-link" }, e.cta.label);
      a.appendChild(arrow());
      if (e.cta.link && S.links && S.links[e.cta.link]) { a.href = S.links[e.cta.link]; a.target = "_blank"; a.rel = "noopener"; }
      else { a.href = "#contact"; if (e.cta.prefill) a.setAttribute("data-prefill", e.cta.prefill); }
      li.appendChild(a);
    }
    ev.appendChild(li);
  });

  // ---- Sponsors ----
  var tiers = $("[data-tiers]"), logos = $("[data-sponsor-logos]"), logoRow = $("[data-sponsor-row]");
  var anySponsor = false;
  (S.sponsors || []).forEach(function (t) {
    var d = el("div");
    d.appendChild(el("dt", {}, t.tier));
    d.appendChild(el("dd", {}, t.note || ""));
    tiers.appendChild(d);
    (t.items || []).forEach(function (s) {
      anySponsor = true;
      var item = el(s.url ? "a" : "span", s.url ? { href: s.url, target: "_blank", rel: "noopener" } : {});
      if (s.logo) item.appendChild(el("img", { src: s.logo, alt: s.name })); else item.textContent = s.name;
      logoRow.appendChild(item);
    });
  });
  if (anySponsor) logos.hidden = false;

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
    var check = function (f) {
      var good = f.ok(f.input.value);
      f.err.hidden = good;
      f.input.setAttribute("aria-invalid", String(!good));
      if (!good) f.input.setAttribute("aria-describedby", f.err.id); else f.input.removeAttribute("aria-describedby");
      return good;
    };
    fields.forEach(function (f) {
      f.input.addEventListener("blur", function () { if (f.input.value) check(f); });
      f.input.addEventListener("input", function () { if (f.input.getAttribute("aria-invalid") === "true" && f.ok(f.input.value)) check(f); });
    });
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var bad = fields.filter(function (f) { return !check(f); });
      if (bad.length) { bad[0].input.focus(); return; }
      if (!S.email) { window.open("https://deltawaterfowl.org", "_blank", "noopener"); return; }
      var subject = "Rocket City Delta: " + topic.options[topic.selectedIndex].text;
      var msg = $("#cf-msg").value + "\n\n" + $("#cf-name").value + "\n" + $("#cf-email").value;
      window.location.href = "mailto:" + S.email + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(msg);
      note.textContent = "Your email app should open with the message ready to send.";
    });
  }

  // ---- Credits ----
  function renderCredits() {
    var cl = $("[data-credits]");
    if (!cl) return;
    cl.innerHTML = "";
    credits.forEach(function (c) {
      var li = el("li");
      if (c.url) li.appendChild(el("a", { href: c.url, target: "_blank", rel: "noopener" }, c.text));
      else li.textContent = c.text;
      cl.appendChild(li);
    });
  }
  renderCredits();
})();
