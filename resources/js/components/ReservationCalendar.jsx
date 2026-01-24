import React, { useState, useEffect } from 'react';
import FullCalendar from '@fullcalendar/react';
import dayGridPlugin from '@fullcalendar/daygrid';
import timeGridPlugin from '@fullcalendar/timegrid';
import interactionPlugin from '@fullcalendar/interaction';
import axios from 'axios';

export default function ReservationCalendar() {
    const [events, setEvents] = useState([]);

    useEffect(() => {
        // Fetch reservations from API
        // Note: You might need to adjust the API to return events in FullCalendar format
        // or transform them here.
        // axios.get('/api/reservations').then(response => {
        //     setEvents(response.data.map(res => ({
        //         title: res.purpose,
        //         start: res.start_time,
        //         end: res.end_time,
        //         backgroundColor: res.status === 'approved' ? 'green' : 'orange'
        //     })));
        // });
        
        // Dummy data for now
        setEvents([
            { title: 'Meeting', start: new Date() }
        ]);
    }, []);

    return (
        <div className="p-4 bg-white rounded shadow">
            <h2 className="text-xl font-bold mb-4">Jadwal Reservasi Lab</h2>
            <FullCalendar
                plugins={[dayGridPlugin, timeGridPlugin, interactionPlugin]}
                initialView="dayGridMonth"
                headerToolbar={{
                    left: 'prev,next today',
                    center: 'title',
                    right: 'dayGridMonth,timeGridWeek,timeGridDay'
                }}
                events={events}
                height="auto"
            />
        </div>
    );
}
