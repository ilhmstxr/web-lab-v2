<?php

namespace App\DTOs;

class ReservationDTO
{
    public function __construct(
        public readonly string $userName,
        public readonly string $whatsapp,
        public readonly ?string $company,
        public readonly string $purpose,
        public readonly string $startTime, // Format: Y-m-d H:i:s
        public readonly string $endTime,
        public readonly ?string $room = 'Main Lab',
        public readonly string $labType = 'MSI',
    ) {}

    // Method statis untuk membuat DTO dari Request
    public static function fromRequest($request): self
    {
        return new self(
            userName: $request->validated('user_name'),
            whatsapp: $request->validated('whatsapp'),
            company: $request->validated('company'),
            purpose: $request->validated('purpose'),
            startTime: $request->validated('start_time'),
            endTime: $request->validated('end_time'),
            room: $request->validated('room'),
            labType: $request->validated('lab_type', 'MSI'),
        );
    }
}
