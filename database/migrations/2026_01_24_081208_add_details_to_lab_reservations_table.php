<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::table('lab_reservations', function (Blueprint $table) {
            $table->string('whatsapp')->after('user_name');
            $table->string('company')->nullable()->after('whatsapp');
            $table->enum('lab_type', ['SSI', 'MSI'])->default('MSI')->after('room');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('lab_reservations', function (Blueprint $table) {
            $table->dropColumn(['whatsapp', 'company', 'lab_type']);
        });
    }
};
