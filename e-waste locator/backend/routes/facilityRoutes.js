const express = require('express');
const router = express.Router();
const Facility = require('../models/Facility');

router.get('/', async (req, res) => {
    const facilities = await Facility.find();
    res.json(facilities);
});

router.post('/', async (req, res) => {
    const newFacility = new Facility(req.body);
    const saved = await newFacility.save();
    res.json(saved);
});

module.exports = router;