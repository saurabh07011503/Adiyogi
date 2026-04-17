// Product model - stores import, export and domestic products
const mongoose = require('mongoose');

const productSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: [true, 'Product title is required'],
            trim: true,
        },
        description: {
            type: String,
            required: [true, 'Product description is required'],
        },
        image: {
            type: String,
            default: 'https://via.placeholder.com/400x300?text=Product+Image',
        },
        category: {
            type: String,
            required: [true, 'Category is required'],
            enum: ['import', 'export', 'domestic'],
            lowercase: true,
        },
    },
    {
        timestamps: true,
    }
);

module.exports = mongoose.model('Product', productSchema);
