<?php

namespace App\Http\Controllers;

use App\DTOs\ReservationDTO;
use App\Http\Requests\StoreReservationRequest;
use App\Services\ReservationService;
use Illuminate\Http\JsonResponse;

class ReservationController extends Controller
{
    /**
     * Store a new reservation.
     */
    public function store(StoreReservationRequest $request, ReservationService $service): JsonResponse
    {
        // 1. Ubah request menjadi DTO
        $dto = ReservationDTO::fromRequest($request);

        // 2. Kirim DTO ke Service
        $reservation = $service->createBooking($dto);

        return response()->json($reservation, 201);
    }
}
