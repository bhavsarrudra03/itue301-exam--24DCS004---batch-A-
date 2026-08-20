import { Link } from 'react-router-dom';
import AppointmentCard from '../components/AppointmentCard';

export default function HomePage() {
  return <section><h1>Hospital Appointment System</h1><p>Welcome to MedCare Plus. Manage doctors and book hospital appointments.</p><Link className="button" to="/booking">Book an Appointment</Link><h2>Sample Appointment Card</h2><AppointmentCard patientName="Aarav Patel" doctorName="Dr. Mehta" date="2026-08-20" timeSlot="10:00 AM" status="confirmed" /></section>;
}
