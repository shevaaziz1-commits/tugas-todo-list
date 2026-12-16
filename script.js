
document.addEventListener("DOMContentLoaded", function () {

    // 1. Alamat backend
    const API_URL = "http://localhost:3000/api/todos";

    // 2. Mengambil elemen HTML
    const input = document.querySelector("#input-tugas");
    const btnTambah = document.querySelector("#btn-tambah");
    const pesanError = document.querySelector("#pesan-error");
    const daftar = document.querySelector("#daftar");
    const progress = document.querySelector("#progress");

    // 3. Memastikan elemen HTML ditemukan
    if (!input || !btnTambah || !pesanError || !daftar || !progress) {
        console.error("Ada elemen HTML yang tidak ditemukan!");
        return;
    }

    // Data tugas dari backend
    let daftarTugas = [];

    // 4. READ: Mengambil data dari backend
    async function ambilTodos() {

        try {
            const response = await fetch(API_URL);

            if (!response.ok) {
                throw new Error("Gagal mengambil data tugas");
            }

            const hasil = await response.json();

            daftarTugas = hasil.data;

            tampilkanTugas();

            pesanError.textContent = "";

        } catch (error) {
            console.error("Error mengambil data:", error);

            daftar.innerHTML = "";
            pesanError.textContent = "Gagal memuat data. Periksa backend!";
            progress.textContent = "Data tidak tersedia";
        }
    }

    // 5. Menampilkan tugas
    function tampilkanTugas() {

        daftar.innerHTML = "";

        daftarTugas.forEach(function (tugas) {

            const item = document.createElement("li");

            if (tugas.completed) {
                item.classList.add("selesai");
            }

            const teks = document.createElement("span");
            teks.className = "teks-tugas";
            teks.textContent = tugas.text;

            // UPDATE: Klik teks untuk mengubah status di backend
            teks.addEventListener("click", function () {

                updateTodo(tugas.id, !tugas.completed);

            });

            // Tombol hapus
            const btnHapus = document.createElement("button");

            btnHapus.textContent = "Hapus";
            btnHapus.className = "btn-hapus";

            btnHapus.addEventListener("click", function () {

                hapusTodo(tugas.id);

            });

            item.appendChild(teks);
            item.appendChild(btnHapus);

            daftar.appendChild(item);

        });

        // Menghitung progress
        const selesai = daftarTugas.filter(
            tugas => tugas.completed
        ).length;

        progress.textContent =
            `${selesai} dari ${daftarTugas.length} tugas selesai`;

    }

    // 6. CREATE: Menambahkan tugas ke backend
    async function tambahTodo(text) {

        try {

            const response = await fetch(API_URL, {

                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify({ text: text })

            });

            const hasil = await response.json();

            if (!response.ok) {
                throw new Error(hasil.message || "Gagal menambahkan tugas");
            }

            pesanError.textContent = "";

            // Sinkronisasi data
            await ambilTodos();

            input.value = "";
            input.focus();

        } catch (error) {

            console.error("Error menambahkan tugas:", error);
            pesanError.textContent = error.message;

        }
    }

    // 7. UPDATE: Mengubah status tugas di backend
    async function updateTodo(id, completed) {

        try {

            const response = await fetch(
                `${API_URL}/${id}`,
                {
                    method: "PUT",

                    headers: {
                        "Content-Type": "application/json"
                    },

                    body: JSON.stringify({
                        completed: completed
                    })
                }
            );

            const hasil = await response.json();

            if (!response.ok) {
                throw new Error(
                    hasil.message || "Gagal memperbarui tugas"
                );
            }

            pesanError.textContent = "";

            // Mengambil ulang data terbaru dari backend
            await ambilTodos();

        } catch (error) {

            console.error("Error memperbarui tugas:", error);
            pesanError.textContent = error.message;

        }
    }

    // 8. DELETE: Menghapus tugas dari backend
    async function hapusTodo(id) {

        try {

            const response = await fetch(
                `${API_URL}/${id}`,
                {
                    method: "DELETE"
                }
            );

            const hasil = await response.json();

            if (!response.ok) {
                throw new Error(
                    hasil.message || "Gagal menghapus tugas"
                );
            }

            pesanError.textContent = "";

            // Sinkronisasi data
            await ambilTodos();

        } catch (error) {

            console.error("Error menghapus tugas:", error);
            pesanError.textContent = error.message;

        }
    }

    // 9. Menambahkan tugas
    function tambahTugas() {

        const teks = input.value.trim();

        if (teks === "") {

            pesanError.textContent =
                "Tugas tidak boleh kosong!";

            return;
        }

        pesanError.textContent = "";

        tambahTodo(teks);

    }

    // 10. Tombol tambah
    btnTambah.addEventListener("click", tambahTugas);

    // 11. Tombol Enter
    input.addEventListener("keydown", function (event) {

        if (event.key === "Enter") {

            event.preventDefault();
            tambahTugas();

        }

    });

    // 12. Mengambil data ketika website dibuka
    ambilTodos();

    console.log("JavaScript Fullstack berhasil dijalankan!");

});
