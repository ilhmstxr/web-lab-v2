Arsitektur DTO (Data Transfer Object) — Laravel

Dalam proyek Lab SI UPN Jatim, kamu akan sering berurusan dengan data yang kompleks, terutama saat melakukan sinkronisasi antara React Frontend, Laravel Backend, dan Google Calendar API. DTO membantu memastikan data yang dikirim antar lapisan aplikasi memiliki struktur yang tetap dan tipe data yang valid.

1. Apa itu DTO?

Data Transfer Object (DTO) adalah objek sederhana (biasanya berupa plain class di PHP) yang digunakan untuk membawa data antar proses. Tujuannya adalah untuk mengirimkan data tanpa membawa logika bisnis (Business Logic).

Mengapa Ilham butuh DTO?

Validasi Data: Saat data masuk dari RSVP Form di React, DTO memastikan tidak ada data yang hilang sebelum dikirim ke Google API.

Type Safety: Mencegah error tipe data (misal: mengharapkan tanggal tapi menerima string kosong).

Decoupling: Memisahkan data dari Database (Eloquent Model) dengan data yang dibutuhkan oleh API pihak ketiga (Google Calendar).

2. Alur Data dengan DTO

Tanpa DTO, kita seringkali mengirim $request->all() langsung ke Service. Dengan DTO, alurnya menjadi:

React Form ➔ Controller ➔ Request Validation ➔ DTO ➔ Service ➔ Google API / Database

3. Implementasi Kode (Contoh Modul Peminjaman)

A. Membuat Class DTO

Gunakan fitur readonly pada PHP 8.2+ untuk memastikan data dalam DTO tidak berubah (immutable).

namespace App\DTOs;

class ReservationDTO
{
    public function __construct(
        public readonly string $userName,
        public readonly string $purpose,
        public readonly string $startTime, // Format: Y-m-d H:i:s
        public readonly string $endTime,
        public readonly ?string $room = 'Main Lab',
    ) {}

    // Method statis untuk membuat DTO dari Request
    public static function fromRequest($request): self
    {
        return new self(
            userName: $request->validated('user_name'),
            purpose: $request->validated('purpose'),
            startTime: $request->validated('start_time'),
            endTime: $request->validated('end_time'),
            room: $request->validated('room'),
        );
    }
}


B. Penggunaan di Controller

Controller bertugas memvalidasi request dan mengubahnya menjadi objek DTO.

public function store(StoreReservationRequest $request, ReservationService $service)
{
    // 1. Ubah request menjadi DTO
    $dto = ReservationDTO::fromRequest($request);

    // 2. Kirim DTO ke Service
    $reservation = $service->createBooking($dto);

    return response()->json($reservation);
}


C. Penggunaan di Service (Google Calendar Sync)

Service akan menerima DTO, bukan objek Request yang "mentah".

class ReservationService
{
    public function createBooking(ReservationDTO $data)
    {
        // Simpan ke DB lokal
        $booking = Reservation::create([
            'name' => $data->userName,
            'start' => $data->startTime,
            // ... dst
        ]);

        // Kirim ke Google Calendar
        // Kita menggunakan $data->startTime (tipe data sudah pasti string valid)
        $this->googleCalendar->addEvent($data); 

        return $booking;
    }
}


4. Keuntungan Menggunakan DTO

Auto-completion: Saat koding di Service, editor (VS Code/PHPStorm) akan tahu field apa saja yang tersedia (misal: $data->purpose).

Mudah di Unit Test: Kamu bisa membuat data palsu hanya dengan menginstansiasi class DTO tanpa harus membuat objek Request yang rumit.

Dokumentasi Hidup: Siapapun yang membaca class DTO akan langsung tahu data apa saja yang diperlukan oleh modul Peminjaman Lab.

5. Tips untuk Modul Dicretech

Untuk modul Dicretech (Batch 2), kamu bisa membuat DTO untuk menangani konten dinamis seperti:

DicretechActivityDTO: Menampung data judul kegiatan, deskripsi, dan URL gambar sebelum disimpan ke database melalui Filament.