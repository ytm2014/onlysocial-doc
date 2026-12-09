// Collapsible sidebar sections. Click (or Enter/Space on) a section heading to
// open or close it. The section holding the current page is always open, and
// sections you open stay open as you move between pages (saved in localStorage).
(function () {
  var KEY = "os-nav-open";

  function load() {
    try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch (e) { return []; }
  }
  function save(list) {
    try { localStorage.setItem(KEY, JSON.stringify(list)); } catch (e) {}
  }
  function title(header) {
    return (header.textContent || "").trim();
  }
  function sections() {
    var out = [];
    document.querySelectorAll("#sidebar-content .sidebar-group-header").forEach(function (h) {
      var box = h.parentElement;
      if (box && box.querySelector(":scope > ul.sidebar-group")) out.push([h, box]);
    });
    return out;
  }
  function setState(h, box, open) {
    box.setAttribute("data-os-collapsed", open ? "false" : "true");
    h.setAttribute("role", "button");
    h.setAttribute("tabindex", "0");
    h.setAttribute("aria-expanded", open ? "true" : "false");
  }
  function apply() {
    var open = load();
    sections().forEach(function (s) {
      var active = !!s[1].querySelector('li[data-active="true"]');
      setState(s[0], s[1], active || open.indexOf(title(s[0])) !== -1);
    });
  }
  function toggle(h) {
    var box = h.parentElement;
    var nowOpen = box.getAttribute("data-os-collapsed") === "true";
    var open = load().filter(function (t) { return t !== title(h); });
    if (nowOpen) open.push(title(h));
    save(open);
    setState(h, box, nowOpen);
  }

  document.addEventListener("click", function (e) {
    var h = e.target.closest && e.target.closest("#sidebar-content .sidebar-group-header");
    if (h) { e.preventDefault(); toggle(h); }
  });
  document.addEventListener("keydown", function (e) {
    if (e.key !== "Enter" && e.key !== " ") return;
    var h = e.target.closest && e.target.closest("#sidebar-content .sidebar-group-header");
    if (h) { e.preventDefault(); toggle(h); }
  });

  apply();
  window.addEventListener("mintlify:navigate", function () { setTimeout(apply, 0); });
  // The sidebar can render a moment after the script runs.
  setTimeout(apply, 300);
  setTimeout(apply, 1200);
})();
