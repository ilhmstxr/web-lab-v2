<?php

namespace Tests\Feature;

use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Foundation\Testing\WithFaker;
use Tests\TestCase;

class ReservationTest extends TestCase
{
    use RefreshDatabase;

    public function test_can_create_reservation()
    {
        $response = $this->postJson('/api/reservations', [
            'user_name' => 'John Doe',
            'purpose' => 'Meeting',
            'start_time' => '2024-01-01 10:00:00',
            'end_time' => '2024-01-01 12:00:00',
            'room' => 'Main Lab',
        ]);

        $response->assertStatus(201)
            ->assertJson([
                'user_name' => 'John Doe',
                'status' => 'pending',
            ]);

        $this->assertDatabaseHas('lab_reservations', [
            'user_name' => 'John Doe',
        ]);
    }
}
