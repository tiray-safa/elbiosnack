// Daftar artikel, pencarian, dan halaman baca artikel.
(function () {
  var A = window.ARTICLES || [];
  var item = function (a, big) {
    return '<a class="acard' + (big ? " big" : "") + '" href="artikel.html?id=' + a.id + '"><img src="' + a.image + '" alt="" loading="lazy"><div><h3>' + a.title + "</h3><time>" + a.date + "</time></div></a>";
  };
  var home = document.getElementById("home-articles");
  if (home) home.innerHTML = A.slice(0, 3).map(function (a) { return item(a); }).join("");
  var list = document.getElementById("blog-list");
  if (list) {
    var cnt = document.getElementById("blog-count"), s = document.getElementById("blog-search");
    var draw = function () {
      var q = s.value.toLowerCase(), r = A.filter(function (a) { return a.title.toLowerCase().indexOf(q) > -1; });
      cnt.textContent = "Ada " + r.length + " artikel";
      list.innerHTML = r.length ? r.map(function (a) { return item(a, true); }).join("") : "<p>Artikel tidak ditemukan.</p>";
    };
    s.oninput = draw; draw();
  }
  var v = document.getElementById("article-view");
  if (v) {
    var id = new URLSearchParams(location.search).get("id");
    var a = A.filter(function (x) { return x.id === id; })[0] || A[0];
    document.title = a.title + " | elbiosnack";
    v.innerHTML = '<p class="eyebrow">Blog</p><h1>' + a.title + "</h1><time>" + a.date + '</time><img src="' + a.image + '" alt="">' + a.body.split("\n\n").map(function (p) { return "<p>" + p + "</p>"; }).join("") + '<p><a class="btn" href="menu.html">Lihat menu</a> <a class="btn ghost" href="blog.html">Semua artikel</a></p>';
  }
})();
