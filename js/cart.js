// Keranjang pesanan (disimpan di browser pengunjung).
(function () {
  var K = "elbiosnack_cart", lines = [], subs = [];
  var rp = function (n) { return "Rp" + n.toLocaleString("id-ID"); };
  var prod = function (id) { return (window.MENU_DATA || []).filter(function (p) { return p.id === id; })[0]; };
  try { lines = JSON.parse(localStorage.getItem(K)) || []; } catch (e) { lines = []; }
  lines = lines.filter(function (l) { return prod(l.id); });
  function save() { try { localStorage.setItem(K, JSON.stringify(lines)); } catch (e) {} subs.forEach(function (f) { f(); }); }
  var C = window.Cart = {
    rp: rp, prod: prod,
    count: function () { return lines.length; },
    list: function () { return lines.map(function (l) { var p = prod(l.id); return { p: p, qty: l.qty, sub: p.price * l.qty }; }); },
    total: function () { return C.list().reduce(function (s, x) { return s + x.sub; }, 0); },
    onChange: function (f) { subs.push(f); },
    add: function (id, qty) {
      var p = prod(id), l = lines.filter(function (x) { return x.id === id; })[0];
      qty = Math.max(p.min, qty || p.min);
      if (l) l.qty += qty; else lines.push({ id: id, qty: qty });
      save();
      return qty;
    },
    setQty: function (id, q) {
      var p = prod(id), l = lines.filter(function (x) { return x.id === id; })[0];
      if (l) { l.qty = Math.max(p.min, Math.round(q) || p.min); save(); }
    },
    remove: function (id) { lines = lines.filter(function (x) { return x.id !== id; }); save(); },
    message: function () {
      var m = "Halo elbiosnack, saya ingin memesan:\n";
      C.list().forEach(function (x) { m += "- " + x.p.name + " x " + x.qty + " " + x.p.unit + " (" + rp(x.p.price) + ") = " + rp(x.sub) + "\n"; });
      return m + "Perkiraan total: " + rp(C.total()) + "\nTanggal acara: \nMohon konfirmasi ketersediaan dan total biayanya. Terima kasih.";
    }
  };
})();
