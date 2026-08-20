import { useEffect, useState } from 'react';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

export default function DoctorsPage() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    async function loadDoctors() {
      try {
        setLoading(true);
        setError('');
        const response = await fetch(`${API_URL}/api/v1/doctors`);
        if (!response.ok) throw new Error('Failed to fetch doctors');
        const result = await response.json();
        if (active) setData(result.data || []);
      } catch (err) {
        if (active) setError(err.message || 'Unable to load doctors');
      } finally { if (active) setLoading(false); }
    }
    loadDoctors();
    return () => { active = false; };
  }, []);

  if (loading) return <p>Loading doctors...</p>;
  if (error) return <p className="error">Error: {error}</p>;
  return <section><h1>Doctors</h1><div className="grid">{data.map(doctor => <article className="card" key={doctor.id}><h2>{doctor.name}</h2><p><b>Specialisation:</b> {doctor.specialisation}</p><p><b>Availability:</b> {doctor.available ? 'Available' : 'Not Available'}</p></article>)}</div></section>;
}
