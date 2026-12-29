$(document).ready(function () {
  // 1. Apply saved theme preference
  const savedTheme = localStorage.getItem("portfolio_theme") || "light";
  if (savedTheme === "dark") {
    $("html").attr("data-theme", "dark");
    $("#themeToggle").text("☀️").attr("aria-label", "Switch to light mode");
  }

  // 2. Theme toggle handler
  $("#themeToggle").on("click", function () {
    const isDark = $("html").attr("data-theme") === "dark";
    if (isDark) {
      $("html").removeAttr("data-theme");
      localStorage.setItem("portfolio_theme", "light");
      $(this).text("🌙").attr("aria-label", "Switch to dark mode");
    } else {
      $("html").attr("data-theme", "dark");
      localStorage.setItem("portfolio_theme", "dark");
      $(this).text("☀️").attr("aria-label", "Switch to light mode");
    }
  });

  // 3. Mobile navigation drawer toggle
  $("#menuToggle").on("click", function () {
    $("#navLinks").toggleClass("open");
  });

  // Close mobile menu when a link is clicked
  $("#navLinks a").on("click", function () {
    $("#navLinks").removeClass("open");
  });

  // 4. Highlight active page link
  const currentPage = window.location.pathname.split("/").pop() || "index.html";
  $("#navLinks a").each(function () {
    const href = $(this).attr("href");
    if (href === currentPage) {
      $(this).addClass("active");
    }
  });

  // 5. Scroll reveal animation
  function revealOnScroll() {
    const windowBottom = $(window).scrollTop() + $(window).height() - 30;
    $(".reveal").each(function () {
      if ($(this).offset().top < windowBottom) {
        $(this).addClass("visible");
      }
    });
  }
  revealOnScroll();
  $(window).on("scroll", revealOnScroll);

  // 6. Back-to-top button visibility and action
  $(window).on("scroll", function () {
    if ($(this).scrollTop() > 260) {
      $("#backToTop").fadeIn(200);
    } else {
      $("#backToTop").fadeOut(200);
    }
  });

  $("#backToTop").on("click", function () {
    $("html, body").animate({ scrollTop: 0 }, 350);
  });

  // 7. Interactive jQuery skill category filtering (resume.html)
  $(".filter-btn").on("click", function () {
    const category = $(this).data("filter");
    $(".filter-btn").removeClass("active");
    $(this).addClass("active");

    if (category === "all") {
      $(".skill-tag").fadeIn(180);
    } else {
      $(".skill-tag").each(function () {
        if ($(this).data("category") === category) {
          $(this).fadeIn(180);
        } else {
          $(this).fadeOut(140);
        }
      });
    }
  });

  // 8. Print button handler (resume.html & biodata.html)
  $("#printBtn").on("click", function () {
    window.print();
  });

  // 9. Accordion toggle (biodata.html)
  $(".accordion-trigger").on("click", function () {
    const $panel = $(this).next(".accordion-panel");
    const $icon = $(this).find(".acc-icon");
    $panel.slideToggle(220);
    $icon.text($icon.text() === "+" ? "−" : "+");
  });

  // 10. Client-side form validation with jQuery (contact.html)
  $("#contactForm").on("submit", function (e) {
    e.preventDefault();
    let isValid = true;
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    function validateField(selector, condition) {
      const $group = $(selector).closest(".form-group");
      if (condition) {
        $group.removeClass("has-error");
      } else {
        $group.addClass("has-error");
        isValid = false;
      }
    }

    const name = $.trim($("#name").val());
    const email = $.trim($("#email").val());
    const subject = $.trim($("#subject").val());
    const message = $.trim($("#message").val());

    validateField("#name", name.length >= 2);
    validateField("#email", emailPattern.test(email));
    validateField("#subject", subject.length >= 3);
    validateField("#message", message.length >= 10);

    if (isValid) {
      $("#formSuccess")
        .hide()
        .html(
          "Thank you, <strong>" +
            $("<div>").text(name).html() +
            "</strong>! Your message has been validated and recorded locally for demo purposes."
        )
        .slideDown(250);
      this.reset();
    } else {
      $("#formSuccess").slideUp(150);
    }
  });
});
