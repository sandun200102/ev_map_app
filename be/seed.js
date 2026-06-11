require('dotenv').config();
const mongoose = require('mongoose');
const Station  = require('./models/Station');

const stations = [
  {
    name: 'Tesla Supercharger — City Mall',
    address: '25 Peradeniya Rd, Kandy 20000',
    latitude: 7.2906, longitude: 80.6337,
    connectors: [
      { type: 'TESLA',  powerKw: 250, status: 'available' },
      { type: 'TESLA',  powerKw: 250, status: 'available' },
      { type: 'CCS',    powerKw: 150, status: 'busy' },
    ],
    status: 'available', rating: 4.8,
    phone: '+94 77 123 4567', operator: 'Tesla Inc.',
    is24Hours: true, pricePerKwh: 45,
  },
  {
    name: 'CEB — Kandy Central',
    address: 'Dalada Veediya, Kandy 20000',
    latitude: 7.2958, longitude: 80.6368,
    connectors: [
      { type: 'TYPE2',   powerKw: 22, status: 'available' },
      { type: 'CHADEMO', powerKw: 50, status: 'offline' },
    ],
    status: 'available', rating: 4.2,
    phone: '+94 81 222 3333', operator: 'CEB',
    is24Hours: false, pricePerKwh: 35,
  },
  {
    name: 'EV Connect — Hospital Rd',
    address: 'Hospital Rd, Kandy 20000',
    latitude: 7.2993, longitude: 80.6313,
    connectors: [
      { type: 'CCS',   powerKw: 100, status: 'busy' },
      { type: 'TYPE2', powerKw: 22,  status: 'available' },
    ],
    status: 'busy', rating: 3.9,
    phone: '+94 77 999 8888', operator: 'EV Connect LK',
    is24Hours: true, pricePerKwh: 40,
  },
  {
    name: 'Green Charge — Peradeniya',
    address: 'Peradeniya Junction, Kandy',
    latitude: 7.2652, longitude: 80.5946,
    connectors: [
      { type: 'CCS',   powerKw: 150, status: 'available' },
      { type: 'TYPE2', powerKw: 22,  status: 'available' },
    ],
    status: 'available', rating: 4.5,
    phone: '+94 81 444 5555', operator: 'Green Energy LK',
    is24Hours: true, pricePerKwh: 38,
  },
  {
    name: 'PowerUp — Katugastota',
    address: 'Main St, Katugastota, Kandy',
    latitude: 6.1246, longitude: 81.1011,
    connectors: [
      { type: 'TYPE2',   powerKw: 7,  status: 'available' },
      { type: 'CHADEMO', powerKw: 50, status: 'available' },
      { type: 'CCS',     powerKw: 50, status: 'busy' },
    ],
    status: 'available', rating: 4.1,
    phone: '+94 81 666 7777', operator: 'PowerUp LK',
    is24Hours: false, pricePerKwh: 32,
  },
  {
    name: 'EcoCharge — Lake View',
    address: 'Lake View Rd, Kandy 20000',
    latitude: 7.2940, longitude: 80.6420,
    connectors: [
      { type: 'CCS',   powerKw: 200, status: 'available' },
      { type: 'TYPE2', powerKw: 22,  status: 'offline' },
    ],
    status: 'available', rating: 4.6,
    phone: '+94 77 111 2222', operator: 'EcoCharge',
    is24Hours: true, pricePerKwh: 42,
  },

];

async function seed() {
  await mongoose.connect(process.env.MONGODB_URI);
  await Station.deleteMany({});
  await Station.insertMany(stations);
  console.log('✅ Database seeded with', stations.length, 'stations');
  mongoose.disconnect();
}

seed().catch(console.error);