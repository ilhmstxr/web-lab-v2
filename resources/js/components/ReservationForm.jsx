import React, { useState } from 'react';
import axios from 'axios';

export default function ReservationForm({ onSuccess }) {
    const [formData, setFormData] = useState({
        user_name: '',
        whatsapp: '',
        company: '',
        purpose: '',
        start_time: '',
        end_time: '',
        room: 'Main Lab',
        lab_type: 'MSI',
        // Helper fields for UI (not sent directly if we construct date-time manually)
        rental_day: '',
        rental_session: '',
        rental_date: '',
    });
    const [message, setMessage] = useState(null);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSessionChange = (e) => {
        const session = e.target.value;
        let startTime = '';
        let endTime = '';
        
        // Logic to set start/end time based on session (Simplified example)
        // You might want to combine rental_date + session time
        if (formData.rental_date) {
            const date = formData.rental_date;
            if (session === 'Sesi 1 (07.00-08.00)') {
                startTime = `${date}T07:00`;
                endTime = `${date}T08:00`;
            } else if (session === 'Sesi 2 (08.00-09.00)') {
                startTime = `${date}T08:00`;
                endTime = `${date}T09:00`;
            }
             // Add more sessions as needed
        }

        setFormData({
            ...formData,
            rental_session: session,
            start_time: startTime,
            end_time: endTime
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await axios.post('/api/reservations', formData);
            setMessage({ type: 'success', text: 'Reservasi berhasil dikirim! Menunggu persetujuan admin.' });
            setFormData({
                user_name: '',
                whatsapp: '',
                company: '',
                purpose: '',
                start_time: '',
                end_time: '',
                room: 'Main Lab',
                lab_type: 'MSI',
                rental_day: '',
                rental_session: '',
                rental_date: '',
            });
            if (onSuccess) onSuccess();
        } catch (error) {
            setMessage({ type: 'error', text: 'Gagal mengirim reservasi. Periksa kembali input Anda.' });
            console.error(error);
        }
    };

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

                <div>
                    <h3 className="font-semibold text-gray-800 mb-2">Ruang Laboratorium Ideal Untuk :</h3>
                    <ul className="text-sm text-gray-600 list-disc list-inside space-y-1">
                        <li>Seminar & pelatihan digital</li>
                        <li>Sertifikasi BNSP & workshop profesional</li>
                        <li>Ujian berbasis komputer (CBT)</li>
                        <li>Kolaborasi riset & kegiatan akademik</li>
                    </ul>
                </div>

                <div>
                    <h3 className="font-semibold text-gray-800 mb-2">Kenapa Memilih {formData.lab_type} Lab?</h3>
                    <ul className="text-sm text-gray-600 list-disc list-inside space-y-1">
                        <li>Lokasi strategis di tengah kampus Fasilkom</li>
                        <li>Fasilitas lengkap dan siap pakai</li>
                        <li>Didukung tim teknis yang profesional</li>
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
                    {/* Lab Type Toggle Example */}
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
                        <label className="block text-sm font-medium text-gray-700">Hari Sewa LAB</label>
                        <select name="rental_day" value={formData.rental_day} onChange={handleChange} className="mt-1 block w-full rounded-md border border-gray-300 shadow-sm p-2 focus:border-orange-500 focus:ring-orange-500 sm:text-sm">
                            <option value="">Pilih Hari</option>
                            <option value="Senin">Senin</option>
                            <option value="Selasa">Selasa</option>
                            <option value="Rabu">Rabu</option>
                            <option value="Kamis">Kamis</option>
                            <option value="Jumat">Jumat</option>
                        </select>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700">Tanggal Sewa LAB</label>
                        <input type="date" name="rental_date" value={formData.rental_date} onChange={(e) => {
                            handleChange(e);
                            // Trigger session update logic if needed
                        }} required className="mt-1 block w-full rounded-md border border-gray-300 shadow-sm p-2 focus:border-orange-500 focus:ring-orange-500 sm:text-sm" />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700">Jam Mulai Sewa LAB (07.00 - 15.00)</label>
                        <input type="datetime-local" name="start_time" value={formData.start_time} onChange={handleChange} required className="mt-1 block w-full rounded-md border border-gray-300 shadow-sm p-2 focus:border-orange-500 focus:ring-orange-500 sm:text-sm" />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700">Jam Berakhir Sewa LAB (08.00 - 16.00)</label>
                         <input type="datetime-local" name="end_time" value={formData.end_time} onChange={handleChange} required className="mt-1 block w-full rounded-md border border-gray-300 shadow-sm p-2 focus:border-orange-500 focus:ring-orange-500 sm:text-sm" />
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
