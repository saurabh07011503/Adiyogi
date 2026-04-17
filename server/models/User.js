// User / Profile model - stores company profile information
const mongoose = require('mongoose');

const userSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            default: 'Adiyogi Imports and Exports',
        },
        email: {
            type: String,
            default: 'aadiyogi2026@gmail.com',
        },
        phone: {
            type: String,
            default: '+91 9860752515',
        },
        address: {
            type: String,
            default: 'Shitole Krushi Udyog, Mokashi Complex, Inamgaon, Shirur, Pune, 412211',
        },
        bio: {
            type: String,
            default: 'Leading import-export company with years of experience in global trade.',
        },
        profileImage: {
            type: String,
            default: '',
        },
        role: {
            type: String,
            default: 'admin',
        },
        website: {
            type: String,
            default: 'www.adiyogiimports.com',
        },
        established: {
            type: String,
            default: '2010',
        },
    },
    {
        timestamps: true,
    }
);

module.exports = mongoose.model('User', userSchema);
