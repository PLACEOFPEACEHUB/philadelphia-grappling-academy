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

  var form = document.getElementById("visitForm");
  if (!form) return;
  var error = document.getElementById("formError");
  var result = document.getElementById("formResult");
  var resultName = document.getElementById("resultName");
  var resultSummary = document.getElementById("resultSummary");

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var name = document.getElementById("fName").value.trim();
    var email = document.getElementById("fEmail").value.trim();
    var who = document.getElementById("fWho").value;
    var program = document.getElementById("fProgram").value;
    var day = document.getElementById("fDay").value;
    var emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    if (!name || !emailOk || !who || !program || !day) {
      error.hidden = false;
      result.hidden = true;
      error.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }
    error.hidden = true;
    resultName.textContent = name.split(" ")[0];
    resultSummary.textContent =
      "You asked about " + program + " (" + day + "), booked as " +
      who.charAt(0).toLowerCase() + who.slice(1) + ". We will reply to " + email +
      " to confirm your time once online sending is connected.";
    result.hidden = false;
    result.scrollIntoView({ behavior: "smooth", block: "center" });
  });
})();
