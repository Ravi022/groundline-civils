/* Site settings – change these to your own company details */
window.SITE = {
  name: "Groundline Civils",
  short: "GLC",
  email: "info@groundlinecivils.uk",
  hours: "Office: Mon–Fri 8:00–17:30"
};

(function () {
  const S = window.SITE;
  const SV = window.SERVICES || [];

  /* ---------- helpers ---------- */
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  const ICONS = {
    pipe: '<path d="M4 14h22v8H4zM26 11h4v14h-4zM30 14h6v8h-6z"/>',
    drain: '<path d="M6 8h28v6H6zM12 14v14h16V14M16 18v8M20 18v8M24 18v8"/>',
    kerb: '<path d="M4 28h32M8 28V18l6-4h18v14"/>',
    duct: '<circle cx="13" cy="20" r="7"/><circle cx="27" cy="20" r="7"/>',
    lintel: '<path d="M4 14h32v6H4zM8 20v14M32 20v14"/>',
    geo: '<path d="M6 10l28 20M6 30l28-20M6 20h28"/>',
    agg: '<circle cx="12" cy="26" r="5"/><circle cx="24" cy="27" r="4"/><circle cx="19" cy="17" r="5"/><circle cx="29" cy="18" r="3"/>',
    block: '<path d="M6 12h28v16H6zM6 20h28M20 12v8M13 20v8M27 20v8"/>',
    pave: '<path d="M6 10h12v8H6zM22 10h12v8H22zM6 22h8v8H6zM18 22h16v8H18z"/>',
    tools: '<path d="M10 30l12-12M22 18l4-8 4 4-8 4M8 32l4-4"/>'
  };
  const icon = (k) => `<svg class="ico" viewBox="0 0 40 40" aria-hidden="true">${ICONS[k] || ICONS.pipe}</svg>`;

  const pad = (i) => String(i + 1).padStart(2, "0");
  const IMG = (id, w) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=70`;

  /* ---------- header & footer ---------- */
  function header() {
    const here = location.pathname.split("/").pop().replace(/\.html$/, "") || "/";
    const link = (href, label) => `<a href="${href}"${here === href ? ' aria-current="page"' : ""}>${label}</a>`;
    const mega = SV.map((s, i) => `<a href="services#${s.slug}"><span>${pad(i)}</span>${esc(s.name)}</a>`).join("");
    return `
    <a class="skip" href="#main">Skip to content</a>
    <div class="topbar"><div class="wrap">
      <span>✉ <a href="mailto:${esc(S.email)}">${esc(S.email)}</a></span>
      <span class="hide-sm">${esc(S.hours)}</span>
      <span><a href="contact#enquiry">Send us a tender →</a></span>
    </div></div>
    <header class="site-header"><div class="wrap head-row">
      <a class="logo" href="/" aria-label="${esc(S.name)} home"><img src="img/logo.png" alt="${esc(S.name)}" width="760" height="150"></a>
      <nav class="main-nav" id="main-nav" aria-label="Main">
        <div class="has-mega"><a href="services"${here === "services" ? ' aria-current="page"' : ""}>Services ▾</a><div class="mega">${mega}</div></div>
        ${link("sectors", "Sectors")}
        ${link("about", "About")}
        ${link("careers", "Careers")}
        ${link("contact", "Contact")}
      </nav>
      <a class="btn head-cta" href="contact#enquiry">Request a quote</a>
      <button class="menu-toggle" aria-label="Menu" aria-expanded="false" aria-controls="main-nav" onclick="this.setAttribute('aria-expanded', document.body.classList.toggle('nav-open'))">☰</button>
    </div></header>`;
  }

  function footer() {
    const svc = SV.map((s) => `<li><a href="services#${s.slug}">${esc(s.name)}</a></li>`).join("");
    return `<footer class="site-footer"><div class="wrap">
      <div class="foot-top"><h2>Let's build what goes in the ground.</h2><a class="btn" href="contact#enquiry">Send us a tender</a></div>
      <div class="foot-grid">
      <div><div class="logo"><img src="img/logo-light.png" alt="${esc(S.name)}" width="760" height="150" loading="lazy"></div>
        <p>Civil engineering and groundworks contractor delivering water mains, drainage, highways and groundworks across the UK.</p></div>
      <div><h4>Services</h4><ul>${svc}</ul></div>
      <div><h4>Company</h4><ul>
        <li><a href="about">About us</a></li>
        <li><a href="about#how-we-work">How we work</a></li>
        <li><a href="about#safety">Health, safety &amp; quality</a></li>
        <li><a href="sectors">Sectors</a></li>
        <li><a href="careers">Careers</a></li>
        <li><a href="contact">Contact</a></li></ul></div>
      <div><h4>Get in touch</h4><p><a href="mailto:${esc(S.email)}">${esc(S.email)}</a><br>${esc(S.hours)}</p></div>
      </div>
      <div class="foot-base"><span>© ${new Date().getFullYear()} ${esc(S.name)}. All rights reserved.</span><a href="privacy">Privacy policy</a></div>
    </div></footer>`;
  }

  /* ---------- page renderers ---------- */
  const pages = {
    home() {
      const grid = document.getElementById("svc-grid");
      if (grid) grid.innerHTML = SV.map((s, i) => `
        <a class="ccard" href="services#${s.slug}">
          <div class="ph"><img src="${IMG(s.img, 640)}" alt="" loading="lazy"></div>
          <div class="body"><span class="no">${pad(i)}</span><h3>${esc(s.name)}</h3><p>${esc(s.blurb)}</p>
          <span class="more">Find out more</span></div></a>`).join("");
      const mq = document.getElementById("marquee");
      if (mq) { const items = SV.map((s) => `<span>${esc(s.name)}</span>`).join(""); mq.innerHTML = items + items; }
    },

    services() {
      const side = document.getElementById("side");
      side.innerHTML = SV.map((s) => `<a href="#${s.slug}">${esc(s.name)}</a>`).join("");
      document.getElementById("svc-body").innerHTML = SV.map((s, i) => `
        <section class="svc" id="${s.slug}">
          <div class="svc-img"><img src="${IMG(s.img, 1300)}" alt="${esc(s.name)}" loading="${i < 2 ? "eager" : "lazy"}"></div>
          <div class="svc-head"><span class="no">${pad(i)}</span><h2>${esc(s.name)}</h2></div>
          <p class="lead">${esc(s.blurb)}</p>
          <ul class="ticks">${s.scope.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>
          <p class="svc-for"><b>Typical clients:</b> ${esc(s.for)}</p>
          <a class="btn ghost-dark" href="contact?service=${encodeURIComponent(s.name)}#enquiry">Enquire about ${esc(s.name.toLowerCase())}</a>
        </section>`).join("");
      if ("IntersectionObserver" in window) {
        const links = [...side.querySelectorAll("a")];
        const io = new IntersectionObserver((es) => es.forEach((e) => {
          if (e.isIntersecting) links.forEach((a) => a.classList.toggle("on", a.getAttribute("href") === "#" + e.target.id));
        }), { rootMargin: "-30% 0px -60% 0px" });
        document.querySelectorAll(".svc").forEach((el) => io.observe(el));
      }
      if (location.hash) setTimeout(() => document.querySelector(location.hash)?.scrollIntoView({ behavior: "instant" }), 50);
    },

    contact() {
      const sel = document.getElementById("e-service");
      if (!sel) return;
      sel.innerHTML = `<option value="">Select a service</option>` + SV.map((s) => `<option>${esc(s.name)}</option>`).join("") + `<option>Multiple / full package</option><option>Other</option>`;
      const pre = new URLSearchParams(location.search).get("service");
      if (pre) sel.value = pre;
    },

    form() {
      document.querySelectorAll("form[data-mail]").forEach((form) => form.addEventListener("submit", (e) => {
        e.preventDefault();
        const f = new FormData(form);
        const text = [...f.entries()].map(([k, v]) => `${k}: ${v}`).join("\n");
        const who = f.get("Company") || f.get("Name") || "";
        let msg = form.querySelector(".sent");
        if (!msg) { msg = document.createElement("p"); msg.className = "sent"; msg.setAttribute("role", "status"); form.appendChild(msg); }
        msg.textContent = "Your email app should now open with your message. If it doesn't, email us at " + S.email + ".";
        location.href = `mailto:${S.email}?subject=${encodeURIComponent(form.dataset.mail + (who ? " – " + who : ""))}&body=${encodeURIComponent(text)}`;
      }));
    }
  };

  /* ---------- boot ---------- */
  document.addEventListener("DOMContentLoaded", () => {
    document.getElementById("site-header").outerHTML = header();
    document.getElementById("site-footer").outerHTML = footer();
    if (!document.getElementById("main")) {
      const m = document.querySelector(".hero, .page-hero");
      if (m) m.id = "main";
    }
    document.getElementById("main")?.setAttribute("tabindex", "-1");
    document.querySelectorAll("[data-site]").forEach((el) => { el.textContent = S[el.dataset.site]; });
    (document.body.dataset.page || "").split(" ").forEach((p) => pages[p] && pages[p]());
    pages.form();

    /* header shadow on scroll */
    const hd = document.querySelector(".site-header");
    const onScroll = () => hd && hd.classList.toggle("scrolled", window.scrollY > 10);
    window.addEventListener("scroll", onScroll, { passive: true }); onScroll();

    /* reveal on scroll */
    if ("IntersectionObserver" in window && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const els = document.querySelectorAll(".section h2, .sec-head .lead, .statement p, .ccard, .feature, .sector, .tile, .steps li, .faq details, .card-box, .info-card, .split-img, .svc-img");
      const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { rootMargin: "0px 0px -8% 0px" });
      els.forEach((el, i) => { el.classList.add("reveal"); el.style.transitionDelay = (i % 4) * 70 + "ms"; io.observe(el); });
    }
  });
})();
