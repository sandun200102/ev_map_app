const express = require('express');
const router  = express.Router();
const Station = require('../models/Station');

// GET all stations near a location
// /api/stations?lat=7.2906&lon=80.6337            ← all stations, with distanceKm
// /api/stations?lat=7.2906&lon=80.6337&radius=20  ← filtered to 20 km radius
router.get('/', async (req, res) => {
  try {
    const { lat, lon, radius, status } = req.query;  // radius is undefined if not sent

    let stations = await Station.find(
      status && status !== 'all' ? { status } : {}
    );

    if (lat && lon) {
      const userLat  = parseFloat(lat);
      const userLon  = parseFloat(lon);

      // Always compute distanceKm so Flutter can sort/display it
      stations = stations
        .map(s => ({
          ...s.toObject(),
          distanceKm: calcDistance(userLat, userLon, s.latitude, s.longitude),
        }))
        .sort((a, b) => a.distanceKm - b.distanceKm);

      // Only apply radius filter when the param is actually present
      if (radius !== undefined) {
        const radiusKm = parseFloat(radius);
        stations = stations.filter(s => s.distanceKm <= radiusKm);
      }
    }

    res.json({ success: true, data: stations });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// GET single station by ID
router.get('/:id', async (req, res) => {
  try {
    const station = await Station.findById(req.params.id);
    if (!station) {
      return res.status(404).json({ success: false, message: 'Station not found' });
    }
    res.json({ success: true, data: station });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// POST create new station
router.post('/', async (req, res) => {
  try {
    const station = new Station(req.body);
    await station.save();
    res.status(201).json({ success: true, data: station });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
});

// PUT update station
router.put('/:id', async (req, res) => {
  try {
    const station = await Station.findByIdAndUpdate(
      req.params.id, req.body, { new: true }
    );
    res.json({ success: true, data: station });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
});

// DELETE station
router.delete('/:id', async (req, res) => {
  try {
    await Station.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: 'Station deleted' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// POST create a new EV charging station
router.post('/', async (req, res) => {
  try {
    const {
      name,
      address,
      latitude,
      longitude,
      connectors,
      status,
      phone,
      operator,
      is24Hours,
      pricePerKwh
    } = req.body;

    // 1. Basic validation for strictly required fields
    if (!name || !address || latitude === undefined || longitude === undefined) {
      return res.status(400).json({
        success: false,
        message: 'Missing required fields: name, address, latitude, and longitude must be provided.'
      });
    }

    // 2. Map and validate connectors if they are provided in the request
    let formattedConnectors = [];
    if (connectors && Array.isArray(connectors)) {
      formattedConnectors = connectors.map(conn => ({
        type: conn.type,
        powerKw: parseFloat(conn.powerKw),
        status: conn.status || 'available'
      }));
    }

    // 3. Assemble the new station object safely
    const newStation = new Station({
      name,
      address,
      latitude: parseFloat(latitude),
      longitude: parseFloat(longitude),
      connectors: formattedConnectors,
      status: status || 'available',
      phone: phone || '',
      operator: operator || '',
      is24Hours: is24Hours !== undefined ? is24Hours : true,
      pricePerKwh: pricePerKwh !== undefined ? parseFloat(pricePerKwh) : 0
    });

    // 4. Save to MongoDB
    await newStation.save();

    // 5. Respond with the created station data
    res.status(201).json({ success: true, data: newStation });

  } catch (err) {
    // Catches Mongoose validation errors (e.g., wrong enum values like status: 'broken')
    res.status(400).json({ success: false, message: err.message });
  }
});

// Distance calculation helper (Haversine formula)
function calcDistance(lat1, lon1, lat2, lon2) {
  const R = 6371;
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) *
    Math.sin(dLon / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}
function toRad(deg) { return deg * Math.PI / 180; }

module.exports = router;