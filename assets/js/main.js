/* ==========================================================================
   main.js: renders content from clinic-data.js and adds interactivity.
   You normally do NOT need to edit this file; change clinic-data.js instead.
   ========================================================================== */
(function () {
  "use strict";

  var D = window.CLINIC_DATA;
  if (!D) return; // clinic-data.js missing: the static fallback content stays visible

  /* ------------------------------------------------------------ helpers */
  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };

  function esc(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }

  // Lucide-style outline icons (MIT), inlined so there are no external requests.
  var ICONS = {
    phone: '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/>',
    calendar: '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
    clock: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
    "map-pin": '<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',
    map: '<path d="M14.1 6.1 9.9 3.9a2 2 0 0 0-1.8 0L3.6 6.2A1 1 0 0 0 3 7.1v12.5a1 1 0 0 0 1.4.9l3.7-1.9a2 2 0 0 1 1.8 0l4.2 2.1a2 2 0 0 0 1.8 0l4.5-2.3a1 1 0 0 0 .6-.9V4.9a1 1 0 0 0-1.4-.9l-3.7 1.9a2 2 0 0 1-1.8 0Z"/><path d="M15 6v15M9 3v15"/>',
    navigation: '<path d="m3 11 19-9-9 19-2-8-8-2z"/>',
    mail: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>',
    award: '<circle cx="12" cy="8" r="6"/><path d="M15.48 12.89 17 22l-5-3-5 3 1.52-9.11"/>',
    users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',
    shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10"/><path d="m9 12 2 2 4-4"/>',
    heart: '<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>',
    baby: '<path d="M9 12h.01M15 12h.01M10 16c.5.3 1.2.5 2 .5s1.5-.2 2-.5"/><path d="M19 6.3a9 9 0 0 1 1.8 3.9 2 2 0 0 1 0 3.6 9 9 0 0 1-17.6 0 2 2 0 0 1 0-3.6A9 9 0 0 1 12 3c2 0 3.5 1.1 3.5 2.5s-.9 2.5-2 2.5c-.8 0-1.5-.4-1.5-1"/>',
    growth: '<path d="M22 7 13.5 15.5l-5-5L2 17"/><path d="M16 7h6v6"/>',
    syringe: '<path d="m18 2 4 4M17 7l3-3M19 9 8.7 19.3a2.4 2.4 0 0 1-3.4 0l-.6-.6a2.4 2.4 0 0 1 0-3.4L15 5M9 11l4 4M5 19l-3 3M14 4l6 6"/>',
    thermometer: '<path d="M14 4v10.54a4 4 0 1 1-4 0V4a2 2 0 0 1 4 0Z"/>',
    brain: '<path d="M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z"/><path d="M12 5a3 3 0 1 1 5.997.125 4 4 0 0 1 2.526 5.77 4 4 0 0 1-.556 6.588A4 4 0 1 1 12 18Z"/><path d="M15 13a4.5 4.5 0 0 1-3-4 4.5 4.5 0 0 1-3 4"/>',
    apple: '<path d="M12 20.94c1.5 0 2.75 1.06 4 1.06 3 0 6-8 6-12.22A4.91 4.91 0 0 0 17 5c-2.22 0-4 1.44-5 2-1-.56-2.78-2-5-2a4.78 4.78 0 0 0-5 4.78C2 14 5 22 8 22c1.25 0 2.5-1.06 4-1.06Z"/><path d="M10 2c1 .5 2 2 2 5"/>',
    stethoscope: '<path d="M11 2v2M5 2v2M5 3H4a2 2 0 0 0-2 2v4a6 6 0 0 0 12 0V5a2 2 0 0 0-2-2h-1"/><path d="M8 15a6 6 0 0 0 12 0v-3"/><circle cx="20" cy="10" r="2"/>',
    hospital: '<path d="M12 6v4M14 14h-4M14 18h-4M14 8h-4"/><path d="M18 12h2a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-9a2 2 0 0 1 2-2h2"/><path d="M18 22V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v18"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
    "chevron-down": '<path d="m6 9 6 6 6-6"/>',
    alert: '<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><path d="M12 9v4M12 17h.01"/>',
    info: '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/>',
    clipboard: '<rect x="8" y="2" width="8" height="4" rx="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="m9 14 2 2 4-4"/>',
    quote: '<path d="M3 21c3 0 7-1 7-8V5c0-1.25-.76-2.02-2-2H4c-1.25 0-2 .75-2 1.97V11c0 1.25.75 2 2 2 1 0 1 0 1 1v1c0 1-1 2-2 2s-1 .01-1 1.03V20c0 1 0 1 1 1z"/><path d="M15 21c3 0 7-1 7-8V5c0-1.25-.76-2.02-2-2h-4c-1.25 0-2 .75-2 1.97V11c0 1.25.75 2 2 2h.75c0 2.25.25 4-2.75 4v3c0 1 0 1 1 1z"/>',
    send: '<path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/>',
    "arrow-up": '<path d="m5 12 7-7 7 7M12 19V5"/>',
    whatsapp: '<path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21"/><path d="M9 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1a5 5 0 0 0 5 5h1a.5.5 0 0 0 0-1h-1a.5.5 0 0 0 0 1"/>',
  };

  function icon(name, cls) {
    var body = ICONS[name] || ICONS.heart;
    return '<svg class="icon ' + (cls || "") + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' + body + "</svg>";
  }

  function digits(s) { return String(s || "").replace(/\D/g, ""); }
  function intl(num) {
    var d = digits(num);
    return d.length === 10 ? (D.contact.countryCode || "91") + d : d;
  }
  function fmtPhone(num) {
    var d = digits(num);
    if (d.length === 10) return "+" + (D.contact.countryCode || "91") + " " + d.slice(0, 5) + " " + d.slice(5);
    return num;
  }
  function uniq(arr) {
    var seen = {};
    return (arr || []).filter(function (x) { var k = digits(x); if (!k || seen[k]) return false; seen[k] = 1; return true; });
  }
  function toMin(hhmm) { var p = hhmm.split(":"); return +p[0] * 60 + +p[1]; }
  function fmtTime(mins) {
    var h = Math.floor(mins / 60), m = mins % 60, ap = h >= 12 ? "pm" : "am";
    var h12 = h % 12 || 12;
    return h12 + ":" + (m < 10 ? "0" : "") + m + " " + ap;
  }
  function rangeText(d) { return fmtTime(toMin(d.open)) + " – " + fmtTime(toMin(d.close)); }

  /* ---------------------------------------------------- computed values */
  var phones = uniq(D.contact.phones);
  var primaryPhone = phones[0] || D.contact.whatsapp;
  var waNumber = intl(D.contact.whatsapp || primaryPhone);
  var addr = D.contact.address;
  var addressParts = [addr.line1, addr.line2, [addr.district, addr.state].filter(Boolean).join(", ") + (addr.pin ? " – " + addr.pin : "")].filter(Boolean);
  var mapsUrl = D.contact.mapsUrl || "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(D.contact.mapsQuery || addressParts.join(", "));
  var DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  var hoursByDay = {};
  D.hours.forEach(function (h) { hoursByDay[h.day] = h; });

  // Group consecutive days with identical timings: "Mon – Sat"
  function groupedHours() {
    var out = [];
    D.hours.forEach(function (h) {
      var key = h.closed ? "closed:" + (h.note || "") : h.open + "-" + h.close;
      var last = out[out.length - 1];
      if (last && last.key === key) last.days.push(h.day);
      else out.push({ key: key, days: [h.day], h: h });
    });
    return out.map(function (g) {
      var a = g.days[0].slice(0, 3), b = g.days[g.days.length - 1].slice(0, 3);
      return { label: g.days.length > 1 ? a + "–" + b : a, text: g.h.closed ? (g.h.note || "Closed") : rangeText(g.h) };
    });
  }
  var groups = groupedHours();
  var openGroup = groups.filter(function (g) { return !/appoint|closed/i.test(g.text); })[0] || groups[0];

  var V = {
    clinicName: D.clinic.name,
    tagline: D.clinic.tagline,
    heroEyebrow: D.clinic.heroEyebrow,
    heroTitle: D.clinic.heroTitle,
    heroText: D.clinic.heroText,
    doctorName: D.doctor.name,
    doctorShort: D.doctor.name + ", " + D.doctor.qualifications.split(" ")[0],
    doctorQuals: D.doctor.qualifications,
    doctorDegrees: D.doctor.degrees || D.doctor.qualifications,
    doctorAffiliation: (D.doctor.affiliations || [])[0] || "",
    doctorRole: D.doctor.role,
    doctorReg: D.doctor.registration,
    languages: (D.doctor.languages || []).join(", "),
    phoneDisplay: fmtPhone(primaryPhone),
    phoneDisplayAll: phones.map(fmtPhone).join(" / "),
    whatsappDisplay: fmtPhone(D.contact.whatsapp || primaryPhone),
    email: D.contact.email,
    hoursShort: openGroup ? openGroup.label + " · " + openGroup.text : "",
    emergencyMessage: D.emergency.message,
    vaxDisclaimer: D.vaccinationDisclaimer,
  };
  var VHTML = { addressBlock: addressParts.map(esc).join("<br />") };
  var HREF = {
    tel: "tel:+" + intl(primaryPhone),
    whatsapp: "https://wa.me/" + waNumber + "?text=" + encodeURIComponent("Hello, I would like to book an appointment at " + D.clinic.name + "."),
    mailto: "mailto:" + D.contact.email,
    maps: mapsUrl,
  };

  /* ---------------------------------------------------------- rendering */
  function renderBindings() {
    $$("[data-v]").forEach(function (el) { var v = V[el.getAttribute("data-v")]; if (v != null) el.textContent = v; });
    $$("[data-hide-empty]").forEach(function (el) { el.hidden = !V[el.getAttribute("data-hide-empty")]; });
    // Avoid repeating the role when the hospital line already starts with it
    var heroRole = $("#hero-role");
    if (heroRole && V.doctorAffiliation && V.doctorAffiliation.toLowerCase().indexOf(V.doctorRole.toLowerCase()) === 0) heroRole.hidden = true;
    $$("[data-v-html]").forEach(function (el) { var v = VHTML[el.getAttribute("data-v-html")]; if (v != null) el.innerHTML = v; });
    $$("[data-href]").forEach(function (el) { var v = HREF[el.getAttribute("data-href")]; if (v) el.setAttribute("href", v); });
    $("#year").textContent = new Date().getFullYear();
  }

  function renderIcons(root) {
    $$("[data-icon]", root).forEach(function (el) {
      if (el.firstElementChild) return;
      el.insertAdjacentHTML("afterbegin", icon(el.getAttribute("data-icon")));
    });
  }

  function renderTrust() {
    $("#trust-list").innerHTML = D.trust.map(function (t) {
      return '<li class="trust-item"><span class="trust-icon">' + icon(t.icon) + "</span><span><strong>" + esc(t.title) + "</strong><span>" + esc(t.text) + "</span></span></li>";
    }).join("");
  }

  // Doctor photo (or a styled placeholder if doctor.photo is empty)
  function photoHTML(eager) {
    var d = D.doctor;
    if (d.photo) {
      return '<img src="' + esc(d.photo) + '" alt="' + esc(d.photoAlt) + '" width="800" height="1000" decoding="async"' +
        (eager ? ' fetchpriority="high"' : ' loading="lazy"') + " />";
    }
    var initials = d.name.replace(/^Dr\.?\s*/i, "").split(/\s+/).map(function (w) { return w[0]; }).join("").slice(0, 2).toUpperCase();
    return '<div class="photo-placeholder" role="img" aria-label="Photo placeholder for ' + esc(d.name) + '">' +
      '<svg viewBox="0 0 200 250" aria-hidden="true" focusable="false"><circle cx="100" cy="92" r="44" fill="#C9E4DA"/>' +
      '<path d="M22 250c4-52 38-84 78-84s74 32 78 84Z" fill="#C9E4DA"/>' +
      '<path d="M70 176c-6 22 0 40 14 46m46-46c6 22 0 40-14 46" fill="none" stroke="#2E7D6B" stroke-width="5" stroke-linecap="round"/>' +
      '<circle cx="84" cy="224" r="7" fill="#2E7D6B"/></svg>' +
      '<span class="photo-initials" aria-hidden="true">' + esc(initials) + "</span>" +
      '<span class="photo-note" aria-hidden="true">Doctor photo coming soon</span></div>';
  }

  function renderDoctor() {
    var d = D.doctor;
    var c = D.clinic;
    $("#hero-photo").innerHTML = c.heroImage
      ? '<img src="' + esc(c.heroImage) + '" alt="' + esc(c.heroImageAlt || "") + '" width="800" height="1000" decoding="async" fetchpriority="high" />'
      : photoHTML(true);
    $("#doctor-photo").innerHTML = photoHTML(false) +
      '<figcaption class="photo-badge"><strong>' + esc(d.experience) + "</strong> caring for children</figcaption>";
    $("#doctor-philosophy").innerHTML = d.philosophy.map(function (p) { return "<p>" + esc(p) + "</p>"; }).join("");
    var li = function (x) { return "<li>" + icon("check") + "<span>" + esc(x) + "</span></li>"; };
    $("#doctor-credentials").innerHTML = d.credentials.map(li).join("");
    $("#doctor-affiliations").innerHTML = d.affiliations.map(li).join("");
  }

  function renderServices() {
    $("#services-grid").innerHTML = D.services.map(function (s) {
      return '<li class="service-card"><span class="service-icon">' + icon(s.icon) + "</span>" +
        "<h3>" + esc(s.title) + "</h3><p>" + esc(s.text) + "</p>" +
        (s.points && s.points.length ? '<ul class="service-points" role="list">' + s.points.map(function (p) { return "<li>" + icon("check") + esc(p) + "</li>"; }).join("") + "</ul>" : "") +
        "</li>";
    }).join("");
  }

  /* Current time in the clinic's time zone (works for visitors anywhere) */
  function clinicNow() {
    var parts = {};
    try {
      new Intl.DateTimeFormat("en-US", { timeZone: D.timeZone || "Asia/Kolkata", weekday: "long", hour: "2-digit", minute: "2-digit", year: "numeric", month: "2-digit", day: "2-digit", hourCycle: "h23" })
        .formatToParts(new Date()).forEach(function (p) { parts[p.type] = p.value; });
    } catch (e) {
      var n = new Date();
      parts = { weekday: DAYS[n.getDay()], hour: String(n.getHours()), minute: String(n.getMinutes()), year: String(n.getFullYear()), month: String(n.getMonth() + 1), day: String(n.getDate()) };
    }
    return {
      day: parts.weekday,
      mins: (+parts.hour % 24) * 60 + +parts.minute,
      iso: parts.year + "-" + ("0" + parts.month).slice(-2) + "-" + ("0" + parts.day).slice(-2),
    };
  }

  function openStatus() {
    var now = clinicNow(), today = hoursByDay[now.day];
    if (today && !today.closed) {
      var o = toMin(today.open), c = toMin(today.close);
      if (now.mins >= o && now.mins < c) return { state: "open", title: "Open now", text: "Closes at " + fmtTime(c) };
      if (now.mins < o) return { state: "soon", title: "Opens today", text: "at " + fmtTime(o) };
    }
    var idx = DAYS.indexOf(now.day);
    for (var i = 1; i <= 7; i++) {
      var dn = DAYS[(idx + i) % 7], h = hoursByDay[dn];
      if (h && !h.closed) {
        return {
          state: "closed",
          title: today && today.closed && today.note ? "Today: " + today.note : "Closed now",
          text: "Opens " + (i === 1 ? "tomorrow" : dn) + " at " + fmtTime(toMin(h.open)),
        };
      }
    }
    return { state: "closed", title: "Closed now", text: "" };
  }

  function renderHours() {
    var now = clinicNow();
    $("#hours-body").innerHTML = D.hours.map(function (h) {
      var isToday = h.day === now.day;
      return '<tr class="' + (isToday ? "is-today" : "") + (h.closed ? " is-closed" : "") + '"' + (isToday ? ' aria-current="date"' : "") + ">" +
        '<th scope="row">' + esc(h.day) + (isToday ? ' <span class="today-tag">Today</span>' : "") + "</th>" +
        "<td>" + (h.closed ? esc(h.note || "Closed") : esc(rangeText(h))) + "</td></tr>";
    }).join("");
    $("#footer-hours").innerHTML = groups.map(function (g) {
      return "<li><span>" + esc(g.label) + "</span><span>" + esc(g.text) + "</span></li>";
    }).join("");

    var st = openStatus();
    $$("[data-status-title]").forEach(function (el) { el.textContent = st.title; });
    $$("[data-status-text]").forEach(function (el) { el.textContent = st.text; });
    $$("[data-status-dot]").forEach(function (el) { el.className = "status-dot is-" + st.state; });
    $$("[data-status-pill]").forEach(function (el) { el.className = "status-pill is-" + st.state; el.title = st.text; });

    $("#emergency-numbers").innerHTML = (D.emergency.numbers || []).map(function (n) {
      return '<a class="em-num" href="tel:' + esc(digits(n.number)) + '">' + esc(n.label) + ": <strong>" + esc(n.number) + "</strong></a>";
    }).join(" ");
  }

  /* Accessible accordion (WAI-ARIA pattern) */
  function accordionHTML(prefix, items, openIndex) {
    return items.map(function (it, i) {
      var open = i === openIndex;
      var id = prefix + "-" + (i + 1);
      return '<div class="acc-item' + (open ? " is-open" : "") + '">' +
        '<h3 class="acc-heading"><button type="button" class="acc-trigger" id="' + id + '-btn" aria-expanded="' + open + '" aria-controls="' + id + '-panel">' +
        it.head + '<span class="acc-chevron">' + icon("chevron-down") + "</span></button></h3>" +
        '<div class="acc-panel" id="' + id + '-panel" role="region" aria-labelledby="' + id + '-btn"><div class="acc-panel-inner"><div class="acc-body">' + it.body + "</div></div></div></div>";
    }).join("");
  }

  function renderVaccines() {
    var items = D.vaccinations.map(function (v) {
      return {
        head: '<span class="vax-age">' + esc(v.age) + '</span><span class="vax-count">' + v.vaccines.length + " vaccine" + (v.vaccines.length > 1 ? "s" : "") + "</span>",
        body: '<ul class="vax-list" role="list">' + v.vaccines.map(function (x) { return "<li>" + icon("syringe") + esc(x) + "</li>"; }).join("") + "</ul>" +
          (v.note ? '<p class="small muted vax-note">' + esc(v.note) + "</p>" : ""),
      };
    });
    $("#vax-accordion").innerHTML = accordionHTML("vax", items, 0);
  }

  function renderTestimonials() {
    var section = $("#testimonials");
    if (!D.showTestimonials || !D.testimonials || !D.testimonials.length) {
      section.remove();
      return;
    }
    var stars = Array(5).join(".").split(".").map(function () {
      return '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01z"/></svg>';
    }).join("");
    $("#testimonials-grid").innerHTML = D.testimonials.map(function (t) {
      var initials = t.name.split(/\s+/).map(function (w) { return w[0]; }).join("").replace(/[^A-Za-z]/g, "").slice(0, 2);
      return '<li><figure class="testimonial"><span class="quote-mark">' + icon("quote") + "</span>" +
        '<p class="stars" role="img" aria-label="5 out of 5 stars">' + stars + "</p>" +
        "<blockquote><p>" + esc(t.quote) + "</p></blockquote>" +
        '<figcaption><span class="avatar" aria-hidden="true">' + esc(initials) + "</span><span><strong>" + esc(t.name) + "</strong><span>" + esc(t.relation) + "</span></span></figcaption></figure></li>";
    }).join("");
  }

  function renderFaqs() {
    var items = D.faqs.map(function (f) {
      return { head: '<span class="faq-q">' + esc(f.q) + "</span>", body: "<p>" + esc(f.a) + "</p>" };
    });
    $("#faq-accordion").innerHTML = accordionHTML("faq", items, -1);
  }

  function injectJsonLd() {
    var spec = D.hours.filter(function (h) { return !h.closed; }).map(function (h) {
      return { "@type": "OpeningHoursSpecification", dayOfWeek: h.day, opens: h.open, closes: h.close };
    });
    var ld = {
      "@context": "https://schema.org",
      "@type": "MedicalClinic",
      name: D.clinic.name,
      medicalSpecialty: "Pediatric",
      telephone: "+" + intl(primaryPhone),
      email: D.contact.email,
      url: location.href.split("#")[0],
      address: {
        "@type": "PostalAddress",
        streetAddress: [addr.line1, addr.line2].filter(Boolean).join(", "),
        addressLocality: "Alathur",
        addressRegion: addr.state,
        postalCode: addr.pin || undefined,
        addressCountry: "IN",
      },
      openingHoursSpecification: spec,
      employee: { "@type": "Physician", name: D.doctor.name, medicalSpecialty: "Pediatric" },
    };
    var s = document.createElement("script");
    s.type = "application/ld+json";
    s.textContent = JSON.stringify(ld);
    document.head.appendChild(s);
  }

  /* ------------------------------------------------------- interactions */
  function initAccordions() {
    $$("[data-accordion]").forEach(function (acc) {
      acc.addEventListener("click", function (e) {
        var btn = e.target.closest(".acc-trigger");
        if (!btn || !acc.contains(btn)) return;
        setOpen(btn, btn.getAttribute("aria-expanded") !== "true");
        syncToggleAll();
      });
      acc.addEventListener("keydown", function (e) {
        if (!e.target.classList.contains("acc-trigger")) return;
        var triggers = $$(".acc-trigger", acc), i = triggers.indexOf(e.target), next = null;
        if (e.key === "ArrowDown") next = triggers[(i + 1) % triggers.length];
        else if (e.key === "ArrowUp") next = triggers[(i - 1 + triggers.length) % triggers.length];
        else if (e.key === "Home") next = triggers[0];
        else if (e.key === "End") next = triggers[triggers.length - 1];
        if (next) { e.preventDefault(); next.focus(); }
      });
    });

    var toggleAll = $("#vax-toggle-all");
    if (toggleAll) {
      toggleAll.addEventListener("click", function () {
        var triggers = $$("#vax-accordion .acc-trigger");
        var allOpen = triggers.every(function (b) { return b.getAttribute("aria-expanded") === "true"; });
        triggers.forEach(function (b) { setOpen(b, !allOpen); });
        syncToggleAll();
      });
    }
    syncToggleAll();
  }
  function setOpen(btn, open) {
    btn.setAttribute("aria-expanded", String(open));
    btn.closest(".acc-item").classList.toggle("is-open", open);
  }
  function syncToggleAll() {
    var t = $("#vax-toggle-all");
    if (!t) return;
    var triggers = $$("#vax-accordion .acc-trigger");
    var allOpen = triggers.length && triggers.every(function (b) { return b.getAttribute("aria-expanded") === "true"; });
    t.textContent = allOpen ? "Collapse all" : "Expand all";
    t.setAttribute("aria-expanded", String(!!allOpen));
  }

  function initNav() {
    var header = $("#site-header"), toggle = $(".nav-toggle"), panel = $("#nav-panel");
    var mq = window.matchMedia("(max-width: 959px)");

    function setMenu(open, returnFocus) {
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
      panel.classList.toggle("is-open", open);
      header.classList.toggle("menu-open", open);
      if (!open && returnFocus) toggle.focus();
    }
    toggle.addEventListener("click", function () {
      var open = toggle.getAttribute("aria-expanded") !== "true";
      setMenu(open);
      if (open) { var first = panel.querySelector("a"); if (first) first.focus(); }
    });
    panel.addEventListener("click", function (e) { if (e.target.closest("a")) setMenu(false); });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && panel.classList.contains("is-open")) setMenu(false, true);
    });
    document.addEventListener("click", function (e) {
      if (panel.classList.contains("is-open") && !header.contains(e.target)) setMenu(false);
    });
    // Close the mobile menu when focus leaves it (keyboard users tabbing out)
    header.addEventListener("focusout", function (e) {
      if (mq.matches && panel.classList.contains("is-open") && e.relatedTarget && !header.contains(e.relatedTarget)) setMenu(false);
    });
    var onMq = function () { if (!mq.matches) setMenu(false); };
    if (mq.addEventListener) mq.addEventListener("change", onMq); else mq.addListener(onMq);

    // Shadow on scroll + back-to-top
    var toTop = $("#to-top");
    var onScroll = function () {
      var y = window.scrollY;
      header.classList.toggle("is-scrolled", y > 8);
      toTop.hidden = y < 700;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    toTop.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? "auto" : "smooth" });
      $(".brand").focus({ preventScroll: true });
    });

    // Move keyboard focus to the target section after in-page navigation
    document.addEventListener("click", function (e) {
      var a = e.target.closest('a[href^="#"]');
      if (!a) return;
      var id = a.getAttribute("href").slice(1);
      var target = id && document.getElementById(id);
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth", block: "start" });
      if (history.replaceState) history.replaceState(null, "", "#" + id);
      if (a.hasAttribute("data-book")) {
        setTimeout(function () { $("#f-parent").focus({ preventScroll: true }); }, prefersReducedMotion() ? 0 : 450);
      } else {
        if (!target.hasAttribute("tabindex")) target.setAttribute("tabindex", "-1");
        target.focus({ preventScroll: true });
      }
    });

    // Scroll-spy: highlight the current section in the nav
    var links = $$(".nav-links a");
    var map = {};
    links.forEach(function (l) { map[l.getAttribute("href").slice(1)] = l; });
    if ("IntersectionObserver" in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (!en.isIntersecting) return;
          var id = en.target.id === "testimonials" ? "vaccinations" : en.target.id;
          links.forEach(function (l) { l.removeAttribute("aria-current"); });
          if (map[id]) map[id].setAttribute("aria-current", "true");
        });
      }, { rootMargin: "-45% 0px -50% 0px" });
      $$("main section[id]").forEach(function (s) { io.observe(s); });
    }
  }

  function prefersReducedMotion() {
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }

  function initMap() {
    var btn = $("#map-load");
    if (!btn) return;
    btn.addEventListener("click", function () {
      var q = encodeURIComponent(D.contact.mapsQuery || addressParts.join(", "));
      var frame = document.createElement("iframe");
      frame.src = "https://maps.google.com/maps?q=" + q + "&z=15&output=embed";
      frame.title = "Map showing the location of " + D.clinic.name;
      frame.loading = "lazy";
      frame.referrerPolicy = "no-referrer-when-downgrade";
      frame.setAttribute("allowfullscreen", "");
      $("#map-frame").replaceChildren(frame);
      frame.focus();
    });
  }

  /* -------------------------------------------------- appointment form */
  function initForm() {
    var form = $("#appointment-form");
    var A = D.appointments || {};
    var f = {
      parent: $("#f-parent"), phone: $("#f-phone"), child: $("#f-child"), age: $("#f-age"),
      date: $("#f-date"), slot: $("#f-slot"), reason: $("#f-reason"), details: $("#f-details"),
    };
    var status = $("#form-status");

    // Reasons
    (A.reasons || []).forEach(function (r) { f.reason.add(new Option(r, r)); });

    // Buttons
    var btns = [];
    if (A.formspreeEndpoint) btns.push('<button class="btn btn-primary" type="submit" value="formspree">' + icon("send") + " Send request</button>");
    btns.push('<button class="btn ' + (A.formspreeEndpoint ? "btn-outline" : "btn-whatsapp") + '" type="submit" value="whatsapp">' + icon("whatsapp") + " Send via WhatsApp</button>");
    btns.push('<button class="btn btn-outline" type="submit" value="email">' + icon("mail") + " Send via Email</button>");
    $("#form-actions").innerHTML = btns.join("");

    // Date limits (clinic time zone)
    var today = clinicNow().iso;
    f.date.min = today;
    var max = new Date(today + "T00:00:00");
    max.setDate(max.getDate() + (A.maxDaysAhead || 60));
    f.date.max = max.getFullYear() + "-" + ("0" + (max.getMonth() + 1)).slice(-2) + "-" + ("0" + max.getDate()).slice(-2);

    function dayInfo(iso) {
      if (!iso) return null;
      var d = new Date(iso + "T00:00:00");
      if (isNaN(d)) return null;
      return { name: DAYS[d.getDay()], h: hoursByDay[DAYS[d.getDay()]], date: d };
    }

    // Build slot options for the chosen date
    function buildSlots() {
      var info = dayInfo(f.date.value);
      var prev = f.slot.value;
      f.slot.length = 1;
      var help = $("#f-date-help");
      help.textContent = "";
      var ref = null;
      if (info && info.h && !info.h.closed) ref = info.h;
      else if (info && info.h && info.h.closed) {
        help.textContent = info.name + ": " + (info.h.note || "Closed") + (info.h.bookable ? ". We'll confirm availability." : ".");
        if (!info.h.bookable) return;
      }
      if (!ref) ref = D.hours.filter(function (h) { return !h.closed; })[0];
      if (!ref) return;
      var step = A.slotMinutes || 30, o = toMin(ref.open), c = toMin(ref.close);
      var now = clinicNow(), isToday = f.date.value === now.iso;
      for (var m = o; m + step <= c; m += step) {
        var label = fmtTime(m) + " – " + fmtTime(m + step);
        var opt = new Option(label, label);
        if (isToday && m + step <= now.mins) { opt.disabled = true; opt.text += " (passed)"; }
        f.slot.add(opt);
      }
      f.slot.add(new Option("Any time during clinic hours", "Any time during clinic hours"));
      if (prev) f.slot.value = prev;
      if (f.slot.selectedIndex < 0 || (f.slot.selectedOptions[0] && f.slot.selectedOptions[0].disabled)) f.slot.value = "";
    }
    f.date.addEventListener("change", function () { buildSlots(); validateField(f.date); });
    buildSlots();

    // Validation
    function errorFor(el) {
      var v = el.value.trim();
      if (el === f.parent) {
        if (!v) return "Please enter your name.";
        if (v.length < 2) return "Name looks too short.";
      }
      if (el === f.phone) {
        var d = digits(v);
        if (!d) return "Please enter a phone number so we can confirm.";
        if (!(d.length === 10 || (d.length === 12 && d.indexOf("91") === 0))) return "Enter a 10-digit mobile number (e.g. 98765 43210).";
      }
      if (el === f.age && !v) return "Please enter your child's age.";
      if (el === f.date) {
        if (!v) return "Please choose a preferred date.";
        if (v < f.date.min) return "Please choose today or a later date.";
        if (v > f.date.max) return "Please choose a date within the next " + (A.maxDaysAhead || 60) + " days.";
        var info = dayInfo(v);
        if (info && info.h && info.h.closed && !info.h.bookable) return "The clinic is closed on " + info.name + "s.";
      }
      if (el === f.slot && !v) return "Please choose a time slot.";
      if (el === f.reason && !v) return "Please choose a reason for the visit.";
      return "";
    }
    function validateField(el) {
      var msg = errorFor(el);
      var errEl = document.getElementById(el.id + "-err");
      if (errEl) errEl.textContent = msg;
      el.setAttribute("aria-invalid", msg ? "true" : "false");
      el.closest(".field").classList.toggle("has-error", !!msg);
      return !msg;
    }
    var required = [f.parent, f.phone, f.age, f.date, f.slot, f.reason];
    required.forEach(function (el) {
      el.addEventListener("blur", function () { if (el.value) validateField(el); });
      el.addEventListener("input", function () { if (el.getAttribute("aria-invalid") === "true") validateField(el); });
      el.addEventListener("change", function () { if (el.getAttribute("aria-invalid") === "true") validateField(el); });
    });

    function composeMessage() {
      var info = dayInfo(f.date.value);
      var MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
      var dateText = info ? info.name.slice(0, 3) + ", " + info.date.getDate() + " " + MONTHS[info.date.getMonth()] + " " + info.date.getFullYear() : f.date.value;
      var child = f.child.value.trim();
      var lines = [
        "*Appointment request* - " + D.clinic.name,
        "",
        "Parent: " + f.parent.value.trim(),
        "Phone: " + f.phone.value.trim(),
        "Child: " + (child ? child + " (" + f.age.value.trim() + ")" : f.age.value.trim()),
        "Preferred: " + dateText + ", " + f.slot.value,
        "Reason: " + f.reason.value,
      ];
      if (f.details.value.trim()) lines.push("Details: " + f.details.value.trim());
      lines.push("", "(Sent from the clinic website)");
      return lines.join("\n");
    }

    function setStatus(msg, type) {
      status.textContent = msg;
      status.className = "form-status" + (type ? " is-" + type : "");
    }

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var via = (e.submitter && e.submitter.value) || (A.formspreeEndpoint ? "formspree" : "whatsapp");
      var firstBad = null;
      required.forEach(function (el) { if (!validateField(el) && !firstBad) firstBad = el; });
      if (firstBad) {
        setStatus("Please correct the highlighted fields.", "error");
        firstBad.focus();
        return;
      }
      var text = composeMessage();

      if (via === "whatsapp") {
        var url = "https://wa.me/" + waNumber + "?text=" + encodeURIComponent(text);
        // Note: passing "noopener" makes window.open() always return null,
        // so we detach the opener manually instead.
        var w = window.open(url, "_blank");
        if (w) { try { w.opener = null; } catch (err) { /* ignore */ } }
        else window.location.href = url; // popup blocked: open in same tab
        setStatus("WhatsApp is opening with your request filled in. Please press Send in WhatsApp to deliver it.", "success");
      } else if (via === "email") {
        var subject = "Appointment request - " + f.parent.value.trim();
        window.location.href = "mailto:" + D.contact.email + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(text.replace(/\*/g, ""));
        setStatus("Your email app should open with the request filled in. Please press Send there. If nothing opened, email us at " + D.contact.email + ".", "success");
      } else if (via === "formspree") {
        var btn = e.submitter;
        if (btn) btn.disabled = true;
        setStatus("Sending your request…", "");
        var data = new FormData(form);
        data.append("_subject", "Appointment request - " + f.parent.value.trim());
        data.append("summary", text.replace(/\*/g, ""));
        fetch(A.formspreeEndpoint, { method: "POST", body: data, headers: { Accept: "application/json" } })
          .then(function (r) {
            if (!r.ok) throw new Error("HTTP " + r.status);
            form.reset();
            buildSlots();
            setStatus("Thank you! Your request has been sent. We will call or message you to confirm.", "success");
          })
          .catch(function () {
            setStatus("Sorry, the request could not be sent. Please try WhatsApp or call " + fmtPhone(primaryPhone) + ".", "error");
          })
          .then(function () { if (btn) btn.disabled = false; });
      }
    });
  }

  /* --------------------------------------------------------------- boot */
  renderBindings();
  renderTrust();
  renderDoctor();
  renderServices();
  renderHours();
  renderVaccines();
  renderTestimonials();
  renderFaqs();
  renderIcons(document);
  injectJsonLd();
  initAccordions();
  initNav();
  initMap();
  initForm();
  // Refresh "Open now" status every minute
  setInterval(renderHours, 60000);
  document.documentElement.classList.add("js-ready");
})();
