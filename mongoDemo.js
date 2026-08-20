import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Patient from '../models/Patient.js';
import Doctor from '../models/Doctor.js';
import Appointment from '../models/Appointment.js';

dotenv.config();

async function run() {
  if (!process.env.MONGO_URI) throw new Error('MONGO_URI is missing in .env');
  await mongoose.connect(process.env.MONGO_URI);
  try {
    const patient = await Patient.create({ name: 'Demo Patient', email: `demo-${Date.now()}@example.com`, phone: '9999999999', bloodGroup: 'O+', age: 21 });
    const doctor = await Doctor.create({ name: 'Dr. Demo', email: 'demo.doctor@example.com', specialisation: 'General Medicine' });
    const appointment = await Appointment.create({ patientId: patient._id, doctorId: doctor._id, date: new Date(), timeSlot: '11:00 AM', reason: 'Demo appointment' });
    console.log('MongoDB operation successful:', appointment._id.toString());

    try {
      await Patient.create({ name: 'Invalid Patient', email: `invalid-${Date.now()}@example.com`, bloodGroup: 'INVALID' });
    } catch (err) {
      console.log('Validation failure demonstrated:', err.message);
    }
  } finally {
    await mongoose.disconnect();
  }
}
run().catch(err => { console.error('Mongo demo error:', err.message); process.exitCode = 1; });
