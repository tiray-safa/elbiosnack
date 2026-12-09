(function () {
  var C = window.APP_CONFIG;
  window.waLink = function (t) { return "https://wa.me/" + C.whatsappNumber + "?text=" + encodeURIComponent(t); };
  var cur = (location.pathname.split("/").pop() || "index").replace(".html", "") || "index";
  var L = [["tentang", "Tentang"], ["menu", "Menu & Paket"], ["jejak-sajian", "Jejak Sajian"], ["cara-pesan", "Cara Pesan"], ["blog", "Blog"]];
  var nav = L.map(function (p) {
    return '<a href="' + p[0] + '.html"' + (p[0] === cur ? ' class="on" aria-current="page"' : "") + ">" + p[1].replace("&", "&amp;") + "</a>";
  }).join("") + '<button class="cartbtn" type="button" data-drawer>Pesanan <span class="cartcount">0</span></button>';
  var h = document.getElementById("site-header");
  if (h) h.innerHTML =
    '<div class="bar-top">Dibuat berdasarkan pesanan. Pemesanan minimal ' + C.minOrderLeadDays + ".</div>" +
    '<header class="top"><div class="wrap bar"><a class="brand" href="index.html" aria-label="' + C.brandName + ', ke beranda"><img src="images/logo.svg" alt="" width="38" height="38"><span>' + C.brandName + "<small>Homemade catering</small></span></a>" +
    '<button class="burger" aria-label="Buka menu" aria-expanded="false">Menu</button><nav class="nav">' + nav + "</nav></div></header>";
  var f = document.getElementById("site-footer");
  if (f) f.innerHTML = '<footer class="ft"><div class="wrap"><div class="row"><div class="brandt"><b>' + C.brandName + "</b><span>" + C.tagline + '</span></div><nav>' +
    '<a href="index.html">Home</a>' +
    L.map(function (p) { return '<a href="' + p[0] + '.html">' + p[1].replace("&", "&amp;") + "</a>"; }).join("") + '</nav></div><div class="info"><span>WhatsApp: <strong>' + C.whatsappDisplay + "</strong></span><span>" + C.address + "</span><span>" + C.openingHours + '</span></div><p class="copy">&copy; ' + new Date().getFullYear() + " " + C.brandName + (C.credit ? " " + C.credit : "") + '</p></div></footer>' +
    '<a class="wa" href="' + waLink("Halo elbiosnack, saya mau tanya menu.") + '" target="_blank" rel="noopener">Halo admin, saya mau pesan</a><div class="toast" id="toast" role="status"></div>';
  [].forEach.call(document.querySelectorAll("[data-wa]"), function (a) { a.href = waLink(a.getAttribute("data-wa")); a.innerHTML = a.innerHTML.replace("{num}", C.whatsappDisplay); });
  var upd = function () { [].forEach.call(document.querySelectorAll(".cartcount"), function (e) { e.textContent = Cart.count(); }); };
  Cart.onChange(upd); upd();
  window.toast = function (m) { var t = document.getElementById("toast"); t.textContent = m; t.classList.add("on"); clearTimeout(t._t); t._t = setTimeout(function () { t.classList.remove("on"); }, 2200); };
})();