// User / Profile controller - handles company profile data
const User = require('../models/User');

// @desc    Get company profile (creates default if none exists)
// @route   GET /api/users/profile
const getProfile = async (req, res) => {
    try {
        let profile = await User.findOne();
        // If no profile exists, create a default one
        if (!profile) {
            profile = await User.create({});
        }
        res.json(profile);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Update company profile
// @route   PUT /api/users/profile
const updateProfile = async (req, res) => {
    try {
        let profile = await User.findOne();
        if (!profile) {
            profile = await User.create(req.body);
        } else {
            profile = await User.findByIdAndUpdate(profile._id, req.body, {
                new: true,
                runValidators: true,
            });
        }
        res.json(profile);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

module.exports = { getProfile, updateProfile };
