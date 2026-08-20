import { Link, Route, Routes } from 'react-router-dom';
import HomePage from './pages/HomePage';
import DoctorsPage from './pages/DoctorsPage';
import BookingPage from './pages/BookingPage';

function Navigation() {
  return <nav className="nav"><strong>MedCare Plus</strong><div><Link to="/">Home</Link><Link to="/doctors">Doctors</Link><Link to="/booking">Book Appointment</Link></div></nav>;
}

export default function App() {
  return <><Navigation /><main className="container"><Routes><Route path="/" element={<HomePage />} /><Route path="/doctors" element={<DoctorsPage />} /><Route path="/booking" element={<BookingPage />} /></Routes></main></>;
}
