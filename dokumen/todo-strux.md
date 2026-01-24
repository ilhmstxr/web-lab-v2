1. Modul Peminjaman Lab (Batch 1)

Ini adalah modul utama yang mencakup interaksi antara mahasiswa, sistem, dan jadwal dosen.

Kebutuhan Utama

RSVP Form (React): Form input untuk peminjaman lab (Identitas, Tanggal, Jam, Tujuan, dan Ruangan).
Kalender Reservasi (React): Menampilkan jadwal reservasi yang sudah ada dan jadwal dosen.
Integrasi Google Calendar: * Sinkronisasi dua arah: Mengambil jadwal dosen dari Google Calendar dan mengirimkan reservasi baru ke Google Calendar.

Penggunaan Service Account atau OAuth di sisi Laravel.
Gambaran Teknis

Frontend: Gunakan FullCalendar atau react-calendar.
Backend: Gunakan package spatie/laravel-google-calendar untuk mempermudah komunikasi dengan API Google.
Database Table (lab_reservations):

id, user_name, purpose, start_time, end_time, status (pending/approved/rejected).

google_event_id (string) untuk menyimpan ID event dari Google agar bisa di-update/delete nanti.

2. Dashboard Admin (Batch 1 — Kolaborasi dengan Ragil)

Pengembangan panel admin menggunakan Filament PHP untuk manajemen sistem secara keseluruhan.

Kebutuhan

Filament Resource: Membuat CRUD Resource untuk data Peminjaman Lab.

Approval System: Tombol Approve/Reject di Filament yang secara otomatis akan memicu pengiriman undangan/event ke Google Calendar.

Widgets: * Stats: Total peminjaman aktif.

Chart: Tren peminjaman lab per minggu/bulan.

3. Modul Dicretech (Batch 2)

Fokus pada halaman detail program unggulan laboratorium MSI.

Kebutuhan

Detail Page (React): Halaman yang menjelaskan visi, misi, dan manfaat program Dicretech.

Activity Carding: Menampilkan daftar kegiatan (event) yang berada di bawah naungan Dicretech.

Admin Side: Resource di Filament untuk mengelola konten teks, gambar, dan daftar kegiatan Dicretech.

4. Alur Integrasi Google Calendar

Fetch: Saat kalender dibuka, sistem memanggil API Laravel. Laravel mengambil data dari DB lokal dan (opsional) data busy dari Google Calendar dosen.

Booking: Mahasiswa memilih slot kosong.

Sync: Setelah admin melakukan Approve di Filament, Laravel memicu fungsi createEvent ke Google Calendar API menggunakan ID dosen terkait.

5. Definisi Selesai (Definition of Done)

Sesuai dengan catatan eksekusi, modul kamu dianggap selesai jika:

Migration & Seeder: Tabel lab_reservations, dicretech_contents, dll. sudah siap.

Endpoint API: API untuk daftar reservasi dan simpan reservasi sudah tervalidasi (tes via Postman/Insomnia).

Filament Integration: Semua data sudah bisa dikelola melalui panel admin tanpa bug.

Frontend Ready: Tampilan React sudah responsif dan terhubung dengan data dinamis.