<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class StoreReservationRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        return true;
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, \Illuminate\Contracts\Validation\ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        return [
            'user_name' => 'required|string|max:255',
            'whatsapp' => 'required|string|max:20',
            'company' => 'nullable|string|max:255',
            'purpose' => 'required|string',
            'start_time' => [
                'required',
                'date',
                'after:today',
                function ($attribute, $value, $fail) {
                    $date = \Carbon\Carbon::parse($value);
                    if ($date->isWeekend()) {
                        $fail('Peminjaman tidak bisa dilakukan pada hari Sabtu atau Minggu.');
                    }
                },
            ],
            'end_time' => 'required|date|after:start_time',
            'room' => 'nullable|string',
            'lab_type' => 'required|in:SSI,MSI',
        ];
    }
}
