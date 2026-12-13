// Pengelolaan formulir pendaftaran dan LocalStorage.
document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("registrationForm");
  const alertBox = document.getElementById("formAlert");
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");

  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", function () {
      navLinks.classList.toggle("show");
      const isOpen = navLinks.classList.contains("show");
      menuToggle.setAttribute("aria-expanded", isOpen);
      menuToggle.textContent = isOpen ? "×" : "☰";
    });
  }

  // Mengambil data peserta dari LocalStorage.
  function ambilPeserta() {
    const dataTersimpan = localStorage.getItem("entrepreneurSummitPeserta");
    return dataTersimpan ? JSON.parse(dataTersimpan) : [];
  }

  // Menampilkan pesan validasi pada halaman.
  function tampilkanError(field, pesan) {
    document.getElementById(field + "Error").textContent = pesan;
  }

  // Memeriksa seluruh input sebelum data disimpan.
  function validasiForm(data) {
    let valid = true;
    const fields = ["nama", "nim", "email", "whatsapp", "instansi", "kategori"];

    fields.forEach(function (field) {
      tampilkanError(field, "");
    });

    if (data.nama.length < 3) {
      tampilkanError("nama", "Nama minimal 3 karakter.");
      valid = false;
    }

    if (!/^[0-9]{5,}$/.test(data.nim)) {
      tampilkanError("nim", "NIM harus berupa angka minimal 5 digit.");
      valid = false;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
      tampilkanError("email", "Masukkan alamat email yang valid.");
      valid = false;
    }

    if (!/^[0-9+\-\s]{10,15}$/.test(data.whatsapp)) {
      tampilkanError("whatsapp", "Nomor WhatsApp harus 10–15 digit.");
      valid = false;
    }

    if (data.instansi.length < 2) {
      tampilkanError("instansi", "Masukkan nama universitas atau instansi.");
      valid = false;
    }

    // Selection: menentukan pesan berdasarkan pilihan kategori tiket.
    if (data.kategori === "") {
      tampilkanError("kategori", "Silakan pilih kategori tiket.");
      valid = false;
    } else if (data.kategori === "VIP" || data.kategori === "Regular" || data.kategori === "Student") {
      console.log("Kategori tiket valid:", data.kategori);
    } else {
      tampilkanError("kategori", "Kategori tiket tidak tersedia.");
      valid = false;
    }

    return valid;
  }

  // Membuat kode tiket unik sederhana untuk setiap pendaftar.
  function buatKodeTiket() {
    return "ES-" + Date.now().toString().slice(-8) + Math.floor(Math.random() * 90 + 10);
  }

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    const pesertaBaru = {
      nama: document.getElementById("nama").value.trim(),
      nim: document.getElementById("nim").value.trim(),
      email: document.getElementById("email").value.trim(),
      whatsapp: document.getElementById("whatsapp").value.trim(),
      instansi: document.getElementById("instansi").value.trim(),
      kategori: document.getElementById("kategori").value,
      kodeTiket: buatKodeTiket(),
      tanggalDaftar: new Date().toLocaleString("id-ID")
    };

    if (!validasiForm(pesertaBaru)) {
      alertBox.hidden = false;
      alertBox.className = "alert alert-error";
      alertBox.textContent = "Periksa kembali data yang kamu masukkan.";
      return;
    }

    const daftarPeserta = ambilPeserta();

    // Mencegah satu NIM mendaftar lebih dari satu kali pada browser yang sama.
    const nimSudahTerdaftar = daftarPeserta.some(function (peserta) {
      return peserta.nim === pesertaBaru.nim;
    });

    if (nimSudahTerdaftar) {
      tampilkanError("nim", "NIM ini sudah terdaftar.");
      alertBox.hidden = false;
      alertBox.className = "alert alert-error";
      alertBox.textContent = "Pendaftaran tidak dapat diproses karena NIM sudah terdaftar.";
      return;
    }

    daftarPeserta.push(pesertaBaru);
    localStorage.setItem("entrepreneurSummitPeserta", JSON.stringify(daftarPeserta));

    alertBox.hidden = false;
    alertBox.className = "alert alert-success";
    alertBox.innerHTML = "Pendaftaran berhasil! Kode tiket kamu: <strong>" + pesertaBaru.kodeTiket + "</strong>. Membuka halaman data peserta...";

    form.reset();

    // Berpindah ke halaman peserta setelah pengguna sempat membaca notifikasi.
    window.setTimeout(function () {
      window.location.href = "peserta.html";
    }, 1800);
  });
});