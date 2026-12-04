(function () {
  "use strict";

  var d = window.SITE_DATA;
  if (!d) return;

  var b = d.business || {};
  var l = d.labels || {};
  var app = document.getElementById("app");
  var bar = document.getElementById("action-bar");
  if (!app || !bar) return;

  /* ------------------------------------------------------------------ */
  /* helpers                                                            */
  /* ------------------------------------------------------------------ */

  function esc(value) {
    return String(value == null ? "" : value).replace(/[&<>"']/g, function (ch) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch];
    });
  }

  function isPlaceholder(value) {
    return /^\s*\[[^\]]+\]\s*$/.test(String(value == null ? "" : value));
  }

  function hasValue(value) {
    var v = String(value == null ? "" : value).trim();
    return !!v && !isPlaceholder(v);
  }

  function phoneHref(number) {
    var clean = String(number || "").replace(/[^\d+]/g, "");
    return clean.replace(/\D/g, "") ? "tel:" + clean : "";
  }

  function waHref(message) {
    var digits = String(b.whatsapp || "").replace(/\D/g, "");
    if (!digits) return "";
    return "https://wa.me/" + digits + "?text=" + encodeURIComponent(message || b.whatsappMessage || "");
  }

  function external(href, inner, cls, label) {
    if (!href) return "";
    return '<a class="' + cls + '" href="' + esc(href) + '" target="_blank" rel="noopener noreferrer"' +
      (label ? ' aria-label="' + esc(label) + '"' : "") + ">" + inner + "</a>";
  }

  var svgOpen = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">';

  function icon(name, filled) {
    var paths = {
      phone: '<path d="M6.6 3h3l1.2 4-2 1.4a12 12 0 0 0 5.8 5.8l1.4-2 4 1.2v3a2 2 0 0 1-2.2 2A16 16 0 0 1 4.6 5.2 2 2 0 0 1 6.6 3Z"/>',
      whatsapp: '<path d="M20.5 11.7a8.2 8.2 0 0 1-11.9 7.3L4 20l1.1-4.4a8.2 8.2 0 1 1 15.4-3.9Z"/><path d="M9.3 9c.2 2.9 2.4 5.1 5.3 5.3l.9-1.5-2-.9-.9.9c-1.1-.5-1.9-1.3-2.4-2.4l.9-.9-.9-2-1.6.6Z"/>',
      clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 1.8"/>',
      pin: '<path d="M12 21s7-6.1 7-11a7 7 0 1 0-14 0c0 4.9 7 11 7 11Z"/><circle cx="12" cy="10" r="2.4"/>',
      arrow: '<path d="M5 12h14M13.5 6.5 19 12l-5.5 5.5"/>',
      menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
      close: '<path d="M6 6l12 12M18 6 6 18"/>',
      tube: '<path d="M9 3h6M10 3v13a2 2 0 0 0 4 0V3"/><path d="M10 11h4"/>',
      home: '<path d="M4 11 12 4l8 7v9a1 1 0 0 1-1 1h-4.5v-6h-5v6H5a1 1 0 0 1-1-1z"/>',
      package: '<path d="M12 3.2 20 7.5v9L12 20.8 4 16.5v-9L12 3.2Z"/><path d="M4 7.5l8 4.3 8-4.3M12 11.8v9"/>',
      report: '<path d="M7 3.5h6.5L18 8v12.5H7z"/><path d="M13.5 3.5V8H18M10 12.5h5M10 16h5"/>',
      clockSmall: '<circle cx="12" cy="12" r="8.5"/><path d="M12 8v4.5l2.5 1.5"/>',
      external: '<path d="M8 16 16 8M9.5 8H16v6.5"/>',
      star: '<path d="M12 3.6l2.5 5.2 5.6.8-4 4 1 5.6-5.1-2.7-5.1 2.7 1-5.6-4-4 5.6-.8L12 3.6Z"/>',
      plus: '<path d="M12 5.5v13M5.5 12h13"/>',
      check: '<path d="m5 12.5 4.5 4.5L19 7"/>'
    };
    var body = paths[name] || paths.check;
    if (filled) {
      return '<svg viewBox="0 0 24 24" fill="currentColor" stroke="none" aria-hidden="true">' + body + "</svg>";
    }
    return svgOpen + body + "</svg>";
  }

  /* ------------------------------------------------------------------ */
  /* hours                                                              */
  /* ------------------------------------------------------------------ */

  var hours = Array.isArray(d.hours) ? d.hours : [];

  function toMinutes(value) {
    var p = String(value || "0:0").split(":");
    return (parseInt(p[0], 10) || 0) * 60 + (parseInt(p[1], 10) || 0);
  }

  function fmtTime(value) {
    var p = String(value || "0:0").split(":");
    var h = parseInt(p[0], 10) || 0;
    var m = parseInt(p[1], 10) || 0;
    var suffix = h >= 12 ? "PM" : "AM";
    return (h % 12 || 12) + ":" + String(m).padStart(2, "0") + " " + suffix;
  }

  function slotsText(day) {
    if (!day || !day.slots || !day.slots.length) return "Closed";
    return day.slots.map(function (s) {
      return fmtTime(s.start) + " – " + fmtTime(s.end);
    }).join(" · ");
  }

  function nowLocal() {
    var date = new Date();
    try {
      var parts = new Intl.DateTimeFormat("en-GB", {
        timeZone: b.timezone || "Asia/Kolkata",
        weekday: "short", hour: "2-digit", minute: "2-digit", hourCycle: "h23"
      }).formatToParts(date);
      var map = {};
      parts.forEach(function (p) { map[p.type] = p.value; });
      var order = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
      var idx = order.indexOf(map.weekday);
      if (idx > -1) {
        return { day: idx, mins: (parseInt(map.hour, 10) % 24) * 60 + parseInt(map.minute, 10) };
      }
    } catch (e) { /* fall back to device time */ }
    return { day: (date.getDay() + 6) % 7, mins: date.getHours() * 60 + date.getMinutes() };
  }

  function isOpenNow() {
    var now = nowLocal();
    var today = hours[now.day];
    if (!today || !today.slots || !today.slots.length) return false;
    return today.slots.some(function (s) {
      return now.mins >= toMinutes(s.start) && now.mins < toMinutes(s.end);
    });
  }

  function todaySlots() {
    return slotsText(hours[nowLocal().day] || { slots: [] });
  }

  function dayByName(name) {
    for (var i = 0; i < hours.length; i++) {
      if (hours[i].day === name) return hours[i];
    }
    return null;
  }

  function earliestOpening() {
    var first = null;
    hours.forEach(function (day) {
      (day.slots || []).forEach(function (s) {
        if (first === null || toMinutes(s.start) < toMinutes(first)) first = s.start;
      });
    });
    return first || "07:00";
  }

  /* ------------------------------------------------------------------ */
  /* links                                                              */
  /* ------------------------------------------------------------------ */

  var callLink = phoneHref(b.phone);
  var waLink = waHref(b.whatsappMessage);
  var mapLink = b.mapLink || "";
  var reviewsLink = b.reviewsLink || "";

  var navItems = [
    ["#services", l.navServices],
    ["#visit", l.navVisit],
    ["#faq", l.navFaq]
  ].filter(function (item) { return item[1]; });

  var navLinks = navItems.map(function (item) {
    return '<a href="' + item[0] + '">' + esc(item[1]) + "</a>";
  }).join("");

  var brandMark = '<span class="brand__mark"><img src="images/mark.png" width="44" height="44" alt=""></span>';

  var openLabel = isOpenNow() ? l.openNow : l.closedNow;

  var skipLink = document.querySelector(".skip-link");
  if (skipLink && l.skip) skipLink.textContent = l.skip;

  /* keep head metadata in step with data.js */
  (function headMeta() {
    var meta = d.meta || {};
    if (meta.language) document.documentElement.lang = meta.language;
    if (meta.title) document.title = meta.title;
    if (meta.description) {
      var desc = document.querySelector('meta[name="description"]');
      if (desc) desc.setAttribute("content", meta.description);
    }
    if (meta.themeColor) {
      var theme = document.querySelector('meta[name="theme-color"]');
      if (theme) theme.setAttribute("content", meta.themeColor);
    }
  })();

  /* ------------------------------------------------------------------ */
  /* page                                                               */
  /* ------------------------------------------------------------------ */

  var html = "";

  html += '<header class="site-header" id="site-header"><div class="wrap">' +
    '<nav class="header-nav" aria-label="Primary">' +
    '<a class="brand" href="#top">' + brandMark +
    '<span class="brand__text"><span class="brand__name">' + esc(b.name) + "</span>" +
    '<span class="brand__sub">' + esc(b.descriptor) + "</span></span></a>" +
    '<div class="site-nav" id="site-nav">' + navLinks + "</div>" +
    '<div class="header-cta">' +
    (waLink
      ? external(waLink, icon("whatsapp") + "<span>" + esc(l.whatsapp) + "</span>", "btn btn--primary")
      : "") +
    "</div>" +
    '<button class="nav-toggle" type="button" aria-expanded="false" aria-controls="site-nav" aria-label="' + esc(l.menu) + '">' +
    icon("menu") + "</button>" +
    "</nav></div></header>";

  html += '<main id="main">';

  /* ---------- hero ---------- */
  html += '<section class="hero" id="top"><div class="wrap hero__inner">' +
    '<div class="hero__text" data-reveal>' +
    '<p class="hero__eyebrow">' + esc(d.hero.eyebrow) + "</p>" +
    "<h1>" + esc(d.hero.headline) + "</h1>" +
    '<p class="hero__lead">' + esc(d.hero.lead) + "</p>" +
    '<div class="hero__meta">' +
    (hasValue(b.rating) && hasValue(b.reviewCount)
      ? "<span>" + icon("star", true) + esc(b.rating) + " on " + esc(b.ratingSource) + " (" + esc(b.reviewCount) + " " + esc(l.reviewsWord) + ")</span>"
      : "") +
    "<span>" + icon("clock") + esc(l.opensAt) + " " + esc(fmtTime(earliestOpening())) + "</span>" +
    "<span>" + icon("pin") + esc(b.locality) + "</span>" +
    "</div>" +
    '<div class="btn-row">' +
    (waLink ? external(waLink, icon("whatsapp") + "<span>" + esc(d.hero.primaryCta) + "</span>", "btn btn--primary") : "") +
    (callLink ? '<a class="btn btn--secondary" href="' + esc(callLink) + '">' + icon("phone") + "<span>" + esc(d.hero.secondaryCta) + "</span></a>" : "") +
    "</div></div>" +

    '<div class="hero__media" data-reveal>' +
    '<article class="slip" aria-label="Centre details">' +
    '<div class="slip__top"><span class="slip__lab">' + esc(l.slipLab) + "</span>" +
    '<span class="slip__tag">' + esc(l.slipPsc) + "</span></div>" +
    '<div class="slip__body">' +
    '<dl class="slip__row"><dt>' + esc(l.centre) + "</dt><dd>" + esc(b.name) + "</dd></dl>" +
    '<dl class="slip__row"><dt>' + esc(l.where) + "</dt><dd>" + esc(b.locality) + "</dd></dl>" +
    '<dl class="slip__row"><dt>' + esc(l.today) + "</dt><dd data-today-slots>" + esc(todaySlots()) + "</dd></dl>" +
    '<dl class="slip__row"><dt>' + esc(l.sun) + "</dt><dd>" + esc(slotsText(dayByName("Sunday"))) + "</dd></dl>" +
    '<dl class="slip__row"><dt>' + esc(l.onGoogle) + "</dt><dd>" + esc(b.rating) + " " + icon("star", true) + " <em>(" + esc(b.reviewCount) + " " + esc(l.reviewsWord) + ")</em></dd></dl>" +
    "</div>" +
    '<div class="slip__foot"><span class="status ' + (isOpenNow() ? "is-open" : "is-closed") + '" data-open-now>' + esc(openLabel) + "</span>" +
    '<span class="slip__code">' + esc(b.plusCode) + "</span></div>" +
    '<div class="slip__barcode" aria-hidden="true"></div>' +
    "</article>" +
    "</div></div></section>";

  /* ---------- steps ---------- */
  html += '<section class="section steps" id="how"><div class="wrap">' +
    '<div class="section__head" data-reveal>' +
    '<p class="eyebrow">' + esc(d.steps.eyebrow) + "</p>" +
    "<h2>" + esc(d.steps.title) + "</h2>" +
    '<p class="section__lead">' + esc(d.steps.lead) + "</p></div>" +
    '<ol class="steps__list" data-reveal>' +
    d.steps.items.map(function (item, i) {
      return '<li class="steps__item"><span class="steps__num">0' + (i + 1) + "</span>" +
        "<h3>" + esc(item.title) + "</h3><p>" + esc(item.text) + "</p></li>";
    }).join("") +
    "</ol></div></section>";

  /* ---------- services ---------- */
  html += '<section class="section services" id="services"><div class="wrap">' +
    '<div class="section__head" data-reveal>' +
    '<p class="eyebrow">' + esc(d.services.eyebrow) + "</p>" +
    "<h2>" + esc(d.services.title) + "</h2>" +
    '<p class="section__lead">' + esc(d.services.lead) + "</p></div>" +
    '<div class="services__grid">' +
    d.services.items.map(function (s, i) {
      var itemWa = waHref(s.message);
      return '<article class="service" data-reveal style="transition-delay:' + (i * 60) + 'ms">' +
        '<span class="service__icon">' + icon(s.icon) + "</span>" +
        "<h3>" + esc(s.title) + "</h3>" +
        "<p>" + esc(s.text) + "</p>" +
        (itemWa
          ? external(itemWa, esc(l.askWhatsApp) + icon("arrow"), "service__link", l.askWhatsApp + ": " + s.title)
          : "") +
        "</article>";
    }).join("") +
    "</div></div></section>";

  /* ---------- why ---------- */
  if (d.reasons && d.reasons.items && d.reasons.items.length) {
    html += '<section class="section why"><div class="wrap">' +
      '<div class="section__head" data-reveal>' +
      '<p class="eyebrow">' + esc(d.reasons.eyebrow) + "</p>" +
      "<h2>" + esc(d.reasons.title) + "</h2></div>" +
      '<div class="why__grid">' +
      d.reasons.items.map(function (r, i) {
        return '<div class="why__item" data-reveal style="transition-delay:' + (i * 80) + 'ms">' +
          '<span class="why__num">0' + (i + 1) + "</span>" +
          "<h3>" + esc(r.title) + "</h3><p>" + esc(r.text) + "</p></div>";
      }).join("") +
      "</div></div></section>";
  }

  /* ---------- reviews ---------- */
  html += '<section class="section reviews" id="reviews"><div class="wrap">' +
    '<div class="section__head" data-reveal>' +
    '<p class="eyebrow">' + esc(d.reviews.eyebrow) + "</p>" +
    "<h2>" + esc(d.reviews.title) + "</h2>" +
    '<p class="section__lead">' + esc(d.reviews.lead) + "</p></div>" +
    '<div class="reviews__grid" data-reveal>' +
    '<div class="rating">' +
    '<span class="rating__score">' + esc(b.rating) + "</span>" +
    "<span>" +
    '<span class="rating__stars" aria-hidden="true">' +
    new Array(5).join().split(",").map(function () { return icon("star", true); }).join("") +
    "</span>" +
    '<span class="rating__copy"><strong>' + esc(b.reviewCount) + " " + esc(l.reviewsWord) + ' on ' + esc(b.ratingSource) + "</strong>" +
    " Average from the centre's Google listing</span></span>" +
    (reviewsLink ? external(reviewsLink, esc(l.readReviews) + icon("external"), "", "") : "") +
    "</div>" +
    d.reviews.items.map(function (r) {
      return '<article class="review">' +
        '<span class="review__tag">' + esc(l.placeholder) + "</span>" +
        "<p>" + esc(r.text) + "</p>" +
        "<footer><strong>" + esc(r.name) + "</strong>" + esc(r.meta) + "</footer>" +
        "</article>";
    }).join("") +
    "</div></div></section>";

  /* ---------- visit ---------- */
  html += '<section class="section visit" id="visit"><div class="wrap">' +
    '<div class="section__head" data-reveal>' +
    '<p class="eyebrow">' + esc(d.visit.eyebrow) + "</p>" +
    "<h2>" + esc(d.visit.title) + "</h2>" +
    '<p class="section__lead">' + esc(d.visit.lead) + "</p></div>" +
    '<div class="visit__grid">' +
    '<div class="visit__copy" data-reveal>' +
    '<p class="visit__address"><strong>' + esc(b.name) + "</strong><br>" + esc(b.address) + "</p>" +
    '<ul class="areas">' + (b.areas || []).map(function (a) { return "<li>" + esc(a) + "</li>"; }).join("") + "</ul>" +
    '<p class="areas__note">' + esc(d.visit.areasNote) + "</p>" +
    '<div class="hours"><div class="hours__head"><h3>' + esc(l.hoursTitle) + "</h3>" +
    '<span class="status ' + (isOpenNow() ? "is-open" : "is-closed") + '" data-open-now>' + esc(openLabel) + "</span></div>" +
    hours.map(function (day, i) {
      var now = nowLocal();
      return '<dl class="hours__row' + (i === now.day ? " is-today" : "") + '">' +
        "<dt>" + esc(day.day) + "</dt>" +
        "<dd>" + esc(slotsText(day)) + "</dd></dl>";
    }).join("") +
    "</div>" +
    '<div class="btn-row">' +
    (callLink ? '<a class="btn btn--primary" href="' + esc(callLink) + '">' + icon("phone") + "<span>" + esc(b.phone) + "</span></a>" : "") +
    (waLink ? external(waLink, icon("whatsapp") + "<span>" + esc(l.whatsapp) + "</span>", "btn btn--secondary") : "") +
    "</div></div>" +

    '<div class="map-card" data-reveal>' +
    (b.mapEmbed
      ? '<iframe src="' + esc(b.mapEmbed) + '" title="' + esc(d.visit.mapTitle) + '" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe>'
      : "") +
    '<div class="map-card__foot"><span>' + esc(b.plusCode) + "</span>" +
    (mapLink ? external(mapLink, icon("pin") + esc(l.directions), "service__link", l.directions) : "") +
    "</div></div>" +
    "</div></div></section>";

  /* ---------- faq ---------- */
  html += '<section class="section faq" id="faq"><div class="wrap">' +
    '<div class="section__head" data-reveal>' +
    '<p class="eyebrow">' + esc(d.faq.eyebrow) + "</p>" +
    "<h2>" + esc(d.faq.title) + "</h2></div>" +
    '<div class="faq__list" data-reveal>' +
    d.faq.items.map(function (q) {
      return "<details><summary>" + esc(q.q) +
        '<span class="faq__icon" aria-hidden="true">' + icon("plus") + "</span></summary>" +
        "<p>" + esc(q.a) + "</p></details>";
    }).join("") +
    "</div></div></section>";

  html += "</main>";

  /* ---------- footer ---------- */
  html += '<footer class="footer"><div class="wrap footer__grid">' +
    '<div class="footer__brand">' +
    '<a class="brand" href="#top">' + brandMark +
    '<span class="brand__text"><span class="brand__name">' + esc(b.name) + "</span>" +
    '<span class="brand__sub">' + esc(b.descriptor) + "</span></span></a>" +
    "<p>" + esc(b.tagline) + "</p>" +
    "</div>" +
    '<nav aria-label="' + esc(l.footerExplore) + '"><h3>' + esc(l.footerExplore) + "</h3>" +
    navItems.map(function (item) { return '<a href="' + item[0] + '">' + esc(item[1]) + "</a>"; }).join("") +
    "</nav>" +
    '<div><h3>' + esc(l.footerContact) + "</h3>" +
    "<address>" + esc(b.address) + "</address>" +
    (callLink ? '<a href="' + esc(callLink) + '">' + esc(b.phone) + "</a>" : "") +
    (waLink ? external(waLink, esc(l.whatsapp), "", "") : "") +
    "</div>" +
    '<p class="footer__note">' + esc(b.licenceNote) + "</p>" +
    '<p class="footer__credit">' + esc(b.credit) + "</p>" +
    "</div></footer>";

  app.innerHTML = html;

  /* ---------- sticky bar ---------- */
  bar.innerHTML =
    (callLink
      ? '<a class="btn btn--primary" href="' + esc(callLink) + '">' + icon("phone") + "<span>" + esc(l.call) + "</span></a>"
      : "") +
    (waLink
      ? external(waLink, icon("whatsapp") + "<span>" + esc(l.whatsapp) + "</span>", "btn btn--secondary")
      : "");

  /* ---------- structured data, verified values only ---------- */
  (function schema() {
    if (!hasValue(b.name) || !hasValue(b.address)) return;
    var days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
    var spec = [];
    hours.forEach(function (day, i) {
      (day.slots || []).forEach(function (s) {
        spec.push({
          "@type": "OpeningHoursSpecification",
          dayOfWeek: days[i],
          opens: s.start,
          closes: s.end
        });
      });
    });
    var ld = {
      "@context": "https://schema.org",
      "@type": "MedicalBusiness",
      name: b.name,
      description: b.tagline,
      telephone: String(b.phone || "").replace(/[^\d+]/g, ""),
      address: {
        "@type": "PostalAddress",
        streetAddress: b.street || b.address,
        addressLocality: "Bardhaman",
        addressRegion: b.state,
        postalCode: b.pin,
        addressCountry: "IN"
      },
      hasMap: b.mapLink,
      sameAs: b.drLalLink ? [b.drLalLink] : undefined,
      openingHoursSpecification: spec
    };
    var tag = document.createElement("script");
    tag.type = "application/ld+json";
    tag.textContent = JSON.stringify(ld);
    document.head.appendChild(tag);
  })();

  /* ------------------------------------------------------------------ */
  /* behaviour                                                          */
  /* ------------------------------------------------------------------ */

  var header = document.getElementById("site-header");
  function onScroll() {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 8);
  }
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  var nav = document.getElementById("site-nav");
  var toggle = document.querySelector(".nav-toggle");
  function setNav(open, focusToggle) {
    if (!nav || !toggle) return;
    nav.classList.toggle("is-open", open);
    document.body.classList.toggle("is-locked", open);
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
    toggle.setAttribute("aria-label", open ? l.close : l.menu);
    toggle.innerHTML = icon(open ? "close" : "menu");
    if (open) {
      var first = nav.querySelector("a");
      if (first) first.focus({ preventScroll: true });
    } else if (focusToggle) {
      toggle.focus({ preventScroll: true });
    }
  }
  if (nav && toggle) {
    toggle.addEventListener("click", function () {
      setNav(toggle.getAttribute("aria-expanded") !== "true");
    });
    nav.addEventListener("click", function (e) {
      if (e.target.closest && e.target.closest("a")) setNav(false);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && nav.classList.contains("is-open")) setNav(false, true);
    });
    document.addEventListener("click", function (e) {
      if (!e.target.closest || !e.target.closest(".site-header")) setNav(false);
    });
  }

  /* open / closed label, refreshed every minute */
  function refreshStatus() {
    var open = isOpenNow();
    var text = open ? l.openNow : l.closedNow;
    Array.prototype.forEach.call(document.querySelectorAll("[data-open-now]"), function (node) {
      node.textContent = text;
      node.className = "status " + (open ? "is-open" : "is-closed");
    });
    var slots = document.querySelector("[data-today-slots]");
    if (slots) slots.textContent = todaySlots();
  }
  refreshStatus();
  window.setInterval(refreshStatus, 60000);

  /* restrained reveal */
  var nodes = app.querySelectorAll("[data-reveal]");
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if ("IntersectionObserver" in window && !reduce) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        io.unobserve(entry.target);
      });
    }, { threshold: 0.08, rootMargin: "0px 0px -36px 0px" });
    Array.prototype.forEach.call(nodes, function (n) { io.observe(n); });
  } else {
    Array.prototype.forEach.call(nodes, function (n) { n.classList.add("is-visible"); });
  }
})();
