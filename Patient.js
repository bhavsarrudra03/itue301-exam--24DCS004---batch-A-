import mongoose from 'mongoose';
const bloodGroups = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];
const patientSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  phone: { type: String },
  bloodGroup: { type: String, enum: bloodGroups },
  age: { type: Number }
});
export default mongoose.model('Patient', patientSchema);
