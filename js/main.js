// Slider hero, menu mobile, video, slider ulasan.
(function () {
  var C = window.APP_CONFIG;
  var b = document.querySelector(".burger"), n = document.querySelector(".nav");
  if (b) b.onclick = function () { var o = n.classList.toggle("open"); b.setAttribute("aria-expanded", o); };

  var s = document.querySelector(".slider");
  if (s) {
    var sl = [].slice.call(s.querySelectorAll(".slide")), dots = s.querySelector(".dots"), i = 0, t;
    var go = function (k, user) {
      i = (k + sl.length) % sl.length;
      sl.forEach(function (e, j) { e.classList.toggle("on", j === i); });
      [].forEach.call(dots.children, function (d, j) { d.classList.toggle("on", j === i); });
      if (user) play();
    };
    var play = function () {
      clearInterval(t);
      if (!matchMedia("(prefers-reduced-motion: reduce)").matches) t = setInterval(function () { go(i + 1); }, 5000);
    };
    sl.forEach(function (_, k) {
      var d = document.createElement("button");
      d.setAttribute("aria-label", "Slide " + (k + 1));
      d.onclick = function () { go(k, true); };
      dots.appendChild(d);
    });
    s.querySelector(".prev").onclick = function () { go(i - 1, true); };
    s.querySelector(".next").onclick = function () { go(i + 1, true); };
    s.onmouseenter = function () { clearInterval(t); };
    s.onmouseleave = play;
    go(0); play();
  }

  var v = document.getElementById("video");
  if (v) {
    if (C.youtubeId) v.innerHTML = '<iframe src="https://www.youtube.com/embed/' + C.youtubeId + '" title="Video dapur elbiosnack" allowfullscreen loading="lazy"></iframe>';
    else if (C.videoFile) v.innerHTML = '<video controls preload="metadata" poster="images/dapur.svg" src="' + C.videoFile + '"></video>';
    else v.innerHTML = '<img src="images/dapur.svg" alt="Dapur elbiosnack"><span class="soon">Video dapur segera hadir</span>';
  }

  var rt = document.getElementById("reviews");
  if (rt) {
    var R = window.REVIEWS, tr = rt.querySelector(".rtrack"), dt = rt.querySelector(".rdots"), pg = 0;
    tr.innerHTML = R.map(function (r) {
      return '<div class="rv"><figure><blockquote>&ldquo;' + r.t + '&rdquo;</blockquote><figcaption class="who"><span class="av">' + r.n.charAt(0) + "</span><span><b>" + r.n + "</b><small>Pelanggan, " + r.e + "</small></span></figcaption></figure></div>";
    }).join("");
    var per = function () { return innerWidth > 900 ? 3 : innerWidth > 600 ? 2 : 1; };
    var show = function (k) {
      var pages = Math.ceil(R.length / per());
      pg = (k + pages) % pages;
      tr.style.transform = "translateX(-" + pg * 100 + "%)";
      dt.innerHTML = Array.apply(null, Array(pages)).map(function (_, j) { return '<i class="' + (j === pg ? "on" : "") + '"></i>'; }).join("");
    };
    rt.querySelector(".rprev").onclick = function () { show(pg - 1); };
    rt.querySelector(".rnext").onclick = function () { show(pg + 1); };
    addEventListener("resize", function () { show(0); });
    show(0);
  }
})();
