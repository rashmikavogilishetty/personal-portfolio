
const Profile = require("../models/Profile");

// Add profile
exports.addProfile = async (req, res) => {
    try {
        const profile = await Profile.create(req.body);

        res.status(201).json({
            message: "Profile added successfully",
            profile
        });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// Get profile
exports.getProfile = async (req, res) => {
    try {
        const profile = await Profile.findOne();

        res.status(200).json(profile);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
