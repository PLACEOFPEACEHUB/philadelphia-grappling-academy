(function () {
  var toggle = document.getElementById("navToggle");
  var nav = document.getElementById("siteNav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    nav.addEventListener("click", function (e) {
      if (e.target.tagName === "A") {
        nav.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var scrollBehavior = reduceMotion ? "auto" : "smooth";


  var gearButtons = document.querySelectorAll("[data-gear-product]");
  gearButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var program = document.getElementById("fProgram");
      var day = document.getElementById("fDay");
      var msg = document.getElementById("fMsg");
      if (program) program.value = "Gear order inquiry";
      if (day) day.value = "Gear inquiry only, no class booking";
      if (msg && !msg.value.trim()) {
        var price = btn.getAttribute("data-gear-price");
        msg.value =
          "I would like to order the " + btn.getAttribute("data-gear-product") +
          (price ? " listed at " + price : "") + ". My size is: ";
      }
    });
  });

  var form = document.getElementById("visitForm");
  if (!form) return;
  var error = document.getElementById("formError");
  var result = document.getElementById("formResult");
  var resultName = document.getElementById("resultName");
  var resultSummary = document.getElementById("resultSummary");
  var submitBtn = form.querySelector(".form-submit");
  var ENDPOINT = "https://formsubmit.co/ajax/train@philadelphiagrapplingacademy.com";
  var sending = false;

  function field(id) {
    return document.getElementById(id).value.trim();
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    if (sending) return;
    var name = field("fName");
    var email = field("fEmail");
    var phone = field("fPhone");
    var who = document.getElementById("fWho").value;
    var program = document.getElementById("fProgram").value;
    var day = document.getElementById("fDay").value;
    var message = field("fMsg");
    var emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    var checks = [
      { id: "fName", ok: !!name, problem: "your name" },
      { id: "fEmail", ok: emailOk, problem: "a valid email address" },
      { id: "fWho", ok: !!who, problem: "who this is for" },
      { id: "fProgram", ok: !!program, problem: "a program" },
      { id: "fDay", ok: !!day, problem: "a preferred class" }
    ];
    var invalid = checks.filter(function (c) { return !c.ok; });
    checks.forEach(function (c) {
      var el = document.getElementById(c.id);
      if (c.ok) {
        el.removeAttribute("aria-invalid");
        el.removeAttribute("aria-describedby");
      } else {
        el.setAttribute("aria-invalid", "true");
        el.setAttribute("aria-describedby", "formError");
      }
    });
    if (invalid.length) {
      error.textContent =
        "Please complete the following: " +
        invalid.map(function (c) { return c.problem; }).join(", ") + ".";
      error.hidden = false;
      result.hidden = true;
      var firstInvalid = document.getElementById(invalid[0].id);
      firstInvalid.focus({ preventScroll: true });
      firstInvalid.scrollIntoView({ behavior: scrollBehavior, block: "center" });
      return;
    }
    error.hidden = true;
    sending = true;
    submitBtn.disabled = true;
    var originalLabel = submitBtn.textContent;
    submitBtn.textContent = "Sending your request";

    var payload = {
      name: name,
      email: email,
      phone: phone,
      who: who,
      program: program,
      preferred_class: day,
      message: message,
      _subject: program === "Gear order inquiry" ? "Gear order inquiry from the Philadelphia Grappling Academy website" : "Free class request from the Philadelphia Grappling Academy website",
      _template: "table",
      _captcha: "false",
      _honey: ""
    };

    fetch(ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json", "Accept": "application/json" },
      body: JSON.stringify(payload)
    })
      .then(function (res) {
        if (!res.ok) throw new Error("Send failed with status " + res.status);
        return res.json().catch(function () { return {}; });
      })
      .then(function () {
        resultName.textContent = name.split(" ")[0];
        resultSummary.textContent =
          "You asked about " + program + " (" + day + "), booked as " +
          who.charAt(0).toLowerCase() + who.slice(1) +
          ". We will reply to " + email + " to confirm your time.";
        result.hidden = false;
        result.scrollIntoView({ behavior: scrollBehavior, block: "center" });
        form.reset();
      })
      .catch(function () {
        error.textContent =
          "Your request could not be sent just now. Please call the training location at (215) 980 8400 and mention Philadelphia Grappling Academy and the class you chose, and we will book you in.";
        error.hidden = false;
        error.scrollIntoView({ behavior: scrollBehavior, block: "center" });
      })
      .finally(function () {
        sending = false;
        submitBtn.disabled = false;
        submitBtn.textContent = originalLabel;
      });
  });
})();
