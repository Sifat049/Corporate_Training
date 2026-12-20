/* demo.js - frontend-only demo er jonno.
   Backend nai, tai form submit hole kono data save hoy na.
   Eta shudhu login redirect, logout ar ekta "demo" message dekhay. */
(function () {
  "use strict";

  // Demo account gulo (sir login dekhte parbe)
  var ACCOUNTS = {
    admin:       { pass: "Admin@123",    page: "admin/admin-panel.html" },
    hr_manager:  { pass: "Hr@12345",     page: "hr/hr.html" },
    trainer1:    { pass: "Trainer@123",  page: "trainer/1-dashboard.html" },
    employee1:   { pass: "Employee@123", page: "employee/employee.html" }
  };

  // Page folder er vitore (admin/, hr/ ...) thakle root e jawar prefix
  var inRole = /\/(admin|hr|trainer|employee|errors)\/[^\/]*$/.test(location.pathname);
  var root = inRole ? "../" : "";

  function toast(msg, type) {
    var box = document.createElement("div");
    box.textContent = msg;
    box.style.cssText = "position:fixed;top:18px;right:18px;z-index:9999;padding:12px 18px;border-radius:10px;" +
      "font:600 14px/1.4 system-ui,sans-serif;color:#fff;box-shadow:0 8px 24px rgba(0,0,0,.18);background:" +
      (type === "error" ? "#dc2626" : "#2563eb");
    document.body.appendChild(box);
    setTimeout(function () { box.remove(); }, 3500);
  }

  document.addEventListener("submit", function (e) {
    var form = e.target;
    e.preventDefault();
    e.stopImmediatePropagation();

    // Logout
    if (form.querySelector(".logout-btn")) { location.href = root + "index.html"; return; }

    // Login
    var u = form.querySelector('input[name="username"]');
    var p = form.querySelector('input[name="password"]');
    if (u && p && !form.querySelector('input[name="password2"], input[name="password1"]')) {
      var acc = ACCOUNTS[u.value.trim()];
      if (acc && acc.pass === p.value) { location.href = acc.page; }
      else { toast("Wrong username or password. Niche demo account gulo dekho.", "error"); }
      return;
    }

    // Delete confirm form hole age confirm
    var msg = form.getAttribute("data-confirm");
    if (msg && !window.confirm(msg)) return;

    toast("Frontend demo: data save hoy na (backend nai).");
  }, true);

  // Demo ribbon
  var tag = document.createElement("div");
  tag.textContent = "Frontend demo";
  tag.style.cssText = "position:fixed;right:12px;bottom:10px;z-index:9998;padding:4px 10px;border-radius:20px;" +
    "font:600 11px system-ui,sans-serif;color:#475569;background:rgba(255,255,255,.9);border:1px solid #cbd5e1;pointer-events:none";
  document.body.appendChild(tag);
})();
