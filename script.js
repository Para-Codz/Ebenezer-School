/* ============================================================
   Ebenezer International School – Vanilla JavaScript
   ============================================================ */
(function () {
  "use strict";

  /* ---------- Constants ---------- */
  var PHONE = "09033173219";
  var WA = "2349033173219";

  var ads = [
    { tag: "Senior Exams", tagClass: "emerald", title: "JAMB \u2022 WAEC \u2022 NECO Registration", desc: "Register and prepare with us. Expert tutors, accurate registration, guaranteed support." },
    { tag: "Basic Exams", tagClass: "indigo", title: "Junior WAEC & Common Entrance", desc: "Intensive preparatory classes & registration for BECE & NCEE success." }
  ];

  /* ---------- DOM Ready ---------- */
  document.addEventListener("DOMContentLoaded", init);

  function init() {
    document.getElementById("year").textContent = new Date().getFullYear();
    runPreloader();
    setupNav();
    setupScrollSpy();
    setupReveal();
    setupAdmissionsForm();
    setupExamsPage();
    setupAdPopup();
  }

  /* =========================================================
     1. PRELOADER
     ========================================================= */
  function runPreloader() {
    var el = document.getElementById("preloader");
    var bar = document.getElementById("preloaderBar");
    var pct = document.getElementById("preloaderPct");
    if (!el || !bar || !pct) return;

    document.body.style.overflow = "hidden";
    var progress = 0;

    var iv = setInterval(function () {
      progress += Math.floor(Math.random() * 12) + 4;
      if (progress >= 100) {
        progress = 100;
        clearInterval(iv);
        bar.style.width = "100%";
        pct.textContent = "100%";
        setTimeout(function () {
          var logo = el.querySelector(".preloader-logo");
          if (logo) logo.classList.add("slid");
          setTimeout(function () {
            el.classList.add("done");
            document.body.style.overflow = "";
            setTimeout(function () { el.style.display = "none"; }, 1200);
          }, 600);
        }, 400);
      }
      bar.style.width = progress + "%";
      pct.textContent = progress + "%";
    }, 150);
  }

  /* =========================================================
     2. NAVBAR
     ========================================================= */
  function setupNav() {
    var navbar = document.getElementById("navbar");
    var toggle = document.getElementById("navToggle");
    var menu = document.getElementById("mobileMenu");

    /* Scroll shadow */
    window.addEventListener("scroll", function () {
      if (window.scrollY > 10) navbar.classList.add("scrolled");
      else navbar.classList.remove("scrolled");
    });

    /* Mobile toggle */
    if (toggle && menu) {
      toggle.addEventListener("click", function () {
        menu.classList.toggle("open");
      });
    }

    /* Close menu on link click */
    var mobileLinks = document.querySelectorAll(".mobile-link");
    for (var i = 0; i < mobileLinks.length; i++) {
      mobileLinks[i].addEventListener("click", function () {
        if (menu) menu.classList.remove("open");
      });
    }
  }

  /* =========================================================
     3. SCROLL SPY
     ========================================================= */
  function setupScrollSpy() {
    var sections = document.querySelectorAll("section[id]");
    var navLinks = document.querySelectorAll(".nav-link");
    if (!sections.length || !navLinks.length) return;

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            var id = entry.target.getAttribute("id");
            for (var i = 0; i < navLinks.length; i++) {
              navLinks[i].classList.toggle("active", navLinks[i].dataset.section === id);
            }
          }
        });
      },
      { rootMargin: "-50% 0px -50% 0px", threshold: 0 }
    );

    for (var i = 0; i < sections.length; i++) observer.observe(sections[i]);
  }

  /* =========================================================
     4. SCROLL-TRIGGERED REVEAL ANIMATIONS
     ========================================================= */
  function setupReveal() {
    var reveals = document.querySelectorAll(".reveal");
    if (!reveals.length) return;

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            var delay = parseInt(entry.target.getAttribute("data-delay") || "0", 10);
            setTimeout(function () {
              entry.target.classList.add("revealed");
            }, delay);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -20px 0px" }
    );

    for (var i = 0; i < reveals.length; i++) observer.observe(reveals[i]);
  }

  /* =========================================================
     5. ADMISSIONS FORM → WhatsApp
     ========================================================= */
  function setupAdmissionsForm() {
    var form = document.getElementById("admissionForm");
    if (!form) return;

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var fd = new FormData(form);
      var name = fd.get("parentName") || "";
      var phone = fd.get("phone") || "";
      var email = fd.get("email") || "";
      var cls = fd.get("cls") || "";
      var msg = fd.get("message") || "N/A";

      var text =
        "Hello Ebenezer International School,\n\n" +
        "I would like to request admission information.\n\n" +
        "Parent Name: " + name + "\n" +
        "Phone: " + phone + "\n" +
        "Email: " + email + "\n" +
        "Class: " + cls + "\n" +
        "Message: " + msg + "\n\nThank you!";

      var url = "https://wa.me/" + WA + "?text=" + encodeURIComponent(text);
      window.open(url, "_blank");
    });
  }

  /* =========================================================
     6. EXAMS PAGE (SPA-style swap)
     ========================================================= */
  function setupExamsPage() {
    var mainSite = document.getElementById("mainSite");
    var examsPage = document.getElementById("examsPage");
    var backBtn = document.getElementById("examsBack");
    var adBtn = document.getElementById("adBtn");

    function showExams() {
      if (mainSite) mainSite.classList.add("hidden");
      var footer = document.querySelector(".footer");
      if (footer) footer.classList.add("hidden");
      if (examsPage) {
        examsPage.classList.remove("hidden");
        window.scrollTo({ top: 0 });
        /* re-run reveal on newly visible elements */
        var reveals = examsPage.querySelectorAll(".reveal");
        var observer = new IntersectionObserver(
          function (entries) {
            entries.forEach(function (entry) {
              if (entry.isIntersecting) {
                var delay = parseInt(entry.target.getAttribute("data-delay") || "0", 10);
                setTimeout(function () { entry.target.classList.add("revealed"); }, delay);
                observer.unobserve(entry.target);
              }
            });
          },
          { threshold: 0.1, rootMargin: "0px 0px -20px 0px" }
        );
        for (var i = 0; i < reveals.length; i++) observer.observe(reveals[i]);
      }
    }

    function showMain() {
      if (examsPage) examsPage.classList.add("hidden");
      if (mainSite) mainSite.classList.remove("hidden");
      var footer = document.querySelector(".footer");
      if (footer) footer.classList.remove("hidden");
      window.scrollTo({ top: 0 });
    }

    if (adBtn) adBtn.addEventListener("click", showExams);
    if (backBtn) backBtn.addEventListener("click", showMain);
  }

  /* =========================================================
     7. AD POPUP (rotating ads)
     ========================================================= */
  function setupAdPopup() {
    var popup = document.getElementById("adPopup");
    var closeBtn = document.getElementById("adClose");
    var tagEl = document.getElementById("adTag");
    var titleEl = document.getElementById("adTitle");
    var descEl = document.getElementById("adDesc");
    var progress = document.getElementById("adProgress");
    var adBtn = document.getElementById("adBtn");
    if (!popup) return;

    var idx = 0;
    var INTERVAL = 6000;

    function renderAd() {
      var ad = ads[idx];
      tagEl.textContent = ad.tag;
      tagEl.className = "ad-tag " + ad.tagClass;
      titleEl.textContent = ad.title;
      descEl.textContent = ad.desc;
      progress.className = "ad-progress-bar " + ad.tagClass;

      /* Animate progress */
      progress.style.transition = "none";
      progress.style.transform = "scaleX(1)";
      /* force reflow */
      void progress.offsetWidth;
      progress.style.transition = "transform " + INTERVAL + "ms linear";
      progress.style.transform = "scaleX(0)";
    }

    /* Show after a brief delay */
    setTimeout(function () {
      popup.classList.add("show");
      renderAd();
    }, 2000);

    /* Rotate */
    setInterval(function () {
      idx = (idx + 1) % ads.length;
      renderAd();
    }, INTERVAL);

    /* Close */
    if (closeBtn) {
      closeBtn.addEventListener("click", function () {
        popup.classList.remove("show");
      });
    }

    /* Ad button → exams page */
    if (adBtn) {
      adBtn.addEventListener("click", function () {
        popup.classList.remove("show");
      });
    }
  }
})();
