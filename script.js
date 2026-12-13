// JavaScript untuk navigasi dan interaksi halaman beranda.
document.addEventListener("DOMContentLoaded", function () {
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");

  // EventListener untuk membuka dan menutup navigasi pada layar kecil.
  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", function () {
      navLinks.classList.toggle("show");
      const isOpen = navLinks.classList.contains("show");
      menuToggle.setAttribute("aria-expanded", isOpen);
      menuToggle.textContent = isOpen ? "×" : "☰";
    });
  }

  // jQuery: menampilkan dan menyembunyikan informasi tambahan acara.
  $("#detailToggle").on("click", function () {
    $("#detailPanel").slideToggle(250);
    const isExpanded = $(this).attr("aria-expanded") === "true";
    $(this).attr("aria-expanded", String(!isExpanded));
    $(this).find("span").text(isExpanded ? "＋" : "－");
  });

  // Contoh object dan looping untuk menyiapkan daftar agenda.
  const agendaContoh = [
    { waktu: "07.30", kegiatan: "Registrasi Peserta" },
    { waktu: "08.00", kegiatan: "Pembukaan" },
    { waktu: "08.30", kegiatan: "Sesi Materi Kewirausahaan" },
    { waktu: "10.00", kegiatan: "Diskusi & Tanya Jawab" },
    { waktu: "11.30", kegiatan: "Networking & Penutupan" }
  ];

  // Looping membaca object agenda. Data ditampilkan di console untuk demonstrasi.
  agendaContoh.forEach(function (agenda) {
    console.log(agenda.waktu + " - " + agenda.kegiatan);
  });
});