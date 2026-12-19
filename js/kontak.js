document.addEventListener("DOMContentLoaded", () => {
  const WA_NUMBER = "6288211984245";
  const WA_DISPLAY = "0882-1198-4245";

  const waDisplayEl = document.getElementById("cfg-wa-display");
  if (waDisplayEl) waDisplayEl.textContent = `${WA_DISPLAY} (Fast Response)`;

  // 20 Produk Resmi elbiosnack
  const productList = [
    // Kategori Kue Satuan (Jajanan Pasar) — 10 Menu
    { id: 1, name: "Arem-arem", price: "Rp3.500/pcs", category: "kue", image: "images/arem-arem.jpg", fallback: "images/hero-kue.jpg" },
    { id: 2, name: "Bolu kukus", price: "Rp2.500/pcs", category: "kue", image: "images/bolu-kukus.jpg", fallback: "images/hero-kue.jpg" },
    { id: 3, name: "Dadar gulung", price: "Rp2.000/pcs", category: "kue", image: "images/dadar-gulung.jpg", fallback: "images/hero-kue.jpg" },
    { id: 4, name: "Gemblong", price: "Rp2.000/pcs", category: "kue", image: "images/gemblong.jpg", fallback: "images/hero-kue.jpg" },
    { id: 5, name: "Klepon", price: "Rp1.500/pcs", category: "kue", image: "images/klepon.jpg", fallback: "images/hero-kue.jpg" },
    { id: 6, name: "Pukis", price: "Rp2.500/pcs", category: "kue", image: "images/pukis.jpg", fallback: "images/hero-kue.jpg" },
    { id: 7, name: "Putu ayu", price: "Rp2.000/pcs", category: "kue", image: "images/putu-ayu.jpg", fallback: "images/hero-kue.jpg" },
    { id: 8, name: "Sosis solo", price: "Rp3.000/pcs", category: "kue", image: "images/sosis-solo.jpg", fallback: "images/hero-kue.jpg" },
    { id: 9, name: "Tahu bakso", price: "Rp3.500/pcs", category: "kue", image: "images/tahu-bakso.jpg", fallback: "images/hero-kue.jpg" },
    { id: 10, name: "Talam", price: "Rp2.500/pcs", category: "kue", image: "images/talam.jpg", fallback: "images/hero-kue.jpg" },
    // Kategori Snack Box & Kemasan Mika — 5 Menu
    { id: 11, name: "Onde-onde ketawa (kemasan mika)", price: "Rp5.000/mika", category: "snack", image: "images/onde-mika.jpg", fallback: "images/hero-snack.jpg" },
    { id: 12, name: "Snack box paket hemat", price: "Rp8.000/box", category: "snack", image: "images/snack-hemat.jpg", fallback: "images/hero-snack.jpg" },
    { id: 13, name: "Snack box paket segar", price: "Rp10.000/box", category: "snack", image: "images/snack-segar.jpg", fallback: "images/hero-snack.jpg" },
    { id: 14, name: "Snack box paket standar", price: "Rp12.000/box", category: "snack", image: "images/snack-standar.jpg", fallback: "images/hero-snack.jpg" },
    { id: 15, name: "Snack box paket spesial", price: "Rp18.000/box", category: "snack", image: "images/snack-spesial.jpg", fallback: "images/hero-snack.jpg" },
    // Kategori Nasi Box — 5 Menu
    { id: 16, name: "Paket nasi telor", price: "Rp12.000/box", category: "nasi", image: "images/nasi-telur.jpg", fallback: "images/hero-nasi.jpg" },
    { id: 17, name: "Paket nasi bakar", price: "Rp15.000/box", category: "nasi", image: "images/nasi-bakar.jpg", fallback: "images/hero-nasi.jpg" },
    { id: 18, name: "Paket nasi ayam", price: "Rp20.000/box", category: "nasi", image: "images/nasi-ayam.jpg", fallback: "images/hero-nasi.jpg" },
    { id: 19, name: "Nasi kuning", price: "Rp22.000/box", category: "nasi", image: "images/nasi-kuning.jpg", fallback: "images/hero-nasi.jpg" },
    { id: 20, name: "Ikan nila bakar/goreng", price: "Rp25.000/box", category: "nasi", image: "images/nasi-nila.jpg", fallback: "images/hero-nasi.jpg" }
  ];

  // Isi dropdown menu pada panel Ulasan
  const ulasanMenuEl = document.getElementById("ulasan-menu");
  if (ulasanMenuEl) {
    productList.forEach(p => {
      const opt = document.createElement("option");
      opt.value = `${p.name} (${p.price})`;
      opt.textContent = `${p.name} — ${p.price}`;
      ulasanMenuEl.appendChild(opt);
    });
  }

  const topicMeta = {
    komplain: {
      title: "Komplain Sajian & Kemasan",
      dataLabel: "4. Data Pelanggan & Kronologi",
      msgLabel: "Ceritakan Detail Keluhan / Kronologi Anda *",
      msgPlaceholder: "Contoh: Pesanan 50 Snack box paket standar, terdapat 2 box penyok di bagian sudut saat tiba...",
      btnText: "Kirim Laporan & Simpan Tiket →",
      showRating: true
    },
    tanya: {
      title: "Tanya Menu & Custom Budget",
      dataLabel: "3. Data Pemesan & Catatan Konsultasi",
      msgLabel: "Catatan Tambahan / Permintaan Khusus *",
      msgPlaceholder: "Contoh: Ingin konsultasi snack box budget Rp10.000 untuk acara pengajian 80 orang, kalau bisa isinya ada sosis solo dan arem-arem...",
      btnText: "Kirim Konsultasi & Simpan Tiket →",
      showRating: false
    },
    jadwal: {
      title: "Pengiriman & Jadwal Acara",
      dataLabel: "3. Data Pemesan & Catatan Pengiriman",
      msgLabel: "Keterangan Perubahan Jadwal / Lokasi *",
      msgPlaceholder: "Contoh: Mohon pengiriman dimajukan dari jam 09.00 menjadi jam 07.30 karena acara dimulai lebih awal...",
      btnText: "Kirim Permintaan & Simpan Tiket →",
      showRating: false
    },
    ulasan: {
      title: "Ulasan & Saran Pelanggan",
      dataLabel: "3. Data Pelanggan & Penilaian",
      msgLabel: "Tuliskan Ulasan / Saran Anda *",
      msgPlaceholder: "Contoh: Kue basahnya masih hangat dan enak, tamu acara sangat suka dengan sosis solo dan dadar gulungnya...",
      btnText: "Kirim Ulasan & Simpan Tiket →",
      showRating: true
    }
  };

  const selectedProducts = new Set();
  let activeTopicKey = "komplain";
  let currentRating = 5;

  const gridEl = document.getElementById("complaint-products-grid");
  const countInfoEl = document.getElementById("selected-product-info");

  function renderProducts(filterCat = "all") {
    if (!gridEl) return;
    gridEl.innerHTML = "";
    const filtered = filterCat === "all"
      ? productList
      : productList.filter(p => p.category === filterCat);

    filtered.forEach(prod => {
      const isSelected = selectedProducts.has(prod.name);
      const card = document.createElement("div");
      card.className = `c-prod-card ${isSelected ? "selected" : ""}`;
      card.innerHTML = `
        <img src="${prod.image}" onerror="this.onerror=null;this.src='${prod.fallback}'" alt="${prod.name}">
        <div class="c-prod-info">
          <h4>${prod.name}</h4>
          <p>${prod.price}</p>
        </div>
        <div class="c-prod-check">${isSelected ? "✓" : ""}</div>
      `;
      card.addEventListener("click", () => {
        if (selectedProducts.has(prod.name)) selectedProducts.delete(prod.name);
        else selectedProducts.add(prod.name);
        if (countInfoEl) countInfoEl.textContent = `Dipilih (${selectedProducts.size}) produk`;
        renderProducts(filterCat);
      });
      gridEl.appendChild(card);
    });
  }

  renderProducts("all");

  // Filter kategori produk
  document.querySelectorAll("#contact-product-filters .filter-pill").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("#contact-product-filters .filter-pill").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      renderProducts(btn.dataset.cat);
    });
  });

  // Switch panel berdasarkan Kategori Layanan
  function switchTopic(key) {
    activeTopicKey = key;
    const meta = topicMeta[key];
    document.querySelectorAll(".topic-panel").forEach(p => {
      p.style.display = p.id === `panel-${key}` ? "" : "none";
    });
    const activeBadge = document.getElementById("active-topic-badge");
    const stepDataLabel = document.getElementById("step-data-label");
    const msgLabel = document.getElementById("cust-msg-label");
    const msgInput = document.getElementById("cust-message");
    const submitBtn = document.getElementById("btn-submit-main");
    const ratingWrapper = document.getElementById("rating-wrapper");

    if (activeBadge) activeBadge.textContent = `Aktif: ${meta.title}`;
    if (stepDataLabel) stepDataLabel.textContent = meta.dataLabel;
    if (msgLabel) msgLabel.innerHTML = meta.msgLabel.replace("*", '<span class="req">*</span>');
    if (msgInput) msgInput.placeholder = meta.msgPlaceholder;
    if (submitBtn) submitBtn.textContent = meta.btnText;
    if (ratingWrapper) ratingWrapper.style.display = meta.showRating ? "flex" : "none";
  }

  document.querySelectorAll("#topic-selector .topic-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("#topic-selector .topic-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      switchTopic(btn.dataset.topic);
    });
  });

  switchTopic("komplain");

  // Rating bintang
  const stars = document.querySelectorAll("#star-rating .star");
  const ratingText = document.getElementById("rating-text");
  stars.forEach(star => {
    star.addEventListener("click", () => {
      currentRating = Number(star.dataset.val);
      stars.forEach(s => s.classList.toggle("active", Number(s.dataset.val) <= currentRating));
      if (ratingText) ratingText.textContent = `(${currentRating}/5)`;
    });
  });

  // Riwayat tiket
  const historyListEl = document.getElementById("ticket-history-list");
  const ticketBadgeEl = document.getElementById("ticket-total-badge");

  function loadTickets() {
    const tickets = JSON.parse(localStorage.getItem("elbio_tickets") || "[]");
    if (ticketBadgeEl) ticketBadgeEl.textContent = `${tickets.length} Tiket`;
    if (!historyListEl || tickets.length === 0) return;
    historyListEl.innerHTML = tickets.map(t => `
      <div class="ticket-item-box">
        <strong>#${t.id} • ${t.topic}</strong>
        <p style="margin:4px 0;">Detail: ${t.detail || "Umum"}</p>
        <p style="color:var(--gold-d);font-weight:700;">Status: Menunggu Tinjauan Admin (${t.date})</p>
      </div>
    `).join("");
  }
  loadTickets();

  function getSummaryDetail() {
    if (activeTopicKey === "komplain") {
      return selectedProducts.size > 0 ? Array.from(selectedProducts).join(", ") : "Tidak ada produk spesifik";
    }
    if (activeTopicKey === "tanya") {
      const jenis = document.getElementById("tanya-jenis").value;
      const jml = document.getElementById("tanya-jumlah").value || "-";
      const budget = document.getElementById("tanya-budget").value || "-";
      return `${jenis} | ${jml} porsi | Budget: ${budget}`;
    }
    if (activeTopicKey === "jadwal") {
      return `${document.getElementById("jadwal-jenis").value} — ${document.getElementById("jadwal-waktu").value || "-"}`;
    }
    return `${document.getElementById("ulasan-kategori").value} (${document.getElementById("ulasan-menu").value})`;
  }

  function buildWhatsAppText() {
    const meta = topicMeta[activeTopicKey];
    const name = document.getElementById("cust-name").value.trim() || "Pelanggan";
    const wa = document.getElementById("cust-wa").value.trim() || "-";
    const msg = document.getElementById("cust-message").value.trim() || "-";

    let text = `Halo Admin *elbiosnack*, saya ingin menghubungi melalui website:\n\n` +
      `• *Kategori:* ${meta.title}\n` +
      `• *Nama:* ${name} (${wa})\n`;

    if (activeTopicKey === "komplain") {
      const checkedIssues = Array.from(document.querySelectorAll("#issue-checkboxes input:checked")).map(i => i.value);
      const solusi = document.getElementById("solusi-select").value;
      const orderCode = document.getElementById("order-code").value.trim() || "-";
      text += `• *Produk Terkait:* ${getSummaryDetail()}\n` +
        `• *Kode/Tgl Acara:* ${orderCode}\n` +
        `• *Detail Kendala:* ${checkedIssues.length ? checkedIssues.join("; ") : "-"}\n` +
        `• *Solusi Diajukan:* ${solusi}\n` +
        `• *Penilaian:* ${currentRating}/5\n`;
    } else if (activeTopicKey === "tanya") {
      text += `• *Menu yang Dikonsultasikan:* ${document.getElementById("tanya-jenis").value}\n` +
        `• *Tanggal Acara:* ${document.getElementById("tanya-tanggal").value || "-"}\n` +
        `• *Perkiraan Jumlah:* ${document.getElementById("tanya-jumlah").value || "-"}\n` +
        `• *Perkiraan Budget:* ${document.getElementById("tanya-budget").value || "-"}\n` +
        `• *Menu Spesifik:* ${document.getElementById("tanya-menu-spesifik").value.trim() || "-"}\n`;
    } else if (activeTopicKey === "jadwal") {
      text += `• *Jenis Perubahan:* ${document.getElementById("jadwal-jenis").value}\n` +
        `• *Kode/Tgl Pesanan:* ${document.getElementById("jadwal-kode").value.trim() || "-"}\n` +
        `• *Waktu yang Diinginkan:* ${document.getElementById("jadwal-waktu").value.trim() || "-"}\n` +
        `• *Alamat / Patokan:* ${document.getElementById("jadwal-alamat").value.trim() || "-"}\n`;
    } else if (activeTopicKey === "ulasan") {
      text += `• *Kategori Ulasan:* ${document.getElementById("ulasan-kategori").value}\n` +
        `• *Menu Dipesan:* ${document.getElementById("ulasan-menu").value}\n` +
        `• *Rating Kepuasan:* ${currentRating}/5\n`;
    }

    text += `• *Pesan / Keterangan:* ${msg}`;
    return text;
  }

  function openAdminWA() {
    window.open(`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(buildWhatsAppText())}`, "_blank");
  }

  const formEl = document.getElementById("elbio-complaint-form");
  if (formEl) {
    formEl.addEventListener("submit", (e) => {
      e.preventDefault();
      const tickets = JSON.parse(localStorage.getItem("elbio_tickets") || "[]");
      const newTicket = {
        id: "ELB-" + Math.floor(1000 + Math.random() * 9000),
        topic: topicMeta[activeTopicKey].title,
        detail: getSummaryDetail(),
        date: new Date().toLocaleDateString("id-ID")
      };
      tickets.unshift(newTicket);
      localStorage.setItem("elbio_tickets", JSON.stringify(tickets));
      loadTickets();
      alert(`Tiket #${newTicket.id} berhasil disimpan! Anda akan diarahkan ke WhatsApp Admin elbiosnack.`);
      openAdminWA();
    });
  }

  const btnWaDirect = document.getElementById("btn-send-wa-direct");
  if (btnWaDirect) btnWaDirect.addEventListener("click", openAdminWA);
});