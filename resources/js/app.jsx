import './bootstrap';
import React from 'react';
import { createRoot } from 'react-dom/client';
import ReservationForm from './components/ReservationForm';
import ReservationCalendar from './components/ReservationCalendar';

// Mount components if their containers exist
if (document.getElementById('reservation-form')) {
    console.log('Mounting ReservationForm');
    const root = createRoot(document.getElementById('reservation-form'));
    root.render(<ReservationForm />);
} else {
    console.log('ReservationForm container not found');
}

if (document.getElementById('reservation-calendar')) {
    console.log('Mounting ReservationCalendar');
    const root = createRoot(document.getElementById('reservation-calendar'));
    root.render(<ReservationCalendar />);
} else {
    console.log('ReservationCalendar container not found');
}