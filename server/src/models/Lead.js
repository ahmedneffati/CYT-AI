import mongoose from 'mongoose';

export const SERVICES = [
  'Application web',
  'Application mobile',
  'Site web',
  'IA · Chatbot / agent',
  'IoT · Drone / robot',
  'Cybersécurité',
  'DevOps & Cloud',
  'Business Intelligence',
  'Autre',
];

export const LEAD_STATUSES = ['nouveau', 'contacté', 'devis envoyé', 'gagné', 'perdu'];

const leadSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 120 },
    email: { type: String, required: true, trim: true, lowercase: true, maxlength: 160 },
    phone: { type: String, trim: true, maxlength: 30 },
    service: { type: String, enum: SERVICES, required: true },
    message: { type: String, required: true, trim: true, maxlength: 4000 },
    demo: { type: String, trim: true }, // slug de la démo si le contact vient de "Je veux ce site"
    status: { type: String, enum: LEAD_STATUSES, default: 'nouveau' },
    notes: { type: String, trim: true, maxlength: 4000 },
  },
  { timestamps: true }
);

leadSchema.index({ createdAt: -1 });
leadSchema.index({ status: 1 });

export default mongoose.model('Lead', leadSchema);
