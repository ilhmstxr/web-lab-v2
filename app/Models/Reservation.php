<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Reservation extends Model
{
    protected $table = 'lab_reservations';

    protected $fillable = [
        'user_name',
        'whatsapp',
        'company',
        'purpose',
        'start_time',
        'end_time',
        'room',
        'lab_type',
        'status',
        'google_event_id',
    ];
    //
}
