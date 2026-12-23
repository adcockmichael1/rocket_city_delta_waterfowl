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
    i.addEventListener("load", function () { f.hidden = false; creditFor(img); renderCredits(); if (onLoad) onLoad(f); clipReveal(f); });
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
    probe.onload = function () { n.style.backgroundImage = "url('" + img.src + "')"; creditFor(img); renderCredits(); if (n.classList.contains("banquet-photo")) clipReveal(n, 0, true); };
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

  var heroDays = $("[data-hero-days]");
  if (heroDays) {
    if (isNaN(target)) { $("[data-hero-days-lbl]").textContent = "Banquet date coming soon"; }
    else {
      var daysLeft = Math.max(0, Math.floor((target - Date.now()) / 864e5));
      heroDays.textContent = String(daysLeft);
      heroDays.setAttribute("data-count", String(daysLeft));
      if (daysLeft === 1) $("[data-hero-days-lbl]").textContent = "day to banquet night";
    }
  }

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

  // ---- Flyway map (Sentinel-2 satellite image with pins and an info panel) ----
  var spots = S.spots || [], MAP = S.mapImage || {};
  var mapImg = $("[data-satmap-img]"), pinLayer = $("[data-pins]"), townLayer = $("[data-satmap-towns]");
  var spotBody = $("[data-spot-body]"), spotList = $("[data-spot-list]"), figImg = $("[data-spot-img]"), figCap = $("[data-spot-caption]");
  var viewGroup = $("[data-spot-view]"), panel = $(".spot-panel");
  var pins = {}, tabs = {}, current = null, view = "sat", photoOk = {};
  var satCaption = "Satellite view, October 2025. Contains modified Copernicus Sentinel data.";
  if (mapImg && MAP.src) {
    mapImg.src = MAP.src;
    if (MAP.srcSmall) { mapImg.srcset = MAP.srcSmall + " 1200w, " + MAP.src + " 2000w"; mapImg.sizes = "(max-width: 1240px) 100vw, 1200px"; }
    mapImg.alt = MAP.alt || "";
    addCredit(MAP.credit, "https://dataspace.copernicus.eu/");
    var mc = $("[data-satmap-credit]"); if (mc) mc.textContent = MAP.credit;
    (MAP.towns || []).forEach(function (t) {
      var n = el("span", { "class": "town" }, t.name);
      n.style.left = t.mx + "%"; n.style.top = t.my + "%";
      townLayer.appendChild(n);
    });
    var scale = $(".satmap-scale");
    if (scale && MAP.milesWide) scale.style.width = (10 / MAP.milesWide * 100) + "%";
  }
  function shortName(s) { return s.name.replace(" National Wildlife Refuge", " NWR"); }
  function setView(v) {
    var s = current;
    if (!s) return;
    if (v === "photo" && !(s.photo && photoOk[s.id])) v = "sat";
    view = v;
    $$("button", viewGroup).forEach(function (b) { b.setAttribute("aria-pressed", String(b.getAttribute("data-view") === v)); });
    var useSat = v === "sat";
    figImg.src = useSat ? s.sat : s.photo.src;
    figImg.alt = useSat ? "Satellite view of " + s.name + "." : s.photo.alt;
    figCap.textContent = useSat ? satCaption : s.photo.credit;
  }
  function showSpot(id, fromUser) {
    var s = spots.filter(function (x) { return x.id === id; })[0];
    if (!s) return;
    current = s;
    Object.keys(pins).forEach(function (k) { pins[k].setAttribute("aria-pressed", String(k === id)); pins[k].classList.toggle("active", k === id); });
    Object.keys(tabs).forEach(function (k) { tabs[k].setAttribute("aria-pressed", String(k === id)); });
    viewGroup.hidden = !(s.photo && photoOk[s.id]);
    setView(viewGroup.hidden ? "sat" : view);
    spotBody.innerHTML = "";
    spotBody.appendChild(el("p", { "class": "spot-kicker" }, s.kicker));
    spotBody.appendChild(el("h3", {}, s.name));
    spotBody.appendChild(el("p", { "class": "spot-text" }, s.text));
    if (s.facts && s.facts.length) {
      var dl = el("dl", { "class": "spot-facts" });
      s.facts.forEach(function (f) { var row = el("div"); row.appendChild(el("dt", {}, f[0])); row.appendChild(el("dd", {}, f[1])); dl.appendChild(row); });
      spotBody.appendChild(dl);
    }
    if (s.link) {
      var a = el("a", { "class": "text-link", href: s.link.url, target: "_blank", rel: "noopener" }, s.link.label);
      a.appendChild(arrow());
      spotBody.appendChild(a);
    }
    if (fromUser && window.innerWidth < 900 && panel) {
      var r = panel.getBoundingClientRect();
      if (r.top > window.innerHeight * 0.6) panel.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
    }
  }
  if (viewGroup) viewGroup.addEventListener("click", function (e) { var b = e.target.closest("[data-view]"); if (b) setView(b.getAttribute("data-view")); });
  spots.forEach(function (s, i) {
    if (s.photo) {
      var probe = new Image();
      probe.onload = function () {
        photoOk[s.id] = true; addCredit(s.photo.credit, s.photo.url); renderCredits();
        if (current && current.id === s.id) viewGroup.hidden = false;
      };
      probe.src = s.photo.src;
    }
    var n = String(i + 1);
    if (pinLayer && s.mx != null) {
      var pin = el("button", { type: "button", "class": "pin" + (s.mx > 72 ? " pin-left" : "") + (s.type === "home" ? " pin-home" : ""), "aria-pressed": "false", "aria-label": n + ". " + s.name });
      pin.style.left = s.mx + "%"; pin.style.top = s.my + "%";
      pin.appendChild(el("span", { "class": "pin-dot", "aria-hidden": "true" }, n));
      pin.appendChild(el("span", { "class": "pin-label", "aria-hidden": "true" }, shortName(s)));
      pin.addEventListener("click", function () { showSpot(s.id, true); });
      pinLayer.appendChild(pin);
      pins[s.id] = pin;
    }
    if (spotList) {
      var li = el("li");
      var btn = el("button", { type: "button", "aria-pressed": "false" });
      btn.appendChild(el("span", { "class": "n", "aria-hidden": "true" }, n));
      btn.appendChild(el("span", {}, shortName(s)));
      btn.addEventListener("click", function () { showSpot(s.id, false); });
      li.appendChild(btn); spotList.appendChild(li);
      tabs[s.id] = btn;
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
    li.classList.add("reveal-row");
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


  // ---- Motion (ported from the GetLayers Kaleta runtime) ----
  // Curves: appear (.22,1,.36,1), move (.65,0,.35,1), soft (.33,1,.68,1).
  // Reveals fire once at 15% of the block or 15% of the screen. Rows stagger 40ms,
  // heading lines 80ms, a block's text after its heading 120ms.
  var motionOn = "IntersectionObserver" in window && !reduce;
  var REVEAL = 0.15;
  function revealOnce(node, cb) {
    if (!motionOn) { cb(); return; }
    var io = new IntersectionObserver(function (entries) {
      var hit = entries.some(function (e) {
        return e.isIntersecting && (e.intersectionRatio >= REVEAL - 0.001 || e.intersectionRect.height >= window.innerHeight * REVEAL);
      });
      if (hit) { io.disconnect(); cb(); }
    }, { threshold: [0, 0.05, 0.1, REVEAL, 0.25, 0.5] });
    io.observe(node);
  }
  function clipReveal(node, delay, inner) {
    if (!motionOn || node.classList.contains("clip")) return;
    if (inner && !$(".clip-inner", node)) node.appendChild(el("div", { "class": "clip-inner", "aria-hidden": "true" }));
    if (delay == null) {
      var sibs = node.parentElement ? $$(".clip", node.parentElement) : [];
      delay = sibs.length * 80;
    }
    node.style.setProperty("--d", delay + "ms");
    node.classList.add("clip");
    // Observe the parent: Chrome counts a fully clipped element as not intersecting.
    revealOnce(node.parentElement || node, function () { requestAnimationFrame(function () { node.classList.add("in"); }); });
  }
  function bezier(x1, y1, x2, y2) {
    var cx = 3 * x1, bx = 3 * (x2 - x1) - cx, ax = 1 - cx - bx, cy = 3 * y1, by = 3 * (y2 - y1) - cy, ay = 1 - cy - by;
    return function (x) {
      if (x <= 0) return 0; if (x >= 1) return 1;
      var t = x;
      for (var k = 0; k < 8; k++) { var d = ((ax * t + bx) * t + cx) * t - x, sl = (3 * ax * t + 2 * bx) * t + cx; if (Math.abs(d) < 1e-5 || Math.abs(sl) < 1e-6) break; t -= d / sl; }
      return ((ay * t + by) * t + cy) * t;
    };
  }
  var appear = bezier(0.22, 1, 0.36, 1);
  function countUp(node) {
    var to = Number(node.getAttribute("data-count"));
    if (!motionOn || !(to > 0)) return;
    node.style.minWidth = node.offsetWidth + "px";
    node.textContent = "0";
    revealOnce(node, function () {
      var t0 = performance.now(), dur = window.innerWidth <= 900 ? 960 : 1200;
      (function step(now) {
        var p = Math.min(1, (now - t0) / dur);
        node.textContent = String(Math.round(to * appear(p)));
        if (p < 1) requestAnimationFrame(step);
      })(t0);
    });
  }
  // Heading lines rise out of a mask. Lines are measured after fonts load, then the
  // plain text is put back once the reveal ends so it reflows normally on resize.
  function splitLines(h) {
    var text = h.getAttribute("data-text") || h.textContent.trim();
    h.setAttribute("data-text", text);
    h.textContent = "";
    var words = text.split(/\s+/).map(function (w) { var sp = el("span", {}, w + " "); h.appendChild(sp); return sp; });
    var lines = [], top = null;
    words.forEach(function (sp) {
      if (top === null || Math.abs(sp.offsetTop - top) > 4) { lines.push([]); top = sp.offsetTop; }
      lines[lines.length - 1].push(sp.textContent);
    });
    h.textContent = "";
    lines.forEach(function (ws, i) {
      var m = el("span", { "class": "mask" }), inner = el("span", {}, ws.join("").trim());
      m.style.setProperty("--d", (i * 80) + "ms");
      inner.style.setProperty("--d", (i * 80) + "ms");
      m.appendChild(inner); h.appendChild(m);
    });
    h.classList.add("lines");
    return lines.length;
  }
  function revealLines(h) {
    if (!motionOn) return;
    var count = 0, done = false;
    var go = function () {
      count = splitLines(h);
      revealOnce(h, function () {
        requestAnimationFrame(function () { h.classList.add("in"); });
        setTimeout(function () { done = true; h.textContent = h.getAttribute("data-text"); h.classList.remove("lines"); }, 700 + count * 80);
      });
    };
    (document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve()).then(go);
    var rt;
    window.addEventListener("resize", function () {
      if (done || h.classList.contains("in")) return;
      clearTimeout(rt); rt = setTimeout(function () { splitLines(h); }, 150);
    });
  }
  // Hover roll on buttons: each letter slides up 12ms apart and a copy rolls in (400ms, move curve).
  function roll(btn) {
    var text = btn.textContent.trim();
    if (!text) return;
    btn.textContent = "";
    btn.appendChild(el("span", { "class": "visually-hidden" }, text));
    var wrap = el("span", { "class": "roll", "aria-hidden": "true" });
    Array.from(text).forEach(function (c, i) {
      var ch = el("span", { "class": "ch", "data-c": c }, c);
      ch.style.setProperty("--i", i);
      wrap.appendChild(ch);
    });
    btn.appendChild(wrap);
  }

  if (motionOn) document.documentElement.classList.add("motion");
  $$("[data-roll]").forEach(roll);
  $$("[data-reveal]").forEach(function (n) {
    var d = Number(n.getAttribute("data-delay") || 0);
    if (d) n.style.setProperty("--d", d + "ms");
    revealOnce(n, function () { requestAnimationFrame(function () { n.classList.add("in"); }); });
  });
  $$("[data-reveal-lines]").forEach(revealLines);
  [$("[data-events]")].forEach(function (list) {
    if (!list) return;
    var items = $$(":scope > li", list);
    items.forEach(function (li, i) { li.classList.add("reveal-row"); li.style.setProperty("--d", (i * 40) + "ms"); });
    revealOnce(list, function () { requestAnimationFrame(function () { items.forEach(function (li) { li.classList.add("in"); }); }); });
  });
  var heroTitle = $(".hero-title"), heroRules = $(".hero-rules");
  requestAnimationFrame(function () {
    if (heroRules) heroRules.classList.add("in");
    if (heroTitle) setTimeout(function () { heroTitle.classList.add("in"); }, 120);
  });
  $$("[data-count]").forEach(countUp);

  // ---- Migration globe (GetLayers Dot Globe, loaded only when the section is near) ----
  (function () {
    var track = $("[data-migration]"), box = $("[data-globe]");
    if (!track || !box) return;
    var legs = $$("[data-leg]", track);
    var desk = window.matchMedia("(min-width: 901px)");
    var canWebGL = (function () { try { var c = document.createElement("canvas"); return !!(window.WebGLRenderingContext && (c.getContext("webgl2") || c.getContext("webgl"))); } catch (e) { return false; } })();
    var sticky = function () { return desk.matches && !reduce && canWebGL; };
    var setSticky = function () { document.documentElement.classList.toggle("js-sticky", sticky()); };
    setSticky();
    var handle = null, played = false;
    function scrollProgress() {
      var r = track.getBoundingClientRect(), stick = $(".migration-sticky", track);
      var run = r.height - stick.offsetHeight;
      return run > 0 ? Math.min(1, Math.max(0, -r.top / run)) : 1;
    }
    function legsFor(p) {
      var at = p < 0.36 ? 0 : p < 0.7 ? 1 : 2;
      legs.forEach(function (li, i) { li.classList.toggle("active", i === at); li.classList.toggle("done", i < at); });
    }
    function update() {
      if (!handle) return;
      if (sticky()) { var p = scrollProgress(); handle.setProgress(p); legsFor(p); }
    }
    function playThrough() {
      // Phones and tablets: no pinned scroll, the flight plays once when the globe is in view.
      if (played) return; played = true;
      if (reduce) { handle.setProgress(1); return; }
      var t0 = performance.now();
      (function step(now) {
        var k = Math.min(1, (now - t0) / 3200);
        handle.setProgress(k);
        if (k < 1) requestAnimationFrame(step);
      })(t0);
    }
    function start() {
      if (!window.RCGlobe) return;
      try {
        handle = window.RCGlobe.mount(box, $("canvas", box), { labels: { from: $("[data-globe-from]", box), to: $("[data-globe-to]", box) } });
      } catch (e) { return; }
      box.classList.add("live");
      if (sticky()) update();
      else { handle.setProgress(0); revealOnce(box, playThrough); }
      window.addEventListener("scroll", update, { passive: true });
      window.addEventListener("resize", function () { setSticky(); if (sticky()) update(); else if (played) handle.setProgress(1); else revealOnce(box, playThrough); });
    }
    if (!canWebGL || !("IntersectionObserver" in window)) return;
    var io = new IntersectionObserver(function (es) {
      if (!es[0].isIntersecting) return;
      io.disconnect();
      var sc = document.createElement("script");
      sc.src = "assets/js/globe.js";
      sc.onload = start;
      document.body.appendChild(sc);
    }, { rootMargin: "800px 0px" });
    io.observe(track);
  })();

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
