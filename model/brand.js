const mongoose = require('mongoose');

// Define the Brand schema
const brandSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'Le nom est requis.'], // Adding custom error message
        trim: true
    },
    subcategoryId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'SubCategory', // This should match the model name you use when you create the SubCategory model
        required: [true, "L'identifiant de la sous-catégorie est requis"]
    }
},{ timestamps: true });

// Create the Brand model
const Brand = mongoose.model('Brand', brandSchema);

module.exports = Brand;
