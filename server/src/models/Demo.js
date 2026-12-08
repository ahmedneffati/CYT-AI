import mongoose from 'mongoose';

export const DEMO_CATEGORIES = ['Boutiques', 'IA', 'IoT', 'Entreprises', 'Voyages'];

const demoSchema = new mongoose.Schema(
  {
    slug: { type: String, required: true, unique: true, trim: true, lowercase: true },
    name: { type: String, required: true, trim: true },
    category: { type: String, enum: DEMO_CATEGORIES, required: true },
    kind: { type: String, trim: true },
    url: { type: String, trim: true },
    theme: {
      bg: String,
      ink: String,
      c1: String,
      soft: String,
      card: String,
      hf: String,
      hw: Number,
      on: String,
    },
    title: { type: String, required: true }, // peut contenir <br> et <em>
    sub: String,
    cta: String,
    hero: { type: String, enum: ['olive', 'clinic', 'map', 'dash', 'sea', 'food'] },
    stats: [{ value: String, label: String, _id: false }],
    items: [{ icon: String, title: String, meta: String, _id: false }],
    features: [String],
    order: { type: Number, default: 0 },
    published: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export default mongoose.model('Demo', demoSchema);
