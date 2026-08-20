import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

dotenv.config();
const app = express();
const PORT = process.env.PORT || 5000;
app.use(cors());
app.use(express.json());

function requestLogger(req, res, next) {
  console.log(`[${req.method}] ${req.path} [${new Date().toISOString()}]`);
  next();
}
app.use(requestLogger);

let appointments = [
  { id: 1, patientId: 'p1', doctorId: 'd1', date: '2026-08-20', timeSlot: '10:00 AM', status: 'confirmed', reason: 'Routine consultation' }
];
const doctors = [
  { id: 'd1', name: 'Dr. Ananya Mehta', email: 'ananya.mehta@medcare.test', specialisation: 'Cardiology', available: true },
  { id: 'd2', name: 'Dr. Rohan Shah', email: 'rohan.shah@medcare.test', specialisation: 'Dermatology', available: true },
  { id: 'd3', name: 'Dr. Priya Desai', email: 'priya.desai@medcare.test', specialisation: 'Pediatrics', available: false }
];

app.get('/api/v1/appointments', (req, res) => res.status(200).json({ success: true, data: appointments }));
app.post('/api/v1/appointments', (req, res, next) => {
  try {
    const { patientId, doctorId, date, timeSlot, status = 'pending', reason = '' } = req.body;
    if (!patientId || !doctorId || !date || !timeSlot) {
      return res.status(400).json({ success: false, error: { message: 'patientId, doctorId, date and timeSlot are required' } });
    }
    if (!['pending','confirmed','cancelled'].includes(status)) return res.status(400).json({ success:false, error:{message:'Invalid appointment status'} });
    const appointment = { id: Date.now().toString(), patientId, doctorId, date, timeSlot, status, reason };
    appointments.push(appointment);
    res.status(201).json({ success: true, data: appointment });
  } catch (err) { next(err); }
});
app.get('/api/v1/doctors', (req, res) => res.status(200).json({ success: true, data: doctors }));

app.get('/api/v1/health', (req,res) => res.status(200).json({success:true,message:'Backend is running'}));

// Global error handler: must remain last.
app.use((err, req, res, next) => {
  console.error(err.message);
  res.status(500).json({ success: false, error: { message: 'Internal server error' } });
});

app.listen(PORT, () => console.log(`Backend running on http://localhost:${PORT}`));
