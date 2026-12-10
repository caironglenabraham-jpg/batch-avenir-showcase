/* ==========================================================================
   BATCH AVENIR — rendering logic
   You do not need to edit this file. Edit assets/js/data.js instead.
   ========================================================================== */

(function () {
  "use strict";

  var IMG_DIR = "assets/img/";

  /* ---------- helpers ---------------------------------------------------- */

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text !== undefined && text !== null) n.textContent = text;
    return n;
  }

  function groupBySlug(slug) {
    for (var i = 0; i < GROUPS.length; i++) {
      if (GROUPS[i].slug === slug) return GROUPS[i];
    }
    return null;
  }

  function stageBadge(stage) {
    var s = STAGES[stage] || STAGES.concept;
    var span = el("span", "badge " + s.cls, s.label);
    return span;
  }

  function isDriveLink(linkType) {
    return String(linkType || "").toLowerCase().indexOf("google drive") !== -1;
  }

  /* Image tile with a graceful, labelled placeholder if the file is absent. */
  function shot(img) {
    var fig = el("figure", "shot");
    fig.setAttribute("data-file", img.file);

    var fallback = el("div", "shot-fallback");
    fallback.appendChild(el("span", "shot-fallback-label", "Image pending"));
    fallback.appendChild(el("code", "shot-fallback-file", img.file));
    fig.appendChild(fallback);

    var im = new Image();
    im.src = IMG_DIR + img.file;
    im.alt = img.alt || "";
    im.loading = "lazy";
    im.decoding = "async";
    im.addEventListener("load", function () {
      fig.classList.add("is-loaded");
    });
    im.addEventListener("error", function () {
      fig.classList.add("is-missing");
    });
    fig.appendChild(im);

    if (img.caption) {
      var cap = el("figcaption", null, img.caption);
      fig.appendChild(cap);
    }
    return fig;
  }

  function gallery(images, emptyText) {
    var wrap = el("div", "gallery");
    if (!images || !images.length) {
      var p = el("p", "muted", emptyText || "No photographs supplied for this group.");
      wrap.appendChild(p);
      return wrap;
    }
    images.forEach(function (i) { wrap.appendChild(shot(i)); });
    return wrap;
  }

  function profileHref(slug) {
    return "group.html#" + slug;
  }

  /* ---------- group card ------------------------------------------------- */

  function groupCard(g) {
    var a = el("a", "card");
    a.href = profileHref(g.slug);

    var media = el("div", "card-media");
    if (g.images && g.images.length) {
      var im = new Image();
      im.src = IMG_DIR + g.images[0].file;
      im.alt = g.images[0].alt || "";
      im.loading = "lazy";
      im.decoding = "async";
      im.addEventListener("error", function () {
        media.classList.add("is-missing");
        im.remove();
        media.appendChild(el("span", "card-media-fallback", g.name));
      });
      media.appendChild(im);
    } else {
      media.classList.add("is-missing");
      media.appendChild(el("span", "card-media-fallback", g.name));
    }
    a.appendChild(media);

    var body = el("div", "card-body");
    body.appendChild(el("h3", "card-title", g.name));
    if (g.groupLabel) body.appendChild(el("p", "card-sub", g.groupLabel));
    body.appendChild(stageBadge(g.stage));

    var prod = el("p", "card-product");
    prod.appendChild(el("span", "card-label", "Product"));
    prod.appendChild(document.createTextNode(g.product));
    body.appendChild(prod);

    var mem = el("p", "card-members");
    mem.appendChild(el("span", "card-label", "Founders"));
    mem.appendChild(document.createTextNode(g.members.join(", ")));
    body.appendChild(mem);

    body.appendChild(el("span", "card-cta", "View venture profile →"));
    a.appendChild(body);
    return a;
  }

  /* ---------- timeline & side hustles ------------------------------------ */

  function renderTimeline() {
    var wrap = document.getElementById("home-timeline");
    if (!wrap || typeof TIMELINE === "undefined") return;

    TIMELINE.forEach(function (t) {
      var card = el("article", "card");
      var body = el("div", "card-body");
      body.appendChild(el("span", "badge badge-link", "Step " + t.step));
      body.appendChild(el("h3", "card-title", t.phase));
      body.appendChild(el("p", "card-sub", t.tagline));
      body.appendChild(el("p", "card-members", t.description));
      card.appendChild(body);
      wrap.appendChild(card);
    });
  }

 function renderSideHustles() {
    var wrap = document.getElementById("home-side-hustles");
    if (!wrap || typeof SIDE_HUSTLES === "undefined") return;

    SIDE_HUSTLES.forEach(function (s) {
      var card = el("article", "card");

      if (s.logo) {
        var media = el("div", "card-media");
        var im = new Image();
        im.src = IMG_DIR + s.logo;
        im.alt = s.logoAlt || (s.name + " logo");
        im.loading = "lazy";
        im.decoding = "async";
        im.addEventListener("error", function () {
          media.classList.add("is-missing");
          im.remove();
          media.appendChild(el("span", "card-media-fallback", s.name));
        });
        media.appendChild(im);
        card.appendChild(media);
      }

      var body = el("div", "card-body");
      body.appendChild(el("h3", "card-title", s.name));
      body.appendChild(el("span", "badge stage-selling", s.role));

      var founderP = el("p", "card-product");
      founderP.appendChild(el("span", "card-label", "Led by"));
      founderP.appendChild(document.createTextNode(s.founder));
      body.appendChild(founderP);

      body.appendChild(el("p", "card-members", s.description));

      if (s.sampleImage) {
        var sampleWrap = el("figure", "shot");
        sampleWrap.style.marginTop = "0.75rem";
        var sampleIm = new Image();
        sampleIm.src = IMG_DIR + s.sampleImage;
        sampleIm.alt = s.sampleAlt || (s.name + " sample product");
        sampleIm.loading = "lazy";
        sampleIm.decoding = "async";
        sampleIm.addEventListener("load", function () {
          sampleWrap.classList.add("is-loaded");
        });
        sampleWrap.appendChild(sampleIm);
        sampleWrap.appendChild(el("figcaption", null, "Sample product"));
        body.appendChild(sampleWrap);
      }

      if (s.link) {
        var btn = el("a", "btn btn-primary", s.linkLabel || "Visit Venture ↗");
        btn.href = s.link;
        btn.target = "_blank";
        btn.rel = "noopener noreferrer";
        btn.style.marginTop = "0.75rem";
        body.appendChild(btn);
      }

      card.appendChild(body);
      wrap.appendChild(card);
    });
  }

  function renderBatchRoadmap() {
    var wrap = document.getElementById("home-batch-roadmap");
    if (!wrap || typeof BATCH_ROADMAP === "undefined") return;

    BATCH_ROADMAP.forEach(function (b) {
      var card = el("article", "card");
      var body = el("div", "card-body");
      body.appendChild(el("span", "badge badge-link", b.year));
      body.appendChild(el("h3", "card-title", b.batch));
      body.appendChild(el("p", "card-sub", b.status));
      body.appendChild(el("p", "card-members", b.description));
      card.appendChild(body);
      wrap.appendChild(card);
    });
  }

  /* ---------- page: home ------------------------------------------------- */

  /* ---------- page: home ------------------------------------------------- */

  function renderHome() {
    var grid = document.getElementById("home-groups");
    if (grid) {
      GROUPS.forEach(function (g) { grid.appendChild(groupCard(g)); });
    }

    var hero = document.getElementById("hero-media");
    if (hero) {
      hero.appendChild(shot({
        file: "batch-avenir-class-photo.jpg",
        alt: "Batch AVENIR Young Entrepreneurs class photograph",
        caption: ""
      }));
    }

    var continuity = document.getElementById("continuity-note");
    if (continuity && SITE.continuityNote) {
      continuity.textContent = SITE.continuityNote;
    }

    var stats = document.getElementById("home-stats");
    if (stats) {
      var doi = GROUPS.filter(function (g) { return g.research.linkType === "DOI"; }).length;
      var drive = GROUPS.filter(function (g) { return isDriveLink(g.research.linkType); }).length;
      var selling = GROUPS.filter(function (g) { return g.stage === "selling"; }).length;
      var data = [
        [String(GROUPS.length), "Student ventures"],
        [String(doi), "DOI-published studies"],
        [String(drive), "Author-gated Drive papers"],
        ["3 Batches", "3-year handover roadmap"]
      ];
      data.forEach(function (d) {
        var box = el("div", "stat");
        box.appendChild(el("strong", null, d[0]));
        box.appendChild(el("span", null, d[1]));
        stats.appendChild(box);
      });
    }

    renderTimeline();
    renderSideHustles();
  }

  /* ---------- page: groups directory ------------------------------------- */

  function renderGroups() {
    var grid = document.getElementById("groups-grid");
    if (!grid) return;
    GROUPS.forEach(function (g) { grid.appendChild(groupCard(g)); });
  }

  /* ---------- page: single profile --------------------------------------- */

  function renderProfile() {
    var root = document.getElementById("profile");
    if (!root) return;

    var slug = (location.hash || "").replace(/^#/, "");
    var g = groupBySlug(slug);

    if (!g) {
      root.appendChild(el("h1", null, "Profile not found"));
      var p = el("p", "muted", "Choose a business from the venture directory.");
      root.appendChild(p);
      var back = el("a", "btn", "Back to Groups");
      back.href = "groups.html";
      root.appendChild(back);
      return;
    }

    document.title = g.name + " · Batch AVENIR";

    /* header */
    var head = el("header", "profile-head");
    var crumb = el("a", "crumb", "← Back to Venture Directory");
    crumb.href = "groups.html";
    head.appendChild(crumb);

    head.appendChild(el("h1", "profile-title", g.name));
    if (g.groupLabel) head.appendChild(el("p", "profile-group", g.groupLabel));
    head.appendChild(stageBadge(g.stage));
    root.appendChild(head);

    /* identity + members */
    var idSec = section("Venture team & student founders");
    var memList = el("ul", "member-list");
    g.members.forEach(function (m) { memList.appendChild(el("li", null, m)); });
    idSec.appendChild(memList);
    root.appendChild(idSec);

    /* product + status */
    var prodSec = section("Product or service concept");
    prodSec.appendChild(el("p", "lead", g.product));
    prodSec.appendChild(el("h3", "mini-head", "Venture milestone & status"));
    prodSec.appendChild(el("p", null, g.statusNote));
    root.appendChild(prodSec);

    /* research */
    var resSec = section("Research paper");
    resSec.appendChild(el("h3", "paper-title", g.research.title));
    var meta = el("p", "paper-meta");
    meta.appendChild(el("span", "badge badge-link", g.research.linkType));
    resSec.appendChild(meta);

    if (g.research.accessNote) {
      var note = el("p", "muted", g.research.accessNote);
      note.style.marginBottom = "0.75rem";
      resSec.appendChild(note);
    }

    if (g.research.keywords) {
      resSec.appendChild(el("h4", "mini-head", "Keywords"));
      resSec.appendChild(el("p", "keywords", g.research.keywords));
    } else if (g.research.keywordsNote) {
      resSec.appendChild(el("h4", "mini-head", "Keywords"));
      resSec.appendChild(el("p", "keywords muted", g.research.keywordsNote));
    }

    var btnLabel = isDriveLink(g.research.linkType)
      ? "Request Research Paper Access (Notifies Authors)"
      : "Read Research Paper";
    var readBtn = el("a", "btn btn-primary", btnLabel);
    readBtn.href = g.research.link;
    readBtn.target = "_blank";
    readBtn.rel = "noopener noreferrer";
    resSec.appendChild(readBtn);

    resSec.appendChild(el("h4", "mini-head", "Abstract"));
    var abs = el("div", "abstract");
    g.research.abstract.split("\n\n").forEach(function (para) {
      abs.appendChild(el("p", null, para));
    });
    resSec.appendChild(abs);
    root.appendChild(resSec);

    /* images */
    var imgSec = section("Product images, prototypes and selling photographs");
    imgSec.appendChild(gallery(g.images));
    root.appendChild(imgSec);

    /* documents */
    var docSec = section("Supporting class documents");
    if (g.docs && g.docs.length) {
      var dl = el("div", "doc-list");
      g.docs.forEach(function (d) {
        var a = el("a", "doc");
        a.href = d.url;
        a.target = "_blank";
        a.rel = "noopener noreferrer";
        a.appendChild(el("span", "doc-label", d.label));
        a.appendChild(el("span", "doc-arrow", "Open ↗"));
        dl.appendChild(a);
      });
      docSec.appendChild(dl);
    } else {
      docSec.appendChild(el("p", "muted", "No supporting documents were supplied for this group."));
    }
    root.appendChild(docSec);
  }

  function section(title) {
    var s = el("section", "block");
    s.appendChild(el("h2", "block-title", title));
    return s;
  }

  /* ---------- page: research library ------------------------------------- */

  function renderResearch() {
    var root = document.getElementById("research-list");
    if (!root) return;

    GROUPS.forEach(function (g, idx) {
      var card = el("article", "paper");

      var top = el("div", "paper-head");
      top.appendChild(el("span", "paper-index", String(idx + 1).padStart(2, "0")));
      top.appendChild(el("span", "badge badge-link", g.research.linkType));
      card.appendChild(top);

      card.appendChild(el("h3", "paper-title", g.research.title));
      card.appendChild(el("p", "paper-group", g.name));

      if (g.research.accessNote) {
        card.appendChild(el("p", "muted", g.research.accessNote));
      }

      if (g.research.keywords) {
        card.appendChild(el("p", "keywords", g.research.keywords));
      } else if (g.research.keywordsNote) {
        card.appendChild(el("p", "keywords muted", g.research.keywordsNote));
      }

      var actions = el("div", "paper-actions");
      var btnLabel = isDriveLink(g.research.linkType)
        ? "Request Access (Notifies Authors)"
        : "Read Research Paper";
      var read = el("a", "btn btn-primary", btnLabel);
      read.href = g.research.link;
      read.target = "_blank";
      read.rel = "noopener noreferrer";
      actions.appendChild(read);

      var prof = el("a", "btn btn-ghost", "View profile");
      prof.href = profileHref(g.slug);
      actions.appendChild(prof);
      card.appendChild(actions);

      var det = el("details", "abstract-toggle");
      det.appendChild(el("summary", null, "Full abstract"));
      var abs = el("div", "abstract");
      g.research.abstract.split("\n\n").forEach(function (para) {
        abs.appendChild(el("p", null, para));
      });
      det.appendChild(abs);
      card.appendChild(det);

      root.appendChild(card);
    });
  }

  /* ---------- page: products --------------------------------------------- */

  function renderProducts() {
    var root = document.getElementById("products-list");
    if (!root) return;

    GROUPS.forEach(function (g) {
      var sec = el("section", "product-block");
      var head = el("div", "product-head");
      head.appendChild(el("h2", "product-name", g.name));
      head.appendChild(stageBadge(g.stage));
      sec.appendChild(head);

      sec.appendChild(el("p", "lead", g.product));
      sec.appendChild(gallery(g.images, "No product photographs supplied for this group."));

      var link = el("a", "btn btn-ghost", "View full profile");
      link.href = profileHref(g.slug);
      sec.appendChild(link);

      root.appendChild(sec);
    });
  }

  /* ---------- page: faculty ---------------------------------------------- */

  function renderFaculty() {
    var root = document.getElementById("faculty-list");
    if (root) {
      FACULTY.forEach(function (f) {
        var card = el("article", "faculty-card");
        var media = el("div", "faculty-media");
        var im = new Image();
        im.src = f.image;
        im.alt = f.lead + " — " + f.activity;
        im.loading = "lazy";
        im.addEventListener("error", function () {
          media.classList.add("is-missing");
          im.remove();
          media.appendChild(el("span", "faculty-initials", initials(f.lead)));
        });
        media.appendChild(im);
        card.appendChild(media);

        var body = el("div", "faculty-body");
        body.appendChild(el("h3", null, f.activity));
        body.appendChild(el("p", "faculty-lead", f.lead));
        body.appendChild(el("p", "muted", f.note));
        card.appendChild(body);
        root.appendChild(card);
      });
    }

    var folder = document.getElementById("class-folder");
    if (folder) {
      folder.href = SITE.classFolder;
      folder.target = "_blank";
      folder.rel = "noopener noreferrer";
    }
  }

  function initials(name) {
    return name.replace(/[^A-Za-z ]/g, "").split(/\s+/)
      .filter(Boolean).slice(0, 2).map(function (w) { return w[0]; })
      .join("").toUpperCase();
  }

  /* ---------- nav -------------------------------------------------------- */

  function wireNav() {
    var btn = document.querySelector(".nav-toggle");
    var nav = document.querySelector(".nav");
    if (btn && nav) {
      btn.addEventListener("click", function () {
        var open = nav.classList.toggle("is-open");
        btn.setAttribute("aria-expanded", open ? "true" : "false");
      });
    }
  }

  /* ---------- boot ------------------------------------------------------- */

  document.addEventListener("DOMContentLoaded", function () {
    wireNav();
    renderHome();
    renderGroups();
    renderProfile();
    renderResearch();
    renderProducts();
    renderFaculty();
    window.addEventListener("hashchange", function () {
      var root = document.getElementById("profile");
      if (root) { root.innerHTML = ""; renderProfile(); }
    });
  });
})();
