// Menampilkan, mencari, menghapus, dan melihat e-ticket peserta.
document.addEventListener("DOMContentLoaded", function () {
  const tableBody = document.getElementById("participantTable");
  const searchInput = document.getElementById("searchPeserta");
  const modal = document.getElementById("ticketModal");
  const modalBackdrop = document.getElementById("modalBackdrop");
  const closeModal = document.getElementById("closeModal");
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");
  let pesertaAktif = null;

  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", function () {
      navLinks.classList.toggle("show");
      const isOpen = navLinks.classList.contains("show");
      menuToggle.setAttribute("aria-expanded", isOpen);
      menuToggle.textContent = isOpen ? "×" : "☰";
    });
  }

  function ambilPeserta() {
    const dataTersimpan = localStorage.getItem("entrepreneurSummitPeserta");
    return dataTersimpan ? JSON.parse(dataTersimpan) : [];
  }

  function simpanPeserta(data) {
    localStorage.setItem("entrepreneurSummitPeserta", JSON.stringify(data));
  }

  // Memperbarui angka ringkasan kategori tiket.
  function perbaruiStatistik(data) {
    document.getElementById("totalPeserta").textContent = data.length;
    document.getElementById("totalRegular").textContent = data.filter(p => p.kategori === "Regular").length;
    document.getElementById("totalVip").textContent = data.filter(p => p.kategori === "VIP").length;
    document.getElementById("totalStudent").textContent = data.filter(p => p.kategori === "Student").length;
  }

  // Membuat baris tabel menggunakan DOM.
  function tampilkanPeserta(kataKunci = "") {
    const semuaPeserta = ambilPeserta();
    const hasilPencarian = semuaPeserta.filter(function (peserta) {
      const teks = (peserta.nama + " " + peserta.kodeTiket + " " + peserta.email).toLowerCase();
      return teks.includes(kataKunci.toLowerCase());
    });

    perbaruiStatistik(semuaPeserta);
    tableBody.innerHTML = "";

    if (hasilPencarian.length === 0) {
      const row = document.createElement("tr");
      const cell = document.createElement("td");
      cell.colSpan = 5;
      cell.className = "empty-state";
      cell.textContent = semuaPeserta.length === 0 ? "Belum ada peserta yang mendaftar." : "Peserta tidak ditemukan.";
      row.appendChild(cell);
      tableBody.appendChild(row);
      return;
    }

    // Looping menampilkan seluruh peserta yang cocok dengan pencarian.
    hasilPencarian.forEach(function (peserta) {
      const row = document.createElement("tr");

      const namaCell = document.createElement("td");
      namaCell.innerHTML = "<strong></strong><small></small>";
      namaCell.querySelector("strong").textContent = peserta.nama;
      namaCell.querySelector("small").textContent = peserta.instansi;

      const emailCell = document.createElement("td");
      emailCell.textContent = peserta.email;

      const kategoriCell = document.createElement("td");
      const badge = document.createElement("span");
      badge.className = "ticket-badge " + peserta.kategori.toLowerCase();
      badge.textContent = peserta.kategori;
      kategoriCell.appendChild(badge);

      const kodeCell = document.createElement("td");
      kodeCell.className = "code-cell";
      kodeCell.textContent = peserta.kodeTiket;

      const aksiCell = document.createElement("td");
      aksiCell.className = "action-cell";

      const detailButton = document.createElement("button");
      detailButton.className = "table-action view-action";
      detailButton.textContent = "Tiket";
      detailButton.type = "button";
      detailButton.addEventListener("click", function () {
        bukaTiket(peserta);
      });

      const deleteButton = document.createElement("button");
      deleteButton.className = "table-action delete-action";
      deleteButton.textContent = "Hapus";
      deleteButton.type = "button";
      deleteButton.addEventListener("click", function () {
        hapusPeserta(peserta.nim);
      });

      aksiCell.append(detailButton, deleteButton);
      row.append(namaCell, emailCell, kategoriCell, kodeCell, aksiCell);
      tableBody.appendChild(row);
    });
  }

  // Menghapus peserta berdasarkan NIM setelah konfirmasi.
  function hapusPeserta(nim) {
    const yakin = window.confirm("Apakah kamu yakin ingin menghapus data peserta ini?");
    if (yakin) {
      const dataBaru = ambilPeserta().filter(function (peserta) {
        return peserta.nim !== nim;
      });
      simpanPeserta(dataBaru);
      tampilkanPeserta(searchInput.value);
    }
  }

  // Menampilkan detail e-ticket pada modal.
  function bukaTiket(peserta) {
    pesertaAktif = peserta;
    document.getElementById("modalKode").textContent = peserta.kodeTiket;
    const detail = document.getElementById("modalDetails");
    detail.innerHTML = "";
    const dataDetail = [
      ["Nama", peserta.nama],
      ["NIM", peserta.nim],
      ["Kategori", peserta.kategori],
      ["Email", peserta.email],
      ["Instansi", peserta.instansi]
    ];

    dataDetail.forEach(function (item) {
      const row = document.createElement("div");
      row.className = "ticket-detail-row";
      const label = document.createElement("span");
      label.textContent = item[0];
      const value = document.createElement("strong");
      value.textContent = item[1];
      row.append(label, value);
      detail.appendChild(row);
    });

    modal.classList.add("show");
    modal.setAttribute("aria-hidden", "false");
  }

  function tutupTiket() {
    modal.classList.remove("show");
    modal.setAttribute("aria-hidden", "true");
    pesertaAktif = null;
  }

  searchInput.addEventListener("input", function () {
    tampilkanPeserta(this.value);
  });
  closeModal.addEventListener("click", tutupTiket);
  modalBackdrop.addEventListener("click", tutupTiket);

  document.getElementById("printTicket").addEventListener("click", function () {
    if (pesertaAktif) {
      window.print();
    }
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") tutupTiket();
  });

  tampilkanPeserta();
});