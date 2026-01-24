<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}">

<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Reservasi Lab - Web Lab V2</title>
    @viteReactRefresh
    @vite(['resources/css/app.css', 'resources/js/app.jsx'])
</head>

<body class="bg-gray-100 font-sans antialiased">
    <div class="min-h-screen container mx-auto p-4 space-y-8">
        <header class="bg-white shadow rounded-lg p-6">
            <h1 class="text-3xl font-bold text-gray-900">Sistem Peminjaman Laboratorium MSI</h1>
            <p class="text-gray-600 mt-2">Silakan isi form di bawah untuk melakukan peminjaman lab.</p>
        </header>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div id="reservation-form">
                <!-- React Component: ReservationForm -->
            </div>

            <div id="reservation-calendar">
                <!-- React Component: ReservationCalendar -->
            </div>
        </div>
    </div>
</body>

</html>