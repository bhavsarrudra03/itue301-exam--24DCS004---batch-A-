import { useState } from 'react';

export default function BookingPage() {
  const [form, setForm] = useState({ patientName: '', doctorName: '', date: '', timeSlot: '' });
  const [selectedDoctor, setSelectedDoctor] = useState('');
  const [message, setMessage] = useState('');

  function handleChange(event) {
    const { name, value } = event.target;
    setForm(prev => ({ ...prev, [name]: value }));
    if (name === 'doctorName') setSelectedDoctor(value);
  }

  function handleSubmit(event) {
    event.preventDefault();
    setMessage(`Appointment form ready for ${form.patientName || 'the patient'} with ${selectedDoctor || 'the selected doctor'}.`);
  }

  return <section><h1>Book Appointment</h1><form onSubmit={handleSubmit} className="form">
    <label>Patient name<input name="patientName" value={form.patientName} onChange={handleChange} required /></label>
    <label>Doctor name<input name="doctorName" value={form.doctorName} onChange={handleChange} required /></label>
    <label>Date<input type="date" name="date" value={form.date} onChange={handleChange} required /></label>
    <label>Time slot<input name="timeSlot" value={form.timeSlot} onChange={handleChange} placeholder="10:00 AM" required /></label>
    <button type="submit">Book Appointment</button>
  </form>{message && <p className="success">{message}</p>}<p>Patient name: <b>{form.patientName || 'Not entered yet'}</b></p></section>;
}
