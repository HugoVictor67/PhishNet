/* PhishNet site search (optional JavaScript).
   The site works fully without this file: the nav chips always work.
   This only turns on the search bar in the header. */
document.documentElement.classList.add("js");

(function () {
  var inPages = location.pathname.indexOf("/pages/") !== -1;

  var items = [
    { title: "Home", file: "index.html", text: "start intro video quick tips facts overview", desc: "Start here for the one-minute intro and quick tips." },
    { title: "Why Privacy Matters", file: "why-privacy.html", text: "privacy data leak identity theft statistics numbers chart table facebook breach", desc: "Why personal data is worth protecting, with figures for the Philippines." },
    { title: "Spot the Scam", file: "spot-the-scam.html", text: "scam phishing fake message link prize urgent text email", desc: "Warning signs of fake messages and what to do about them." },
    { title: "Privacy Settings", file: "privacy-settings.html", text: "settings facebook instagram tiktok audience tags profile private account", desc: "Step-by-step guides to lock down your social media accounts." },
    { title: "Passwords and 2FA", file: "passwords-2fa.html", text: "password passphrase two-factor 2fa authenticator login strong", desc: "Build strong passphrases and turn on a second step for login." },
    { title: "Think Before You Post", file: "think-before-you-post.html", text: "post share photos location oversharing social media tags", desc: "What to check before you share something online." },
    { title: "Report and Get Help", file: "get-help.html", text: "report help hacked account faq questions contact", desc: "Where to report a problem and answers to common questions." },
    { title: "About and Sources", file: "about.html", text: "about sources credits references", desc: "Where the facts on this site come from." }
  ];

  function urlFor(file) {
    if (inPages) { return file === "index.html" ? "../index.html" : file; }
    return file === "index.html" ? "index.html" : "pages/" + file;
  }

  function find(query) {
    var terms = query.toLowerCase().split(/\s+/).filter(Boolean);
    if (!terms.length) { return []; }
    return items.filter(function (item) {
      var hay = (item.title + " " + item.text + " " + item.desc).toLowerCase();
      return terms.every(function (t) { return hay.indexOf(t) !== -1; });
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    var form = document.querySelector(".search");
    if (!form) { return; }
    var input = form.querySelector("input");
    var list = document.getElementById("search-results");
    var status = document.getElementById("search-status");

    function close() { list.hidden = true; list.textContent = ""; }

    function render() {
      var query = input.value.trim();
      if (!query) { close(); status.textContent = ""; return []; }
      var results = find(query);
      list.textContent = "";
      if (!results.length) {
        var none = document.createElement("li");
        none.className = "search-empty";
        none.textContent = "No pages match \u201C" + query + "\u201D. Try a word like scam, password or settings.";
        list.appendChild(none);
        status.textContent = "No results";
      } else {
        results.forEach(function (item) {
          var li = document.createElement("li");
          var a = document.createElement("a");
          var strong = document.createElement("strong");
          var span = document.createElement("span");
          a.href = urlFor(item.file);
          strong.textContent = item.title;
          span.textContent = item.desc;
          a.appendChild(strong);
          a.appendChild(span);
          li.appendChild(a);
          list.appendChild(li);
        });
        status.textContent = results.length + (results.length === 1 ? " result" : " results");
      }
      list.hidden = false;
      return results;
    }

    input.addEventListener("input", render);
    input.addEventListener("focus", render);

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      var results = render();
      if (results.length) { location.href = urlFor(results[0].file); }
    });

    input.addEventListener("keydown", function (event) {
      if (event.key === "ArrowDown") {
        var first = list.querySelector("a");
        if (first) { event.preventDefault(); first.focus(); }
      } else if (event.key === "Escape") {
        close();
      }
    });

    list.addEventListener("keydown", function (event) {
      var links = Array.prototype.slice.call(list.querySelectorAll("a"));
      var i = links.indexOf(document.activeElement);
      if (event.key === "ArrowDown" && i < links.length - 1) {
        event.preventDefault(); links[i + 1].focus();
      } else if (event.key === "ArrowUp") {
        event.preventDefault();
        if (i > 0) { links[i - 1].focus(); } else { input.focus(); }
      } else if (event.key === "Escape") {
        close(); input.focus();
      }
    });

    document.addEventListener("click", function (event) {
      if (!form.contains(event.target) && !list.contains(event.target)) { close(); }
    });
  });
})();
