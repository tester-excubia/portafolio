(function () {
  var USER = "maxiusofmaximus";
  var grid = document.getElementById("grid");
  var count = document.getElementById("count");
  var q = document.getElementById("q");
  var repos = [];

  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }

  function link(href, text) {
    var a = el("a", null, text);
    a.href = href;
    a.target = "_blank";
    a.rel = "noopener";
    return a;
  }

  function render() {
    var t = q.value.trim().toLowerCase();
    var list = repos.filter(function (r) {
      return !t || (r.name + " " + (r.description || "") + " " + (r.language || "")).toLowerCase().indexOf(t) !== -1;
    });
    grid.textContent = "";
    list.forEach(function (r) {
      var c = el("article", "card");
      var h = el("h2");
      h.appendChild(link(r.url, r.name));
      c.appendChild(h);
      c.appendChild(el("p", null, r.description || "Sin descripción."));
      var m = el("div", "meta");
      m.appendChild(r.language ? el("span", "lang", r.language) : el("span"));
      if (r.stars) m.appendChild(el("span", null, "★ " + r.stars));
      c.appendChild(m);
      var l = el("div", "links");
      l.appendChild(link(r.url, "Repositorio"));
      if (r.homepage) l.appendChild(link(r.homepage, "Sitio"));
      c.appendChild(l);
      grid.appendChild(c);
    });
    count.textContent = list.length + " proyecto" + (list.length === 1 ? "" : "s");
  }

  function normalize(x) {
    return {
      name: x.name, description: x.description, url: x.html_url || x.url,
      homepage: x.homepage, language: x.language, stars: x.stargazers_count || x.stars || 0
    };
  }

  // 1) Instantánea incluida en el sitio; 2) actualización en vivo desde la API de GitHub.
  fetch("repos.json").then(function (r) { return r.json(); }).then(function (d) {
    repos = d.map(normalize); render();
  }).catch(function () {}).then(function () {
    return fetch("https://api.github.com/users/" + USER + "/repos?per_page=100&type=owner&sort=pushed");
  }).then(function (r) { return r.ok ? r.json() : Promise.reject(); }).then(function (d) {
    repos = d.map(normalize); render();
  }).catch(function () {
    if (!repos.length) count.textContent = "No se pudieron cargar los proyectos.";
  });

  q.addEventListener("input", render);
})();
