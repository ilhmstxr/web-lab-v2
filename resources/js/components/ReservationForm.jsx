import React, { useState, useEffect } from 'react';
import axios from 'axios';

export default function ReservationForm({ onSuccess }) {
    const [formData, setFormData] = useState({
        user_name: '',
        whatsapp: '',
        company: '',
        purpose: '',
        room: 'Main Lab',
        lab_type: 'MSI',
        rental_day: '',
        rental_date: '',
        start_session: '',
        end_session: '',
    });
    const [message, setMessage] = useState(null);

    // Helper to get today's date + 1 day in YYYY-MM-DD
    const getMinDate = () => {
        const tomorrow = new Date();
        tomorrow.setDate(tomorrow.getDate() + 1);
        return tomorrow.toISOString().split('T')[0];
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        
        if (name === 'rental_date') {
            const date = new Date(value);
            const day = date.getDay();
            if (day === 0 || day === 6) {
                alert('Peminjaman tidak bisa dilakukan pada hari Sabtu atau Minggu.');
                return;
            }
            
            // Auto-fill day name
            const days = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
            setFormData(prev => ({
                ...prev,
                rental_date: value,
                rental_day: days[day]
            }));
            return;
        }

        setFormData({
            ...formData,
            [name]: value
        });
    };

    const validateForm = () => {
        if (!formData.start_session || !formData.end_session) return true;
        if (parseInt(formData.end_session) < parseInt(formData.start_session)) {
            setMessage({ type: 'error', text: 'Sesi selesai tidak boleh sebelum sesi mulai.' });
            return false;
        }
        return true;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setMessage(null);

        if (!validateForm()) return;

        // Calculate ISO datetime for API
        // Session 1 = 07:00, Session 2 = 08:00, etc.
        // Start time is based on start_session start hour (+6 to convert 1->7)
        // End time is based on end_session end hour (start hour + 1)
        
        const startHour = parseInt(formData.start_session) + 6; // Session 1 -> 7
        const endHour = parseInt(formData.end_session) + 6 + 1; // Session 1 -> 8

        const formatTime = (h) => h.toString().padStart(2, '0') + ':00:00';
        
        const payload = {
            ...formData,
            start_time: `${formData.rental_date}T${formatTime(startHour)}`,
            end_time: `${formData.rental_date}T${formatTime(endHour)}`,
        };

        try {
            await axios.post('/api/reservations', payload);
            setMessage({ type: 'success', text: 'Reservasi berhasil dikirim! Menunggu persetujuan admin.' });
            setFormData({
                user_name: '',
                whatsapp: '',
                company: '',
                purpose: '',
                room: 'Main Lab',
                lab_type: 'MSI',
                rental_day: '',
                rental_date: '',
                start_session: '',
                end_session: '',
            });
            if (onSuccess) onSuccess();
        } catch (error) {
            console.error(error);
            const errorMsg = error.response?.data?.message || 'Gagal mengirim reservasi. Periksa kembali input Anda.';
            setMessage({ type: 'error', text: errorMsg });
        }
    };

    const sessions = [
        { id: 1, label: 'Sesi 1 (07.00 - 08.00)' },
        { id: 2, label: 'Sesi 2 (08.00 - 09.00)' },
        { id: 3, label: 'Sesi 3 (09.00 - 10.00)' },
        { id: 4, label: 'Sesi 4 (10.00 - 11.00)' },
        { id: 5, label: 'Sesi 5 (11.00 - 12.00)' },
        { id: 6, label: 'Sesi 6 (12.00 - 13.00)' },
        { id: 7, label: 'Sesi 7 (13.00 - 14.00)' },
        { id: 8, label: 'Sesi 8 (14.00 - 15.00)' },
        { id: 9, label: 'Sesi 9 (15.00 - 16.00)' },
    ];

    return (
        <div className="bg-white rounded shadow p-6 grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Left Side: Info */}
            <div className="space-y-6">
                <div>
                    <h2 className="text-2xl font-bold text-orange-600 mb-2">Sewa LAB {formData.lab_type}</h2>
                    <p className="text-gray-600 text-sm">
                        Ingin menyelenggarakan seminar, pelatihan, sertifikasi, atau ujian berbasis komputer? 
                        {formData.lab_type} Lab Fakultas Ilmu Komputer UPN "Veteran" Jawa Timur menyediakan layanan sewa lab dengan fasilitas lengkap dan modern.
                    </p>
                </div>
                {/* ... (Static info remains same) ... */}
                 <div>
                    <h3 className="font-semibold text-gray-800 mb-2">Fasilitas Lab yang Tersedia :</h3>
                    <ul className="text-sm text-gray-600 list-disc list-inside space-y-1">
                        <li>35 unit komputer dengan spesifikasi terkini</li>
                        <li>3D Printer untuk prototyping & desain produk</li>
                        <li>Headphone dan microphone untuk pelatihan interaktif</li>
                        <li>Printer + Scanner untuk kebutuhan dokumentasi</li>
                        <li>LCD projector & TV layar besar untuk presentasi</li>
                        <li>Koneksi internet stabil</li>
                    </ul>
                </div>
            </div>

            {/* Right Side: Form */}
            <div>
                 {message && (
                    <div className={`p-2 mb-4 rounded ${message.type === 'success' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                        {message.text}
                    </div>
                )}
                <form onSubmit={handleSubmit} className="space-y-4">
                    {/* Lab Type Toggle */}
                    <div className="flex space-x-4 mb-4">
                         <label className="flex items-center space-x-2">
                            <input 
                                type="radio" 
                                name="lab_type" 
                                value="MSI" 
                                checked={formData.lab_type === 'MSI'} 
                                onChange={handleChange} 
                                className="text-orange-600 focus:ring-orange-500"
                            />
                            <span>Lab MSI</span>
                        </label>
                        <label className="flex items-center space-x-2">
                            <input 
                                type="radio" 
                                name="lab_type" 
                                value="SSI" 
                                checked={formData.lab_type === 'SSI'} 
                                onChange={handleChange}
                                className="text-orange-600 focus:ring-orange-500" 
                            />
                            <span>Lab SSI</span>
                        </label>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700">Nama Lengkap</label>
                        <input type="text" name="user_name" value={formData.user_name} onChange={handleChange} required className="mt-1 block w-full rounded-md border border-gray-300 shadow-sm p-2 focus:border-orange-500 focus:ring-orange-500 sm:text-sm" placeholder="Nama Anda" />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700">Nomor WhatsApp</label>
                        <input type="text" name="whatsapp" value={formData.whatsapp} onChange={handleChange} required className="mt-1 block w-full rounded-md border border-gray-300 shadow-sm p-2 focus:border-orange-500 focus:ring-orange-500 sm:text-sm" placeholder="12 Digit Nomor WhatsApp Aktif" />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700">Perusahaan (Opsional)</label>
                        <input type="text" name="company" value={formData.company} onChange={handleChange} className="mt-1 block w-full rounded-md border border-gray-300 shadow-sm p-2 focus:border-orange-500 focus:ring-orange-500 sm:text-sm" placeholder="Isi Nama Perusahaan Anda" />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700">Tujuan Sewa LAB</label>
                        <input type="text" name="purpose" value={formData.purpose} onChange={handleChange} required className="mt-1 block w-full rounded-md border border-gray-300 shadow-sm p-2 focus:border-orange-500 focus:ring-orange-500 sm:text-sm" placeholder="Informasikan Tujuan Anda Menyewa LAB" />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700">Tanggal Sewa LAB</label>
                        <input 
                            type="date" 
                            name="rental_date" 
                            value={formData.rental_date} 
                            min={getMinDate()}
                            onChange={handleChange} 
                            required 
                            className="mt-1 block w-full rounded-md border border-gray-300 shadow-sm p-2 focus:border-orange-500 focus:ring-orange-500 sm:text-sm" 
                        />
                    </div>
                    
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Hari Sewa LAB</label>
                         <input type="text" name="rental_day" value={formData.rental_day} readOnly className="mt-1 block w-full rounded-md border border-gray-100 bg-gray-50 shadow-sm p-2 text-gray-500 sm:text-sm" placeholder="Otomatis terisi dari tanggal" />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700">Sesi Mulai (07.00 - 15.00)</label>
                        <select name="start_session" value={formData.start_session} onChange={handleChange} required className="mt-1 block w-full rounded-md border border-gray-300 shadow-sm p-2 focus:border-orange-500 focus:ring-orange-500 sm:text-sm">
                            <option value="">Pilih Sesi Mulai</option>
                            {sessions.map(s => (
                                <option key={s.id} value={s.id}>{s.label}</option>
                            ))}
                        </select>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700">Sesi Selesai (08.00 - 16.00)</label>
                        <select name="end_session" value={formData.end_session} onChange={handleChange} required className="mt-1 block w-full rounded-md border border-gray-300 shadow-sm p-2 focus:border-orange-500 focus:ring-orange-500 sm:text-sm">
                            <option value="">Pilih Sesi Selesai</option>
                            {sessions.map(s => (
                                <option key={s.id} value={s.id} disabled={formData.start_session && s.id < formData.start_session}>
                                    {s.label}
                                </option>
                            ))}
                        </select>
                    </div>

                    <button
                        type="submit"
                        className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-orange-600 hover:bg-orange-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-orange-500"
                    >
                        Kirim
                    </button>
                </form>
            </div>
        </div>
    );
}
