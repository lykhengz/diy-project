

document.addEventListener("DOMContentLoaded", function () {

  /* ---- Mobile nav toggle ---- */
  var navToggle = document.getElementById("navToggle");
  var navLinks = document.getElementById("navLinks");

  if (navToggle && navLinks) {
    navToggle.addEventListener("click", function () {
      var isOpen = navLinks.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
    });

    // close menu when a link is tapped (mobile)
    navLinks.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        navLinks.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* ---- Projects page: category filter ---- */
  var filterBar = document.getElementById("filterBar");
  var projectGrid = document.getElementById("projectGrid");
  var emptyState = document.getElementById("emptyState");

  if (filterBar && projectGrid) {
    var buttons = filterBar.querySelectorAll("button");
    var cards = projectGrid.querySelectorAll(".project-card");

    filterBar.addEventListener("click", function (e) {
      var btn = e.target.closest("button");
      if (!btn) return;

      buttons.forEach(function (b) { b.classList.remove("active"); });
      btn.classList.add("active");

      var filter = btn.getAttribute("data-filter");
      var visibleCount = 0;

      cards.forEach(function (card) {
        var match = filter === "all" || card.getAttribute("data-category") === filter;
        card.style.display = match ? "" : "none";
        if (match) visibleCount++;
      });

      if (emptyState) {
        emptyState.style.display = visibleCount === 0 ? "block" : "none";
      }
    });
  }

  /* ---- Contact page: simple client-side validation ---- */
  var contactForm = document.getElementById("contactForm");

  if (contactForm) {
    var formStatus = document.getElementById("formStatus");

    var fields = [
      { input: document.getElementById("name"), wrap: document.getElementById("nameField"), validate: function (v) { return v.trim().length > 0; } },
      { input: document.getElementById("email"), wrap: document.getElementById("emailField"), validate: function (v) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()); } },
      { input: document.getElementById("message"), wrap: document.getElementById("messageField"), validate: function (v) { return v.trim().length > 0; } }
    ];

    function validateField(field) {
      var ok = field.validate(field.input.value);
      field.wrap.classList.toggle("error", !ok);
      return ok;
    }

    fields.forEach(function (field) {
      field.input.addEventListener("blur", function () { validateField(field); });
      field.input.addEventListener("input", function () {
        if (field.wrap.classList.contains("error")) validateField(field);
      });
    });

    contactForm.addEventListener("submit", function (e) {
      e.preventDefault();

      var allValid = fields.map(validateField).every(Boolean);

      if (!allValid) {
        formStatus.className = "form-status";
        return;
      }

      // No backend is connected in this template — this simulates a
      // successful send so the form is ready to wire up to a real
      // endpoint (e.g. Formspree, a serverless function, or an API).
      formStatus.textContent = "Thanks! Your message has been received.";
      formStatus.className = "form-status show ok";
      contactForm.reset();
      fields.forEach(function (field) { field.wrap.classList.remove("error"); });
    });
  }

});
