
document.addEventListener("DOMContentLoaded", function () {

    // Mengambil elemen HTML
    const input = document.querySelector("#input-tugas");
    const btnTambah = document.querySelector("#btn-tambah");
    const pesanError = document.querySelector("#pesan-error");
    const daftar = document.querySelector("#daftar");
    const progress = document.querySelector("#progress");

    // Memastikan elemen HTML ditemukan
    if (!input || !btnTambah || !pesanError || !daftar || !progress) {
        console.error("Ada elemen HTML yang tidak ditemukan!");
        return;
    }

    // Mengambil data dari localStorage
    let daftarTugas = [];

    try {
        daftarTugas = JSON.parse(
            localStorage.getItem("tugas")
        ) || [];
    } catch (error) {
        console.error("Data penyimpanan rusak:", error);
        daftarTugas = [];
    }

    // Menyimpan data
    function simpanTugas() {
        localStorage.setItem(
            "tugas",
            JSON.stringify(daftarTugas)
        );
    }

    // Menampilkan tugas
    function tampilkanTugas() {

        daftar.innerHTML = "";

        daftarTugas.forEach(function (tugas, index) {

            const item = document.createElement("li");

            if (tugas.selesai) {
                item.classList.add("selesai");
            }

            const teks = document.createElement("span");
            teks.className = "teks-tugas";
            teks.textContent = tugas.nama;

            // Klik teks untuk menandai selesai
            teks.addEventListener("click", function () {

                daftarTugas[index].selesai =
                    !daftarTugas[index].selesai;

                simpanTugas();
                tampilkanTugas();

            });

            // Tombol hapus
            const btnHapus = document.createElement("button");

            btnHapus.textContent = "Hapus";
            btnHapus.className = "btn-hapus";

            btnHapus.addEventListener("click", function () {

                daftarTugas.splice(index, 1);

                simpanTugas();
                tampilkanTugas();

            });

            item.appendChild(teks);
            item.appendChild(btnHapus);

            daftar.appendChild(item);

        });

        // Menghitung progres
        const selesai = daftarTugas.filter(
            tugas => tugas.selesai
        ).length;

        progress.textContent =
            `${selesai} dari ${daftarTugas.length} tugas selesai`;

    }

    // Menambahkan tugas
    function tambahTugas() {

        const teks = input.value.trim();

        // Validasi kosong
        if (teks === "") {

            pesanError.textContent =
                "Tugas tidak boleh kosong!";

            return;
        }

        pesanError.textContent = "";

        daftarTugas.push({
            nama: teks,
            selesai: false
        });

        simpanTugas();
        tampilkanTugas();

        input.value = "";
        input.focus();

    }

    // Tombol tambah
    btnTambah.addEventListener("click", tambahTugas);

    // Tombol Enter
    input.addEventListener("keydown", function (event) {

        if (event.key === "Enter") {
            tambahTugas();
        }

    });

    // Menampilkan data ketika website dibuka
    tampilkanTugas();

    console.log("JavaScript berhasil dijalankan!");

});
