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

        // Placeholder untuk kirim ke Google Calendar
        // Implementasi nyata akan ditambahkan nanti sesuai todo-strux
        /*
        $event = new Event;
        $event->name = "Disewa oleh: " . $data->userName;
        $event->startDateTime = Carbon::parse($data->startTime);
        $event->endDateTime = Carbon::parse($data->endTime);
        $event->save();
        
        $booking->update(['google_event_id' => $event->id]);
        */

        return $booking;
    }
}
