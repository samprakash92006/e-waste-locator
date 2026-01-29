const mongoose = require('mongoose');

const FacilitySchema = new mongoose.Schema({
    name: String,
    address: String,
    city: String,
    contact: String,
    latitude: Number,
    longitude: Number
});

module.exports = mongoose.model('Facility', FacilitySchema);