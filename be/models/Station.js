const mongoose = require('mongoose');

const ConnectorSchema = new mongoose.Schema({
  type:    { type: String, required: true },
  powerKw: { type: Number, required: true },
  status:  { type: String, enum: ['available', 'busy', 'offline'], default: 'available' },
});

const StationSchema = new mongoose.Schema({
  name:       { type: String, required: true },
  address:    { type: String, required: true },
  latitude:   { type: Number, required: true },
  longitude:  { type: Number, required: true },
  connectors: [ConnectorSchema],
  status:     { type: String, enum: ['available', 'busy', 'offline'], default: 'available' },
  rating:     { type: Number, default: 0 },
  phone:      { type: String, default: '' },
  operator:   { type: String, default: '' },
  is24Hours:  { type: Boolean, default: true },
  pricePerKwh:{ type: Number, default: 0 },
}, { timestamps: true });

module.exports = mongoose.model('Station', StationSchema);