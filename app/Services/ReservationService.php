<?php

namespace App\Services;

use App\DTOs\ReservationDTO;
use App\Models\Reservation;
use Spatie\GoogleCalendar\Event;

class ReservationService
{
    public function createBooking(ReservationDTO $data)
    {
        // Simpan ke DB lokal
        $booking = Reservation::create([
            'user_name' => $data->userName,
            'whatsapp' => $data->whatsapp,
            'company' => $data->company,
            'purpose' => $data->purpose,
            'start_time' => $data->startTime,
            'end_time' => $data->endTime,
            'room' => $data->room,
            'lab_type' => $data->labType,
            'status' => 'pending',
        ]);

        // Kirim ke Google Calendar
        try {
            $event = new Event;
            $event->name = "Reservasi Lab {$data->labType}: {$data->purpose} ({$data->userName})";
            $event->description = "Nama: {$data->userName}\nWhatsApp: {$data->whatsapp}\nInstansi: {$data->company}\nKeperluan: {$data->purpose}";
            $event->startDateTime = \Carbon\Carbon::parse($data->startTime);
            $event->endDateTime = \Carbon\Carbon::parse($data->endTime);
            $event->save();

            $booking->update(['google_event_id' => $event->id]);
        } catch (\Exception $e) {
            // Log error but don't fail the booking
            \Illuminate\Support\Facades\Log::error('Google Calendar Sync Failed: ' . $e->getMessage());
        }

        return $booking;
    }
}
