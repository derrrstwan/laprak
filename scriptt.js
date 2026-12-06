// GARIS 3 NAVBAR 
function toggleMenu() {
    const navbar = document.getElementById("navbar");

    navbar.classList.toggle("active");
}

//ANIMASI HILANG GARIS 3
const navbar = document.querySelector('.navbar');

function toggleMenu() {
    if (navbar.classList.contains('active')) {

        navbar.classList.remove('active');
        navbar.classList.add('Tutup');

        setTimeout(() => {
            navbar.classList.remove('Tutup');
        }, 500);

    } else {

        navbar.classList.remove('Tutup');
        navbar.classList.add('active');

    }
}



// ANIMASI SCROLL
document.addEventListener("DOMContentLoaded", function () {

    const observer = new IntersectionObserver((entries) => {

        entries.forEach((entry) => {

            if (entry.isIntersecting) {

                entry.target.classList.add("show");

                observer.unobserve(entry.target);

            }

        });

    }, {
        threshold: 0.15
    });

    document.querySelectorAll(".anim").forEach((element) => {
        observer.observe(element);
    });

});




// TOMBOL BAGIAN KOMPETENSI YANG DIPELAJARI
function tampilkotak(n) {

    // Mengambil semua kotak tujuan
    const semuaKotak = [
        document.querySelector(".kotak1"),
        document.querySelector(".kotak2"),
        document.querySelector(".kotak3"),
        document.querySelector(".kotak4")
    ];

    // Mengambil semua tombol navigasi
    const semuaTombol = document.querySelectorAll(".navigasi-kotak button");

    // Menampilkan kotak yang dipilih
    semuaKotak.forEach((kotak, index) => {
        if (kotak) {
            kotak.style.display = (index + 1 === n) ? "block" : "none";
        }
    });

    // Mengubah tombol aktif
    semuaTombol.forEach((tombol, index) => {
        tombol.classList.toggle("aktif", index + 1 === n);
    });

}


// Pengaturan tampilan awal
document.addEventListener("DOMContentLoaded", function () {

    function aturTampilanKotak() {

        if (window.innerWidth <= 766) {
            tampilkotak(1);
        } else {
            document.querySelectorAll(
                ".kotak1, .kotak2, .kotak3, .kotak4"
            ).forEach(kotak => {
                kotak.style.display = "";
            });
        }

    }

    aturTampilanKotak();

    window.addEventListener("resize", aturTampilanKotak);

});







// TOMBOL BAGIAN DOKUMENTASI
document.addEventListener("DOMContentLoaded", function () {

    const daftarFoto = [
        document.querySelector(".bingkai"),
        document.querySelector(".bingkai1"),
        document.querySelector(".bingkai2"),
        document.querySelector(".bingkai3"),
        document.querySelector(".bingkai4"),
        document.querySelector(".bingkai5")
    ];

    if (daftarFoto.some(foto => foto === null)) {
        console.error("Ada foto dokumentasi yang tidak ditemukan.");
        return;
    }

    function cariIndukBersama(elemen) {
        let induk = elemen[0].parentElement;

        while (induk) {
            if (elemen.every(foto => induk.contains(foto))) {
                return induk;
            }

            induk = induk.parentElement;
        }

        return null;
    }

    const indukGaleri = cariIndukBersama(daftarFoto);

    if (!indukGaleri) {
        console.error("Induk galeri tidak ditemukan.");
        return;
    }

    // Cegah pembuatan navigasi ganda
    let navigasi = indukGaleri.querySelector(".galeri-pkl-nav");

    if (!navigasi) {
        navigasi = document.createElement("div");
        navigasi.className = "galeri-pkl-nav";

        daftarFoto[5].insertAdjacentElement("afterend", navigasi);
    }

    // Pastikan tombol hanya dibuat satu kali
    if (navigasi.children.length === 0) {
        daftarFoto.forEach(function (foto, index) {
            const tombol = document.createElement("button");

            tombol.type = "button";
            tombol.textContent = index + 1;
            tombol.className = "tombol-foto";

            tombol.addEventListener("click", function () {
                tampilkanFoto(index);
            });

            navigasi.appendChild(tombol);
        });
    }

    const tombolFoto = navigasi.querySelectorAll(".tombol-foto");

    function tampilkanFoto(pilihan) {
        daftarFoto.forEach(function (foto, index) {
            foto.style.display =
                index === pilihan ? "block" : "none";
        });

        tombolFoto.forEach(function (tombol, index) {
            tombol.classList.toggle("aktif", index === pilihan);
        });
    }

    function aturGaleri() {
        if (window.innerWidth <= 766) {
            navigasi.style.display = "flex";
            tampilkanFoto(0);
        } else {
            navigasi.style.display = "none";

            daftarFoto.forEach(function (foto) {
                foto.style.display = "";
            });
        }
    }

    window.addEventListener("resize", aturGaleri);

    aturGaleri();

});




// TOMBOL BAGIAN REFLEKSI
function tampilAlas(n) {

    // Mengambil semua kotak refleksi
    const semuaAlas = [
        document.querySelector(".alas1"),
        document.querySelector(".alas2"),
        document.querySelector(".alas3"),
        document.querySelector(".alas4")
    ];

    // Mengambil semua tombol refleksi
    const semuaTombol = document.querySelectorAll(".navigasi-alas button");

    // Menampilkan kotak yang dipilih
    semuaAlas.forEach((alas, index) => {
        if (alas) {
            alas.style.display = (index + 1 === n) ? "block" : "none";
        }
    });

    // Mengubah tombol yang aktif
    semuaTombol.forEach((tombol, index) => {
        tombol.classList.toggle("aktif", index + 1 === n);
    });

}


// Pengaturan tampilan awal
document.addEventListener("DOMContentLoaded", function () {

    // Pada HP, tampilkan pilihan pertama
    if (window.innerWidth <= 766) {
        tampilAlas(1);
    }

    // Jika ukuran layar berubah
    window.addEventListener("resize", function () {

        if (window.innerWidth <= 768) {
            tampilAlas(1);
        } else {
            document.querySelectorAll(
                ".alas1, .alas2, .alas3, .alas4"
            ).forEach(alas => {
                alas.style.display = "";
            });
        }

    });

});
