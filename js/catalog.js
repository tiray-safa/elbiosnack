// Kartu menu, filter, detail menu, dan keranjang pesanan (panel dari kanan).
(function () {
  var rp = Cart.rp, data = window.MENU_DATA || [];
  var FB = { kue: "images/hero-kue.jpg", snack: "images/hero-snack.jpg", nasi: "images/hero-nasi.jpg" };
  var CAT = { kue: "Kue Basah Satuan", snack: "Snack Box & Kemasan Mika", nasi: "Nasi Box" };
  var photo = function (p) { return '<img src="' + p.image + '" alt="' + p.name + '" loading="lazy" onerror="this.onerror=null;this.src=\'' + FB[p.category] + '\'">'; };
  function card(p) {
    return '<article class="card"><div class="ph">' + photo(p) + '</div><div class="cb"><span class="tag">' + p.tag + "</span><h3>" + p.name + '</h3><p class="price">' + rp(p.price) + " <small>/" + p.unit + '</small></p><p class="min">Min. order ' + p.min + " " + p.unit + '</p><div class="cf2"><button class="btn ghost sm" data-detail="' + p.id + '">Lihat Detail</button><button class="btn sm" data-add="' + p.id + '">+ Tambah</button></div></div></article>';
  }
  function show(el, list) { el.innerHTML = list.map(card).join(""); }
  var feat = document.getElementById("featured");
  if (feat) show(feat, [11, 3, 14, 18].map(function (id) { return Cart.prod(id); }));
  var all = document.getElementById("menu-grid");
  if (all) {
    var cats = [["all", "Semua Menu"], ["kue", "Kue Satuan"], ["snack", "Snack Box & Kemasan Mika"], ["nasi", "Nasi Box"]];
    var fl = document.getElementById("filters");
    fl.innerHTML = cats.map(function (c) {
      var n = c[0] === "all" ? data.length : data.filter(function (p) { return p.category === c[0]; }).length;
      return '<button data-cat="' + c[0] + '">' + c[1] + " (" + n + ")</button>";
    }).join("");
    var pick = function (c) {
      [].forEach.call(fl.children, function (b) { b.classList.toggle("on", b.dataset.cat === c); });
      show(all, c === "all" ? data : data.filter(function (p) { return p.category === c; }));
    };
    fl.onclick = function (e) { if (e.target.dataset.cat) pick(e.target.dataset.cat); };
    var q = new URLSearchParams(location.search).get("cat");
    pick(q && cats.some(function (c) { return c[0] === q; }) ? q : "all");
  }

  /* ---- keranjang (panel kanan) ---- */
  document.body.insertAdjacentHTML("beforeend",
    '<div class="ov" id="ov"></div><aside class="drawer" id="drawer" aria-label="Daftar pesanan" aria-hidden="true"><div class="dh"><h2>Daftar pesanan</h2><button data-dclose aria-label="Tutup">&times;</button></div><div class="db" id="dbody"></div><div class="df"><div class="et"><span>Estimasi total</span><b id="dtotal">Rp0</b></div><button class="btn wab" id="checkout" type="button">Checkout via WhatsApp</button><p class="note">Minimal pemesanan: 50 pcs (khusus onde-onde ketawa min. 3 mika). DP minimal 50%, pemesanan ideal H-3 atau H-4.</p></div></aside>');
  var dr = document.getElementById("drawer"), ov = document.getElementById("ov"), body = document.getElementById("dbody");
  var openD = function (o) { dr.classList.toggle("open", o); ov.classList.toggle("on", o); dr.setAttribute("aria-hidden", !o); document.body.style.overflow = o ? "hidden" : ""; };
  var draw = function () {
    var L = Cart.list();
    document.getElementById("dtotal").textContent = rp(Cart.total());
    body.innerHTML = L.length ? L.map(function (x) {
      return '<div class="crow"><div class="ph sm">' + photo(x.p) + '</div><div class="ci"><b>' + x.p.name + "</b><span>" + rp(x.p.price) + " / " + x.p.unit + '</span><span class="mo">Min. order ' + x.p.min + " " + x.p.unit + "</span><small>Subtotal: " + rp(x.sub) + '</small></div><div class="qty"><button data-q="' + x.p.id + '" data-d="-' + x.p.step + '" aria-label="Kurangi">&minus;</button><input type="number" min="' + x.p.min + '" value="' + x.qty + '" data-qin="' + x.p.id + '" aria-label="Jumlah"><button data-q="' + x.p.id + '" data-d="' + x.p.step + '" aria-label="Tambah">+</button><button class="rm" data-rm="' + x.p.id + '" aria-label="Hapus">&times;</button></div></div>';
    }).join("") : '<div class="empty"><h3>Daftar pesanan masih kosong</h3><p>Pilih menu favoritmu, lalu klik + Tambah.</p><a class="btn" href="menu.html">Lihat menu</a></div>';
  };
  Cart.onChange(draw); draw();
  document.getElementById("checkout").onclick = function () {
    if (!Cart.count()) { toast("Daftar pesanan masih kosong"); return; }
    window.open(waLink(Cart.message()), "_blank");
  };
  body.addEventListener("click", function (e) {
    var q = e.target.closest("[data-q]"), r = e.target.closest("[data-rm]");
    if (q) { var l = Cart.list().filter(function (x) { return x.p.id === +q.dataset.q; })[0]; Cart.setQty(l.p.id, l.qty + +q.dataset.d); }
    if (r) Cart.remove(+r.dataset.rm);
  });
  body.addEventListener("change", function (e) { if (e.target.dataset.qin) Cart.setQty(+e.target.dataset.qin, +e.target.value); });
  ov.onclick = function () { openD(false); };
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") openD(false); });

  /* ---- detail menu (di tengah layar) ---- */
  var dlg, cur;
  var sync = function () { dlg.querySelector("[data-qin2]").value = cur.qty; dlg.querySelector("#dsub").textContent = rp(cur.p.price * cur.qty); };
  document.addEventListener("click", function (e) {
    var a = e.target.closest("[data-add]"), d = e.target.closest("[data-detail]");
    if (e.target.closest("[data-drawer]")) openD(true);
    if (e.target.closest("[data-dclose]")) openD(false);
    if (a) { var p = Cart.prod(+a.dataset.add), n = Cart.add(p.id); toast("\u2713 " + p.name + " (" + n + " " + p.unit + ") ditambahkan"); }
    if (d) {
      var x = Cart.prod(+d.dataset.detail); cur = { p: x, qty: x.min };
      if (!dlg) { dlg = document.createElement("dialog"); dlg.className = "dlg"; document.body.appendChild(dlg); dlg.addEventListener("click", function (ev) {
        if (ev.target === dlg || ev.target.closest("[data-close]")) dlg.close();
        var s = ev.target.closest("[data-dq]");
        if (s) { cur.qty = Math.max(cur.p.min, cur.qty + +s.dataset.dq * cur.p.step); sync(); }
        if (ev.target.closest("[data-addqty]")) { var n = Cart.add(cur.p.id, cur.qty); toast("\u2713 " + cur.p.name + " (" + n + " " + cur.p.unit + ") ditambahkan"); dlg.close(); }
      }); dlg.addEventListener("change", function (ev) { if (ev.target.dataset.qin2 !== undefined) { cur.qty = Math.max(cur.p.min, Math.round(+ev.target.value) || cur.p.min); sync(); } }); }
      dlg.innerHTML = '<button class="x" data-close aria-label="Tutup">&times;</button><div class="ph big">' + photo(x) + '<span class="badge">' + CAT[x.category] + '</span></div><div class="cb"><div class="dtop"><h3>' + x.name + '</h3><p class="price">' + rp(x.price) + " <small>/" + x.unit + '</small></p></div><p><span class="tag">' + x.tag + '</span> <b class="mo">Min. order ' + x.min + " " + x.unit + "</b></p><p>" + x.desc + '</p><div class="feat"><div><i>\uD83C\uDF43</i>Bahan Alami</div><div><i>\u2728</i>100% Halal</div><div><i>\uD83D\uDD25</i>Fresh Diolah</div></div><div class="qbox"><div><b>Jumlah Pesanan (' + x.unit + ')</b><div class="qty"><button data-dq="-1" aria-label="Kurangi">&minus;</button><input type="number" data-qin2 min="' + x.min + '" value="' + x.min + '"><button data-dq="1" aria-label="Tambah">+</button></div></div><div class="sub"><small>Subtotal:</small><b id="dsub"></b></div></div><button class="btn wide" data-addqty>+ Tambah ke Pesanan</button></div>';
      sync(); dlg.showModal();
    }
  });
})();
