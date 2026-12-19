(function () {
  var C = window.APP_CONFIG;
  window.waLink = function (t) { return "https://wa.me/" + C.whatsappNumber + "?text=" + encodeURIComponent(t); };
  var cur = (location.pathname.split("/").pop() || "index").replace(".html", "") || "index";
  var L = [["tentang", "Tentang"], ["menu", "Menu & Paket"], ["jejak-sajian", "Jejak Sajian"], ["cara-pesan", "Cara Pesan"], ["blog", "Blog"], ["kontak", "Kontak"]];
  var nav = L.map(function (p) {
    return '<a href="' + p[0] + '.html"' + (p[0] === cur ? ' class="on" aria-current="page"' : "") + ">" + p[1].replace("&", "&amp;") + "</a>";
  }).join("") + '<button class="cartbtn" type="button" data-drawer aria-label="Buka keranjang"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="9" cy="21" r="1"></circle><circle cx="20" cy="21" r="1"></circle><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path></svg><span class="cartcount">0</span></button>';
  var h = document.getElementById("site-header");
  if (h) h.innerHTML =
    '<div class="bar-top">Dibuat berdasarkan pesanan. Pemesanan minimal ' + C.minOrderLeadDays + ".</div>" +
    '<header class="top"><div class="wrap bar"><a class="brand" href="index.html" aria-label="' + C.brandName + ', ke beranda"><img src="images/logo.svg" alt="" width="38" height="38"><span>' + C.brandName + "<small>Homemade catering</small></span></a>" +
    '<button class="burger" aria-label="Buka menu" aria-expanded="false">Menu</button><nav class="nav">' + nav + "</nav></div></header>";
  var f = document.getElementById("site-footer");
  if (f) f.innerHTML = '<footer class="ft"><div class="wrap"><div class="row"><div class="brandt"><b>' + C.brandName + "</b><span>" + C.tagline + '</span></div><nav>' +
    '<a href="index.html">Home</a>' +
    L.map(function (p) { return '<a href="' + p[0] + '.html">' + p[1].replace("&", "&amp;") + "</a>"; }).join("") + '</nav></div><div class="info"><span>WhatsApp: <strong>' + C.whatsappDisplay + "</strong></span><span>" + C.address + "</span><span>" + C.openingHours + '</span></div><p class="copy">&copy; ' + new Date().getFullYear() + " " + C.brandName + (C.credit ? " " + C.credit : "") + '</p></div></footer>' +
    '<button type="button" class="btt" id="btt-btn" aria-label="Kembali ke atas" title="Kembali ke atas"><svg class="btt-ring" viewBox="0 0 48 48" aria-hidden="true"><circle class="btt-bg" cx="24" cy="24" r="21"></circle><circle class="btt-prog" cx="24" cy="24" r="21"></circle></svg><svg class="btt-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="18 15 12 9 6 15"></polyline></svg></button><div class="toast" id="toast" role="status"></div>';
  [].forEach.call(document.querySelectorAll("[data-wa]"), function (a) { a.href = waLink(a.getAttribute("data-wa")); a.innerHTML = a.innerHTML.replace("{num}", C.whatsappDisplay); });
  var upd = function () { [].forEach.call(document.querySelectorAll(".cartcount"), function (e) { e.textContent = Cart.count(); }); };
  Cart.onChange(upd); upd();
  window.toast = function (m) { var t = document.getElementById("toast"); t.textContent = m; t.classList.add("on"); clearTimeout(t._t); t._t = setTimeout(function () { t.classList.remove("on"); }, 2200); };

  var btt = document.getElementById("btt-btn");
  var prog = btt && btt.querySelector(".btt-prog");
  if (btt && prog) {
    var c = 2 * Math.PI * 21;
    prog.style.strokeDasharray = c;
    prog.style.strokeDashoffset = c;
    var updateScroll = function () {
      var top = window.scrollY || document.documentElement.scrollTop;
      var max = document.documentElement.scrollHeight - window.innerHeight;
      var ratio = max > 0 ? Math.min(Math.max(top / max, 0), 1) : 0;
      prog.style.strokeDashoffset = c - ratio * c;
      btt.classList.toggle("show", top > 200);
    };
    window.addEventListener("scroll", updateScroll, { passive: true });
    updateScroll();
    btt.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }
})();