$(function () {
  // Typing effect
  var words = [
    "Front End Developer",
    "Responsive Web Designer",
    "JavaScript Learner",
  ];
  var w = 0,
    c = 0,
    del = false;
  function type() {
    var word = words[w];
    $("#typed").text(word.substring(0, c));
    if (!del && c < word.length) {
      c++;
      setTimeout(type, 90);
    } else if (!del) {
      del = true;
      setTimeout(type, 1400);
    } else if (c > 0) {
      c--;
      setTimeout(type, 45);
    } else {
      del = false;
      w = (w + 1) % words.length;
      setTimeout(type, 300);
    }
  }
  type();

  // Navbar background and footer year
  var backToTop = $("#backToTop");
  $(window)
    .on("scroll", function () {
      var isScrolled = $(this).scrollTop() > 40;
      $("#nav").toggleClass("scrolled", isScrolled);
      var showBackToTop = $(this).scrollTop() > 400;
      backToTop
        .toggleClass("is-visible", showBackToTop)
        .attr("aria-hidden", String(!showBackToTop))
        .attr("tabindex", showBackToTop ? "0" : "-1");
    })
    .trigger("scroll");
  backToTop.on("click", function () {
    window.scrollTo(0, 0);
  });
  $("#year").text(new Date().getFullYear());
  $("#menu .nav-link").on("click", function () {
    $("#menu").collapse("hide");
  });
  $("#themeToggle").on("click", function () {
    var isLight =
      document.documentElement.getAttribute("data-theme") !== "light";
    document.documentElement.setAttribute(
      "data-theme",
      isLight ? "light" : "dark",
    );
    $(this)
      .attr("aria-pressed", String(isLight))
      .attr(
        "aria-label",
        isLight ? "Switch to dark theme" : "Switch to light theme",
      )
      .text(isLight ? "Dark mode" : "Light mode");
  });

  // Scroll reveal and skill bars
  var io = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          $(e.target).addClass("show");
          $(e.target)
            .find(".bar i")
            .each(function () {
              $(this).css("width", $(this).data("w") + "%");
            });
          io.unobserve(e.target);
        }
      });
    },
    { threshold: 0.15 },
  );
  $(".reveal").each(function () {
    io.observe(this);
  });

  // Validate contact form and show an on-page confirmation.
  $("#contactForm").on("submit", function (ev) {
    ev.preventDefault();
    var n = $("#name").val().trim(),
      e = $("#email").val().trim(),
      m = $("#message").val().trim();
    if (!n || !/^\S+@\S+\.\S+$/.test(e) || !m) {
      $("#formMsg").text(
        "Please enter your name, a valid email and a message.",
      );
      return;
    }
    $("#formMsg").text("");
    bootstrap.Modal.getOrCreateInstance(
      document.getElementById("thankYouModal"),
    ).show();
  });
});
