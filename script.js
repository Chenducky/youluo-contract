// 全站共用原生 JavaScript：4 個頁面皆引入。
// 每個功能都先確認元素存在，避免在其他分頁報錯。
document.addEventListener("DOMContentLoaded", function () {
  document.documentElement.classList.add("js");

  // 1. 手機版漢堡選單
  var menuToggle = document.getElementById("menuToggle");
  var navLinks = document.getElementById("navLinks");
  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", function () {
      var open = navLinks.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", open ? "true" : "false");
      menuToggle.textContent = open ? "✕" : "☰";
    });
    navLinks.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () {
        navLinks.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.textContent = "☰";
      });
    });
  }

  // 2. 職業定位篩選（gameplay.html）
  var filterButtons = document.querySelectorAll(".filter-btn");
  var classCards = document.querySelectorAll(".class-card");
  if (filterButtons.length > 0 && classCards.length > 0) {
    filterButtons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var role = btn.dataset.filter;
        filterButtons.forEach(function (b) {
          b.classList.remove("active");
          b.setAttribute("aria-pressed", "false");
        });
        btn.classList.add("active");
        btn.setAttribute("aria-pressed", "true");
        classCards.forEach(function (card) {
          var match = role === "all" || card.dataset.role === role;
          card.classList.toggle("is-hidden", !match);
        });
      });
    });
  }

  // 3. FAQ 手風琴（gameplay.html）
  var faqQuestions = document.querySelectorAll(".faq-question");
  if (faqQuestions.length > 0) {
    faqQuestions.forEach(function (q) {
      q.addEventListener("click", function () {
        var item = q.parentElement;
        var answer = item.querySelector(".faq-answer");
        var isOpen = item.classList.toggle("open");
        q.setAttribute("aria-expanded", isOpen ? "true" : "false");
        answer.style.maxHeight = isOpen ? answer.scrollHeight + "px" : "0";
      });
    });
  }

  // 4. 試玩候補表單驗證與成功提示（contact.html）
  var form = document.getElementById("signupForm");
  var success = document.getElementById("formSuccess");
  if (form && success) {
    var rules = [
      { id: "nickname", test: function (v) { return v.trim().length > 0; }, msg: "請輸入暱稱。" },
      { id: "email", test: function (v) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()); }, msg: "請輸入正確的 Email 格式。" },
      { id: "class", test: function (v) { return v !== ""; }, msg: "請選擇偏好職業。" }
    ];
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      var ok = true;
      success.hidden = true;
      rules.forEach(function (r) {
        var field = document.getElementById(r.id);
        var err = document.getElementById(r.id + "-error");
        var valid = r.test(field.value);
        field.classList.toggle("invalid", !valid);
        err.textContent = valid ? "" : r.msg;
        if (!valid) ok = false;
      });
      var consent = document.getElementById("consent");
      var consentErr = document.getElementById("consent-error");
      consentErr.textContent = consent.checked ? "" : "請勾選同意後再送出。";
      if (!consent.checked) ok = false;
      if (ok) {
        form.reset();
        success.hidden = false;
        success.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }
    });
  }

  // 5. 捲動進場動畫
  var targets = document.querySelectorAll(".section .container > *");
  targets.forEach(function (el) { el.classList.add("reveal"); });
  if (!("IntersectionObserver" in window)) {
    targets.forEach(function (el) { el.classList.add("is-visible"); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("is-visible"); io.unobserve(e.target); }
      });
    }, { threshold: 0.1 });
    targets.forEach(function (el) { io.observe(el); });
  }

  // TODO: Phase 2 之後的互動擴充區
});
