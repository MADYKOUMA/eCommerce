const express = require('express');
const router = express.Router();
const VariantType = require('../model/variantType');
const Product = require('../model/product');
const Variant = require('../model/variant');
const asyncHandler = require('express-async-handler');

// Get all variant types
router.get('/', asyncHandler(async (req, res) => {
    try {
        const variantTypes = await VariantType.find();
        res.json({ success: true, message: "Types de variantes récupérés avec succès.", data: variantTypes });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
}));

// Get a variant type by ID
router.get('/:id', asyncHandler(async (req, res) => {
    try {
        const variantTypeID = req.params.id;
        const variantType = await VariantType.findById(variantTypeID);
        if (!variantType) {
            return res.status(404).json({ success: false, message: "VariantType introuvable." });
        }
        res.json({ success: true, message: "Types de variantes récupérés avec succès.", data: variantType });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
}));

// Create a new variant type
router.post('/', asyncHandler(async (req, res) => {
    const { name ,type } = req.body;
    if (!name) {
        return res.status(400).json({ success: false, message: "Le nom est obligatoire." });
    }

    try {
        const variantType = new VariantType({ name , type });
        const newVariantType = await variantType.save();
        res.json({ success: true, message: "VariantType créé avec succès.", data: null });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
}));

// Update a variant type
router.put('/:id', asyncHandler(async (req, res) => {
    const variantTypeID = req.params.id;
    const { name ,type } = req.body;
    if (!name) {
        return res.status(400).json({ success: false, message: "Le nom est obligatoire." });
    }

    try {
        const updatedVariantType = await VariantType.findByIdAndUpdate(variantTypeID, { name , type}, { new: true });
        if (!updatedVariantType) {
            return res.status(404).json({ success: false, message: "VariantType introuvable." });
        }
        res.json({ success: true, message: "VariantType mis à jour avec succès.", data: null });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
}));

// Delete a variant type
router.delete('/:id', asyncHandler(async (req, res) => {
    const variantTypeID = req.params.id;
    try {
        // Check if any variant is associated with this variant type
        const variantCount = await Variant.countDocuments({ variantTypeId: variantTypeID });
        if (variantCount > 0) {
            return res.status(400).json({ success: false, message: "Impossible de supprimer ce type de variante. Il est associé à une ou plusieurs variantes." });
        }
        
        // Check if any products reference this variant type
        const products = await Product.find({ proVariantTypeId: variantTypeID });
        if (products.length > 0) {
            return res.status(400).json({ success: false, message: "Impossible de supprimer le type de variante. Des produits y font référence." });
        }

        // If no variants or products are associated, proceed with deletion of the variant type
        const variantType = await VariantType.findByIdAndDelete(variantTypeID);
        if (!variantType) {
            return res.status(404).json({ success: false, message: "Type de variante introuvable." });
        }
        res.json({ success: true, message: "Type de variante supprimé avec succès." });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
}));



module.exports = router;
