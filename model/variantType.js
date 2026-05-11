const mongoose = require('mongoose');

// Define the Variant schema
const variantTypeSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'Le nom est requis'], 
        trim: true
    },
    type: {
        type: String,
        required: [true, 'Le type est requis'],
        trim: true
    }
},{ timestamps: true });

// Create the Variant model
const VariantType = mongoose.model('VariantType', variantTypeSchema);

module.exports = VariantType;
